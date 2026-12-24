(()=>{var Id=0,jc=1,Pd=2;var na=1,Ld=2,ar=3,Ki=0,Qe=1,zn=2,xs=0,or=1,Qc=2,th=3,eh=4,Dd=5;var vs=100,Nd=101,Ud=102,Fd=103,Od=104,kd=200,Bd=201,zd=202,Hd=203,nh=204,ih=205,Gd=206,Vd=207,Wd=208,Xd=209,qd=210,Yd=211,Zd=212,$d=213,Jd=214,oo=0,lo=1,co=2,Ys=3,ho=4,uo=5,fo=6,po=7,sh=0,Kd=1,jd=2,ui=0,rh=1,ah=2,oh=3,ia=4,lh=5,ch=6,hh=7,Vc="attached",Qd="detached",uh=300,Pi=301,ji=302,sa=303,ra=304,Zs=1e3,oi=1001,gs=1002,Ce=1003,Fo=1004;var dh=1005;var gn=1006,tf=1007;var Li=1008;var vn=1009,fh=1010,ph=1011,lr=1012,Oo=1013,ei=1014,En=1015,ni=1016,ko=1017,Bo=1018,ys=1020,mh=35902,gh=35899,_h=1021,xh=1022,Hn=1023,ci=1026,di=1027,vh=1028,zo=1029,Qi=1030,Ho=1031;var Go=1033,aa=33776,oa=33777,la=33778,ca=33779,Vo=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,Zo=37492,$o=37496,Jo=37488,Ko=37489,ha=37490,jo=37491,Qo=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,al=37815,ol=37816,ll=37817,cl=37818,hl=37819,ul=37820,dl=37821,fl=36492,pl=36494,ml=36495,gl=36283,_l=36284,ua=36285,xl=36286;var Dr=2300,mo=2301,ro=2302,Wc=2303,Xc=2400,qc=2401,Yc=2402;var ef=3200;var vl=0,nf=1,Di="",De="srgb",Nr="srgb-linear",Ur="linear",de="srgb";var ao=7680;var sf=519,rf=512,af=513,of=514,yh=515,lf=516,cf=517,Mh=518,bh=519,hf=35044;var Sh="300 es",kn=2e3,$s=2001;function Km(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jm.Float16Array=Float16Array);function Qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){let i=Fr("canvas");return i.style.display="block",i}var Ku={},Js=null;function wh(...i){let t="THREE."+i.shift();Js?Js("log",t,...i):console.log(t,...i)}function df(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=df(i);let t="THREE."+i.shift();if(Js)Js("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=df(i);let t="THREE."+i.shift();if(Js)Js("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function li(...i){let t=i.join(" ");t in Ku||(Ku[t]=!0,Ut(...i))}function ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pf={[oo]:oo,[co]:fo,[ho]:ho,[Ys]:uo,[lo]:lo,[fo]:co,[po]:po,[uo]:Ys},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,go=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function t0(i,t){return(i%t+t)%t}function xc(i,t,e){return(1-e)*i+e*t}function yl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function e0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function n0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},we=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||c!==d||o!==p||h!==m){let g=c*d+o*p+h*m+f*v;g<0&&(d=-d,p=-p,m=-m,v=-v,g=-g);let _=1-l;if(g<.9995){let T=Math.acos(g),I=Math.sin(T);_=Math.sin(_*T)/I,l=Math.sin(l*T)/I,c=c*_+d*l,o=o*_+p*l,h=h*_+m*l,f=f*_+v*l}else{c=c*_+d*l,o=o*_+p*l,h=h*_+m*l,f=f*_+v*l;let T=1/Math.sqrt(c*c+o*o+h*h+f*f);c*=T,o*=T,h*=T,f*=T}}t[e]=c,t[e+1]=o,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=l*m+h*f+c*p-o*d,t[e+1]=c*m+h*d+o*f-l*p,t[e+2]=o*m+h*p+l*d-c*f,t[e+3]=h*m-l*f-c*d-o*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),f=l(r/2),d=c(n/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*f+o*p*m,this._y=o*p*f-d*h*m,this._z=o*h*m+d*p*f,this._w=o*h*f-d*p*m;break;case"YXZ":this._x=d*h*f+o*p*m,this._y=o*p*f-d*h*m,this._z=o*h*m-d*p*f,this._w=o*h*f+d*p*m;break;case"ZXY":this._x=d*h*f-o*p*m,this._y=o*p*f+d*h*m,this._z=o*h*m+d*p*f,this._w=o*h*f-d*p*m;break;case"ZYX":this._x=d*h*f-o*p*m,this._y=o*p*f+d*h*m,this._z=o*h*m-d*p*f,this._w=o*h*f+d*p*m;break;case"YZX":this._x=d*h*f+o*p*m,this._y=o*p*f+d*h*m,this._z=o*h*m-d*p*f,this._w=o*h*f-d*p*m;break;case"XZY":this._x=d*h*f-o*p*m,this._y=o*p*f-d*h*m,this._z=o*h*m+d*p*f,this._w=o*h*f+d*p*m;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],h=e[6],f=e[10],d=n+l+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-o)*p,this._z=(a-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+o)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-o)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(a-s)/p,this._x=(r+o)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,h=e._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,e=Math.sin(e*o)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*s-l*n),h=2*(l*e-r*s),f=2*(r*n-a*e);return this.x=e+c*o+a*f-l*h,this.y=n+c*h+l*o-r*f,this.z=s+c*f+r*h-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vc.copy(this).projectOnVector(t),this.sub(vc)}reflect(t){return this.sub(vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new O,ju=new we,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o)}set(t,e,n,s,r,a,l,c,o){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],f=n[7],d=n[2],p=n[5],m=n[8],v=s[0],g=s[3],_=s[6],T=s[1],I=s[4],E=s[7],R=s[2],A=s[5],u=s[8];return r[0]=a*v+l*T+c*R,r[3]=a*g+l*I+c*A,r[6]=a*_+l*E+c*u,r[1]=o*v+h*T+f*R,r[4]=o*g+h*I+f*A,r[7]=o*_+h*E+f*u,r[2]=d*v+p*T+m*R,r[5]=d*g+p*I+m*A,r[8]=d*_+p*E+m*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8];return e*a*h-e*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],f=h*a-l*o,d=l*c-h*r,p=o*r-a*c,m=e*f+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*o-h*n)*v,t[2]=(l*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-l*e)*v,t[6]=p*v,t[7]=(n*c-o*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+t,-s*o,s*c,-s*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yc=new Vt,Qu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:Qu,fromXYZ:td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Qu,fromXYZ:td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),i}var se=i0();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,_o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=Fr("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},s0=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Mc(s[a].image)):r.push(Mc(s[a]))}else r=Mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var r0=0,bc=new O,$e=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=gn,a=Li,l=Hn,c=vn,o=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=cr(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case gs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case gs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=uh;$e.DEFAULT_ANISOTROPY=1;var ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,o=c[0],h=c[4],f=c[8],d=c[1],p=c[5],m=c[9],v=c[2],g=c[6],_=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(o+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(o+1)/2,E=(p+1)/2,R=(_+1)/2,A=(h+d)/4,u=(f+v)/4,M=(m+g)/4;return I>E&&I>R?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=A/n,r=u/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=M/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=u/r,s=M/r),this.set(n,s,r,e),this}let T=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(f-v)/T,this.z=(d-h)/T,this.w=Math.acos((o+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xo=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Or=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,c,o,h,f,d,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o,h,f,d,p,m,v,g)}set(t,e,n,s,r,a,l,c,o,h,f,d,p,m,v,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=l,_[13]=c,_[2]=o,_[6]=h,_[10]=f,_[14]=d,_[3]=p,_[7]=m,_[11]=v,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*f,m=l*h,v=l*f;e[0]=c*h,e[4]=-c*f,e[8]=o,e[1]=p+m*o,e[5]=d-v*o,e[9]=-l*c,e[2]=v-d*o,e[6]=m+p*o,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*f,m=o*h,v=o*f;e[0]=d+v*l,e[4]=m*l-p,e[8]=a*o,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=p*l-m,e[6]=v+d*l,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*f,m=o*h,v=o*f;e[0]=d-v*l,e[4]=-a*f,e[8]=m+p*l,e[1]=p+m*l,e[5]=a*h,e[9]=v-d*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*f,m=l*h,v=l*f;e[0]=c*h,e[4]=m*o-p,e[8]=d*o+v,e[1]=c*f,e[5]=v*o+d,e[9]=p*o-m,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*o,m=l*c,v=l*o;e[0]=c*h,e[4]=v-d*f,e[8]=m*f+p,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-o*h,e[6]=p*f+m,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*c,p=a*o,m=l*c,v=l*o;e[0]=c*h,e[4]=-f,e[8]=o*h,e[1]=d*f+v,e[5]=a*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=l*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a0,t,o0)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Vi.crossVectors(n,Sn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Vi.crossVectors(n,Sn)),Vi.normalize(),Pa.crossVectors(Sn,Vi),s[0]=Vi.x,s[4]=Pa.x,s[8]=Sn.x,s[1]=Vi.y,s[5]=Pa.y,s[9]=Sn.y,s[2]=Vi.z,s[6]=Pa.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],f=n[5],d=n[9],p=n[13],m=n[2],v=n[6],g=n[10],_=n[14],T=n[3],I=n[7],E=n[11],R=n[15],A=s[0],u=s[4],M=s[8],y=s[12],w=s[1],P=s[5],D=s[9],N=s[13],B=s[2],F=s[6],G=s[10],H=s[14],Z=s[3],q=s[7],tt=s[11],gt=s[15];return r[0]=a*A+l*w+c*B+o*Z,r[4]=a*u+l*P+c*F+o*q,r[8]=a*M+l*D+c*G+o*tt,r[12]=a*y+l*N+c*H+o*gt,r[1]=h*A+f*w+d*B+p*Z,r[5]=h*u+f*P+d*F+p*q,r[9]=h*M+f*D+d*G+p*tt,r[13]=h*y+f*N+d*H+p*gt,r[2]=m*A+v*w+g*B+_*Z,r[6]=m*u+v*P+g*F+_*q,r[10]=m*M+v*D+g*G+_*tt,r[14]=m*y+v*N+g*H+_*gt,r[3]=T*A+I*w+E*B+R*Z,r[7]=T*u+I*P+E*F+R*q,r[11]=T*M+I*D+E*G+R*tt,r[15]=T*y+I*N+E*H+R*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],h=t[2],f=t[6],d=t[10],p=t[14],m=t[3],v=t[7],g=t[11],_=t[15],T=c*p-o*d,I=l*p-o*f,E=l*d-c*f,R=a*p-o*h,A=a*d-c*h,u=a*f-l*h;return e*(v*T-g*I+_*E)-n*(m*T-g*R+_*A)+s*(m*I-v*R+_*u)-r*(m*E-v*A+g*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],h=t[10];return e*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],f=t[9],d=t[10],p=t[11],m=t[12],v=t[13],g=t[14],_=t[15],T=e*l-n*a,I=e*c-s*a,E=e*o-r*a,R=n*c-s*l,A=n*o-r*l,u=s*o-r*c,M=h*v-f*m,y=h*g-d*m,w=h*_-p*m,P=f*g-d*v,D=f*_-p*v,N=d*_-p*g,B=T*N-I*D+E*P+R*w-A*y+u*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/B;return t[0]=(l*N-c*D+o*P)*F,t[1]=(s*D-n*N-r*P)*F,t[2]=(v*u-g*A+_*R)*F,t[3]=(d*A-f*u-p*R)*F,t[4]=(c*w-a*N-o*y)*F,t[5]=(e*N-s*w+r*y)*F,t[6]=(g*E-m*u-_*I)*F,t[7]=(h*u-d*E+p*I)*F,t[8]=(a*D-l*w+o*M)*F,t[9]=(n*w-e*D-r*M)*F,t[10]=(m*A-v*E+_*T)*F,t[11]=(f*E-h*A-p*T)*F,t[12]=(l*y-a*P-c*M)*F,t[13]=(e*P-n*y+s*M)*F,t[14]=(v*I-m*R-g*T)*F,t[15]=(h*R-f*I+d*T)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,h=a+a,f=l+l,d=r*o,p=r*h,m=r*f,v=a*h,g=a*f,_=l*f,T=c*o,I=c*h,E=c*f,R=n.x,A=n.y,u=n.z;return s[0]=(1-(v+_))*R,s[1]=(p+E)*R,s[2]=(m-I)*R,s[3]=0,s[4]=(p-E)*A,s[5]=(1-(d+_))*A,s[6]=(g+T)*A,s[7]=0,s[8]=(m+I)*u,s[9]=(g-T)*u,s[10]=(1-(d+v))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),l=Ns.set(s[4],s[5],s[6]).length(),c=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let o=1/a,h=1/l,f=1/c;return Zn.elements[0]*=o,Zn.elements[1]*=o,Zn.elements[2]*=o,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,e.setFromRotationMatrix(Zn),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=kn,c=!1){let o=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(l===kn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===$s)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=f,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=kn,c=!1){let o=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),m,v;if(c)m=1/(a-r),v=a/(a-r);else if(l===kn)m=-2/(a-r),v=-(a+r)/(a-r);else if(l===$s)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=f,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=m,o[14]=v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new O,Zn=new Qt,a0=new O(0,0,0),o0=new O(1,1,1),Vi=new O,Pa=new O,Sn=new O,ed=new Qt,nd=new we,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nd.setFromEuler(this),this.setFromQuaternion(nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l0=0,id=new O,Us=new we,Mi=new Qt,La=new O,Er=new O,c0=new O,h0=new we,sd=new O(1,0,0),rd=new O(0,1,0),ad=new O(0,0,1),od={type:"added"},u0={type:"removed"},Fs={type:"childadded",child:null},Sc={type:"childremoved",child:null},wc=!0,Tc=!0,ln=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Qn,n=new we,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Vt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(sd,t)}rotateY(t){return this.rotateOnAxis(rd,t)}rotateZ(t){return this.rotateOnAxis(ad,t)}translateOnAxis(t,e){return id.copy(t).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sd,t)}translateY(t){return this.translateOnAxis(rd,t)}translateZ(t){return this.translateOnAxis(ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?La.copy(t):La.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Er,La,this.up):Mi.lookAt(La,Er,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Mi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(od),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u0),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(od),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,h0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let f=c[o];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=t}};ln.DEFAULT_UP=new O(0,1,0);var xn=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},d0={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),_=this._getHandJoint(o,v);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=o.joints["index-finger-tip"],f=o.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,m=.005;o.inputState.pinching&&d>p+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&d<=p-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(d0)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},us={h:0,s:0,l:0};function Ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=t0(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ac(a,r,t+1/3),this.g=Ac(a,r,t),this.b=Ac(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return se.workingToColorSpace(on.copy(this),t),Math.round(re(on.r*255,0,255))*65536+Math.round(re(on.g*255,0,255))*256+Math.round(re(on.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let f=a-l;switch(o=h<=.5?f/(a+l):f/(2-a-l),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=o,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=De){se.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(us),$n.s===0&&($n.h=us.h),us.s===0&&(us.h=$n.h);let n=xc($n.h,us.h,e),s=xc($n.s,us.s,e),r=xc($n.l,us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ne;ne.NAMES=mf;var Br=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new O,bi=new O,Ec=new O,Si=new O,Os=new O,ks=new O,ld=new O,Rc=new O,Cc=new O,Ic=new O,Pc=new ae,Lc=new ae,Dc=new ae,zr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),bi.subVectors(n,e),Ec.subVectors(t,e);let a=Jn.dot(Jn),l=Jn.dot(bi),c=Jn.dot(Ec),o=bi.dot(bi),h=bi.dot(Ec),f=a*o-l*l;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(o*c-l*h)*d,m=(a*h-l*c)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(a,Si.y),c.addScaledVector(l,Si.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Pc.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Pc.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,n),Dc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Pc,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Dc,r.z),a}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),bi.subVectors(t,e),Jn.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Os.subVectors(s,n),ks.subVectors(r,n),Rc.subVectors(t,n);let c=Os.dot(Rc),o=ks.dot(Rc);if(c<=0&&o<=0)return e.copy(n);Cc.subVectors(t,s);let h=Os.dot(Cc),f=ks.dot(Cc);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*o;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Os,a);Ic.subVectors(t,r);let p=Os.dot(Ic),m=ks.dot(Ic);if(m>=0&&p<=m)return e.copy(r);let v=p*o-c*m;if(v<=0&&o>=0&&m<=0)return l=o/(o-m),e.copy(n).addScaledVector(ks,l);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return ld.subVectors(r,s),l=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(ld,l);let _=1/(g+v+d);return a=v*_,l=d*_,e.copy(n).addScaledVector(Os,a).addScaledVector(ks,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),Na.subVectors(this.max,Rr),Bs.subVectors(t.a,Rr),zs.subVectors(t.b,Rr),Hs.subVectors(t.c,Rr),!Nc(f0,Bs,zs,Hs,Na)))return!1;Wi.subVectors(zs,Bs),Xi.subVectors(Hs,zs),ds.subVectors(Bs,Hs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ds.z,ds.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ds.z,0,-ds.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ds.y,ds.x,0];return Nc(e,Bs,zs,Hs,Na)?(Ua.crossVectors(Wi,Xi),e=[Ua.x,Ua.y,Ua.z],Nc(e,Bs,zs,Hs,Na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new O,new O,new O,new O,new O,new O,new O,new O],Kn=new O,Da=new Ei,Bs=new O,zs=new O,Hs=new O,Wi=new O,Xi=new O,ds=new O,Rr=new O,Na=new O,Ua=new O,fs=new O,f0=[1,0,0,0,1,0,0,0,1];function Nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let l=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=t.dot(fs),o=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var ke=new O,Fa=new jt,p0=0,he=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hf,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):e0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):n0(t,this.array)}};var Hr=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var mn=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},m0=new Ei,Cr=new O,Uc=new O,Ri=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):m0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Uc)),this.expandByPoint(Cr.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},g0=0,On=new Qt,Fc=new ln,Gs=new O,wn=new Ei,Ir=new Ei,ri=new O,Oa=new O,ka=new O,Ne=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Km(t)?Gr:Hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oa.addVectors(this.boundingBox.min,wn.min),ka.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Oa),this.boundingBox.expandByPoint(ka)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ir.setFromBufferAttribute(l),this.morphTargetsRelative?(Oa.addVectors(wn.min,Ir.min),ka.addVectors(wn.max,Ir.max),wn.expandByPoint(Oa),wn.expandByPoint(ka)):(wn.expandByPoint(Ir.min),wn.expandByPoint(Ir.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ri.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ri));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)ri.fromBufferAttribute(l,o),c&&(Gs.fromBufferAttribute(t,o),ri.add(Gs)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let y=0;y<n.count;y++)l[y]=new O,c[y]=new O;let h=new O,f=new O,d=new O,p=new jt,m=new jt,v=new jt,g=new O,_=new O;function T(y,w,P){o[y]=o[w]=o[P]=1,h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),p.fromBufferAttribute(r,y),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,P),f.sub(h),d.sub(h),m.sub(p),v.sub(p);let D=1/(m.x*v.y-v.x*m.y);isFinite(D)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(D),_.copy(d).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(D),l[y].add(g),l[w].add(g),l[P].add(g),c[y].add(_),c[w].add(_),c[P].add(_))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let y=0,w=I.length;y<w;++y){let P=I[y],D=P.start,N=P.count;for(let B=D,F=Math.min(t.count,D+N);B<F;B+=3)T(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let E=new O,R=new O,A=new O,u=new O;function M(y){A.fromBufferAttribute(s,y),u.copy(A);let w=l[y];E.copy(w),E.sub(A.multiplyScalar(A.dot(w))).normalize(),E.lengthSq()===0&&(Math.abs(u.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(u,E).normalize()),R.crossVectors(u,w);let D=R.dot(c[y])<0?-1:1;a.setXYZW(y,E.x,E.y,E.z,D)}for(let y=0,w=n.count;y<w;++y)o[y]&&M(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,l=new O,c=new O,o=new O,h=new O,f=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),o.fromBufferAttribute(n,g),l.add(h),c.add(h),o.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,o.x,o.y,o.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(l,c){let o=l.array,h=l.itemSize,f=l.normalized,d=new o.constructor(c.length*h),p=0,m=0;for(let v=0,g=c.length;v<g;v++){l.isInterleavedBufferAttribute?p=c[v]*l.data.stride+l.offset:p=c[v]*h;for(let _=0;_<h;_++)d[m++]=o[p++]}return new he(d,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=t(c,n);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,f=o.length;h<f;h++){let d=o[h],p=t(d,n);c.push(p)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let o=n[c];t.data.attributes[c]=o.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let f=0,d=o.length;f<d;f++){let p=o[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(e))}let r=t.morphAttributes;for(let o in r){let h=[],f=r[o];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,h=a.length;o<h;o++){let f=a[o];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new O,_0=new O,x0=new Vt,jn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oc.subVectors(n,e).cross(_0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||x0.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},v0=0,Ci=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=or,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new O,kc=new O,Ba=new O,za=new O,Qs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kc.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),za.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ba),l=za.dot(this.direction),c=-za.dot(Ba),o=za.lengthSq(),h=Math.abs(1-a*a),f,d,p,m;if(h>0)if(f=a*c-l,d=a*l-c,m=r*h,f>=0)if(d>=-m)if(d<=m){let v=1/h;f*=v,d*=v,p=f*(f+a*d+2*l)+d*(a*f+d+2*c)+o}else d=r,f=Math.max(0,-(a*d+l)),p=-f*f+d*(d+2*c)+o;else d=-r,f=Math.max(0,-(a*d+l)),p=-f*f+d*(d+2*c)+o;else d<=-m?(f=Math.max(0,-(-a*r+l)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+o):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+o):(f=Math.max(0,-(a*r+l)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+o);else d=a>0?-r:r,f=Math.max(0,-(a*d+l)),p=-f*f+d*(d+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(kc).addScaledVector(Ba,d),p}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return o>=0?(n=(t.min.x-d.x)*o,s=(t.max.x-d.x)*o):(n=(t.max.x-d.x)*o,s=(t.min.x-d.x)*o),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(l=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,f=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,_=n.x-a.x,T=n.y-a.y,I=n.z-a.z,E=Math.abs(c),R=Math.abs(o),A=Math.abs(h),u,M,y,w,P,D,N,B,F,G,H,Z;if(E>=R&&E>=A?(y=c,D=f,F=m,Z=_,c>=0?(u=o,M=h,w=d,P=p,N=v,B=g,G=T,H=I):(u=h,M=o,w=p,P=d,N=g,B=v,G=I,H=T)):R>=A?(y=o,D=d,F=v,Z=T,o>=0?(u=h,M=c,w=p,P=f,N=g,B=m,G=I,H=_):(u=c,M=h,w=f,P=p,N=m,B=g,G=_,H=I)):(y=h,D=p,F=g,Z=I,h>=0?(u=c,M=o,w=f,P=d,N=m,B=v,G=_,H=T):(u=o,M=c,w=d,P=f,N=v,B=m,G=T,H=_)),y===0)return null;let q=u/y,tt=M/y,gt=1/y,xt=w-q*D,Gt=P-tt*D,J=N-q*F,_t=B-tt*F,St=G-q*Z,lt=H-tt*Z,rt=St*_t-lt*J,Pt=xt*lt-Gt*St,pe=J*Gt-_t*xt;if(s){if(rt<0||Pt<0||pe<0)return null}else if((rt<0||Pt<0||pe<0)&&(rt>0||Pt>0||pe>0))return null;let Dt=rt+Pt+pe;if(Dt===0)return null;let le=gt*(rt*D+Pt*F+pe*Z);return(Dt>0?le<0:le>0)?null:this.at(le/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cd=new Qt,ps=new Qs,Ha=new Ri,hd=new O,Ga=new O,Va=new O,Wa=new O,ud=new O,dd=new O,fd=new O,Xa=new jt,qa=new jt,Ya=new jt,Bc=new ae,Za=new ae,pd=new O,$a=new O,te=class extends ln{constructor(t=new Ne,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Za.setScalar(0);for(let o=0,h=a.length;o<h;o++){let f=c[o];f!==0&&(Bc.fromBufferAttribute(a[o],e),l?Za.addScaledVector(Bc,f):Za.addScaledVector(Bc.sub(n),f))}n.add(Za)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Ha.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Ha,hd)===null||ps.origin.distanceToSquared(hd)>(t.far-t.near)**2))&&(cd.copy(r).invert(),ps.copy(t.ray).applyMatrix4(cd),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],_=a[g.materialIndex],T=Math.max(g.start,p.start),I=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let E=T,R=I;E<R;E+=3){let A=l.getX(E),u=l.getX(E+1),M=l.getX(E+2);s=Ja(this,_,t,n,o,h,f,A,u,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,_=v;g<_;g+=3){let T=l.getX(g),I=l.getX(g+1),E=l.getX(g+2);s=Ja(this,a,t,n,o,h,f,T,I,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],_=a[g.materialIndex],T=Math.max(g.start,p.start),I=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let E=T,R=I;E<R;E+=3){let A=E,u=E+1,M=E+2;s=Ja(this,_,t,n,o,h,f,A,u,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=m,_=v;g<_;g+=3){let T=g,I=g+1,E=g+2;s=Ja(this,a,t,n,o,h,f,T,I,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function y0(i,t,e,n,s,r,a,l){let c;if(t.side===Qe?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===Ki,l),c===null)return null;$a.copy(l),$a.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo($a);return o<e.near||o>e.far?null:{distance:o,point:$a.clone(),object:i}}function Ja(i,t,e,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,Ga),i.getVertexAttribute("position",c,Va),i.getVertexAttribute("position",o,Wa);let h=y0(i,t,e,n,Ga,Va,Wa,pd);if(h){let f=new O;zr.getBarycoord(pd,Ga,Va,Wa,f),s&&(i.getVertexAttribute("uv",l,Xa),i.getVertexAttribute("uv",c,qa),i.getVertexAttribute("uv",o,Ya),h.uv=new jt().addScaledVector(Xa,f.x).addScaledVector(qa,f.y).addScaledVector(Ya,f.z)),r&&(i.getVertexAttribute("uv1",l,Xa),i.getVertexAttribute("uv1",c,qa),i.getVertexAttribute("uv1",o,Ya),h.uv1=new jt().addScaledVector(Xa,f.x).addScaledVector(qa,f.y).addScaledVector(Ya,f.z)),a&&(i.getVertexAttribute("normal",l,ud),i.getVertexAttribute("normal",c,dd),i.getVertexAttribute("normal",o,fd),h.normal=new O().addScaledVector(ud,f.x).addScaledVector(dd,f.y).addScaledVector(fd,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:c,c:o,normal:new O,materialIndex:0};zr.getNormal(Ga,Va,Wa,d.normal),h.face=d,h.barycoord=f}return h}var Pr=new ae,md=new ae,gd=new ae,_d=new ae,Lr=new ae,Ka=new O,zc=new Ri,xd=new Qt,Hc=new Qs,Vr=class extends te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vc,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ka),this.boundingBox.expandByPoint(Ka)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ka),this.boundingSphere.expandByPoint(Ka)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(s),t.ray.intersectsSphere(zc)!==!1&&(xd.copy(s).invert(),Hc.copy(t.ray).applyMatrix4(xd),!(this.boundingBox!==null&&Hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Lr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Lr),n.x=Lr.x,n.y=Lr.y,n.z=Lr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;md.fromBufferAttribute(s.attributes.skinIndex,t),gd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Pr.copy(e),e.set(0,0,0,0)):(Pr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Pr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=gd.getComponent(r);if(a!==0){let l=md.getComponent(r);_d.copy(Pr).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),e.addScaledVector(_d,a)}}return e.isVector4&&(e.w=Pr.w),e.applyMatrix4(this.bindMatrixInverse)}},tr=class extends ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wr=class extends $e{constructor(t=null,e=1,n=1,s,r,a,l,c,o=Ce,h=Ce,f,d){super(null,a,l,c,o,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vd=new Qt,M0=new Qt,Xr=class i{constructor(t=[],e=[]){this.uuid=cr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let l=t[r]?t[r].matrixWorld:M0;vd.multiplyMatrices(l,e[r]),vd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Wr(e,t,t,Hn,En);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ut("Skeleton: No bone found with UUID:",r),a=new tr),this.bones.push(a),this.boneInverses.push(new Qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let l=n[s];t.boneInverses.push(l.toArray())}return t}};var ms=new Ri,b0=new jt(.5,.5),ja=new O,Yi=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],f=r[5],d=r[6],p=r[7],m=r[8],v=r[9],g=r[10],_=r[11],T=r[12],I=r[13],E=r[14],R=r[15];if(s[0].setComponents(o-a,p-h,_-m,R-T).normalize(),s[1].setComponents(o+a,p+h,_+m,R+T).normalize(),s[2].setComponents(o+l,p+f,_+v,R+I).normalize(),s[3].setComponents(o-l,p-f,_-v,R-I).normalize(),n)s[4].setComponents(c,d,g,E).normalize(),s[5].setComponents(o-c,p-d,_-g,R-E).normalize();else if(s[4].setComponents(o-c,p-d,_-g,R-E).normalize(),e===kn)s[5].setComponents(o+c,p+d,_+g,R+E).normalize();else if(e===$s)s[5].setComponents(c,d,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=b0.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ja.x=s.normal.x>0?t.max.x:t.min.x,ja.y=s.normal.y>0?t.max.y:t.min.y,ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new Qt,yo=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Mo=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Md=new Qt,Zc=new Qs,Qa=new Ri,to=new O,qr=class extends ln{constructor(t=new Ne,e=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,t.ray.intersectsSphere(Qa)===!1)return;Md.copy(s).invert(),Zc.copy(t.ray).applyMatrix4(Md);let l=r/s.getMaxScaleOnAxis(),c=l*l,o=n.index,f=n.attributes.position;if(o!==null){let d=Math.max(0,a.start),p=Math.min(o.count,a.start+a.count);for(let m=d,v=p;m<v;m++){let g=o.getX(m);to.fromBufferAttribute(f,g),bd(to,g,c,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=d,v=p;m<v;m++)to.fromBufferAttribute(f,m),bd(to,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function bd(i,t,e,n,s,r,a){let l=Zc.distanceSqToPoint(i);if(l<e){let c=new O;Zc.closestPointToPoint(i,c),c.applyMatrix4(n);let o=s.ray.origin.distanceTo(c);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Yr=class extends $e{constructor(t=[],e=Pi,n,s,r,a,l,c,o,h){super(t,e,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bn=class extends $e{constructor(t,e,n,s,r,a,l,c,o){super(t,e,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends $e{constructor(t,e,n=ei,s,r,a,l=Ce,c=Ce,o,h=ci,f=1){if(h!==ci&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zr=class extends Ii{constructor(t,e=ei,n=Pi,s,r,a=Ce,l=Ce,c,o=ci){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,c,o),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$r=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},er=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],f=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mn(o,3)),this.setAttribute("normal",new mn(h,3)),this.setAttribute("uv",new mn(f,2));function m(v,g,_,T,I,E,R,A,u,M,y){let w=E/u,P=R/M,D=E/2,N=R/2,B=A/2,F=u+1,G=M+1,H=0,Z=0,q=new O;for(let tt=0;tt<G;tt++){let gt=tt*P-N;for(let xt=0;xt<F;xt++){let Gt=xt*w-D;q[v]=Gt*T,q[g]=gt*I,q[_]=B,o.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[_]=A>0?1:-1,h.push(q.x,q.y,q.z),f.push(xt/u),f.push(1-tt/M),H+=1}}for(let tt=0;tt<M;tt++)for(let gt=0;gt<u;gt++){let xt=d+gt+F*tt,Gt=d+gt+F*(tt+1),J=d+(gt+1)+F*(tt+1),_t=d+(gt+1)+F*tt;c.push(xt,Gt,_t),c.push(Gt,J,_t),Z+=6}l.addGroup(p,Z,y),p+=Z,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nr=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],m=0,v=[],g=n/2,_=0;T(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new mn(f,3)),this.setAttribute("normal",new mn(d,3)),this.setAttribute("uv",new mn(p,2));function T(){let E=new O,R=new O,A=0,u=(e-t)/n;for(let M=0;M<=r;M++){let y=[],w=M/r,P=w*(e-t)+t;for(let D=0;D<=s;D++){let N=D/s,B=N*c+l,F=Math.sin(B),G=Math.cos(B);R.x=P*F,R.y=-w*n+g,R.z=P*G,f.push(R.x,R.y,R.z),E.set(F,u,G).normalize(),d.push(E.x,E.y,E.z),p.push(N,1-w),y.push(m++)}v.push(y)}for(let M=0;M<s;M++)for(let y=0;y<r;y++){let w=v[y][M],P=v[y+1][M],D=v[y+1][M+1],N=v[y][M+1];(t>0||y!==0)&&(h.push(w,P,N),A+=3),(e>0||y!==r-1)&&(h.push(P,D,N),A+=3)}o.addGroup(_,A,0),_+=A}function I(E){let R=m,A=new jt,u=new O,M=0,y=E===!0?t:e,w=E===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*w,0),d.push(0,w,0),p.push(.5,.5),m++;let P=m;for(let D=0;D<=s;D++){let B=D/s*c+l,F=Math.cos(B),G=Math.sin(B);u.x=y*G,u.y=g*w,u.z=y*F,f.push(u.x,u.y,u.z),d.push(0,w,0),A.x=F*.5+.5,A.y=G*.5*w+.5,p.push(A.x,A.y),m++}for(let D=0;D<s;D++){let N=R+D,B=P+D;E===!0?h.push(B,B+1,N):h.push(B+1,B,N),M+=3}o.addGroup(_,M,E===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Je=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,f=t/l,d=e/c,p=[],m=[],v=[],g=[];for(let _=0;_<h;_++){let T=_*d-a;for(let I=0;I<o;I++){let E=I*f-r;m.push(E,-T,0),v.push(0,0,1),g.push(I/l),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let T=0;T<l;T++){let I=T+o*_,E=T+o*(_+1),R=T+1+o*(_+1),A=T+1+o*_;p.push(I,E,A),p.push(E,R,A)}this.setIndex(p),this.setAttribute("position",new mn(m,3)),this.setAttribute("normal",new mn(v,3)),this.setAttribute("uv",new mn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sd(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function S0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var gf={clone:Ms,merge:cn},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=S0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bo=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_s=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ir=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},So=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case qc:r=t,l=2*e-n;break;case Yc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qc:a=t,c=2*n-e;break;case Yc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let o=(n-e)*.5,h=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,_=-d*g+2*d*v-d*m,T=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,I=(-1-p)*g+(1.5+p)*v+.5*m,E=p*g-p*v;for(let R=0;R!==l;++R)r[R]=_*a[h+R]+T*a[o+R]+I*a[c+R]+E*a[f+R];return r}},To=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==l;++d)r[d]=a[o+d]*f+a[c+d]*h;return r}},Ao=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Eo=class extends Zi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==l;++g)r[g]=a[o+g]*v+a[c+g]*m;return r}let d=l*2,p=t-1;for(let m=0;m!==l;++m){let v=a[o+m],g=a[c+m],_=p*d+m*2,T=f[_],I=f[_+1],E=t*d+m*2,R=h[E],A=h[E+1],u=E0(n,e,T,R,s);r[m]=_f(u,v,I,A,g)}return r}};function _f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function A0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function E0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=_f(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=A0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),eo(t.settings)&&(n.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case mo:e=this.InterpolantFactoryMethodLinear;break;case ro:e=this.InterpolantFactoryMethodSmooth;break;case Wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;eo(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;eo(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){zt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){zt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&Qm(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){zt("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],h=t[l+1];if(o!==h&&(l!==1||o!==t[0]))if(s)c=!0;else{let f=l*n,d=f-n,p=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[d+m]||v!==e[p+m]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let f=l*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=mo;var $i=class extends An{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Dr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Ro.prototype.ValueTypeName="color";var Co=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="number";var Io=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),o=t*l;for(let h=o+l;o!==h;o+=4)we.slerpFlat(r,0,a,o-l,a,o,c);return r}},Jr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Io(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends An{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Dr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Po.prototype.ValueTypeName="vector";var Lo=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return o.push(h,f),this},this.removeHandler=function(h){let f=o.indexOf(h);return f!==-1&&o.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=o.length;f<d;f+=2){let p=o[f],m=o[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new Lo,Do=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Kr=class extends sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new Qt,Ad=new O,Ed=new O,No=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;t.coordinateSystem===$s||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},no=new O,io=new we,ai=new O,jr=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(no,io,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(no,io,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new O,Rd=new jt,Cd=new jt,pn=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Cd),e.subVectors(Cd,Rd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_c*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qr=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$c=class extends No{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ea=class extends sr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ws=-90,Xs=1,rr=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new pn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let a=new pn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let l=new pn(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new pn(Ws,Xs,t,e);c.layers=this.layers,this.add(c);let o=new pn(Ws,Xs,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Uo=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Eh="\\[\\]\\.:\\/",R0=new RegExp("["+Eh+"]","g"),Rh="[^"+Eh+"]",C0="[^"+Eh.replace("\\.","")+"]",I0=/((?:WC+[\/:])*)/.source.replace("WC",Rh),P0=/(WCOD+)?/.source.replace("WCOD",C0),L0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),D0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),N0=new RegExp("^"+I0+P0+L0+D0+"$"),U0=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],Jc=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(R0,"")}static parseTrackName(t){let e=N0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);U0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(n)||so.includes(e.objectIndex)||so.includes(s)||so.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[s];if(a===void 0){let o=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Jc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C1=new Float32Array(1);var Kc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ch(i,t,e,n){let s=F0(n);switch(e){case _h:return i*t;case vh:return i*t/s.components*s.byteLength;case zo:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case Ho:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case Go:return i*t*4/s.components*s.byteLength;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:case qo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Xo:return Math.max(i,8)*Math.max(t,8)/2;case Yo:case Zo:case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case ha:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ua:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(i){switch(i){case vn:case fh:return{byteLength:1,components:1};case lr:case ph:case ni:return{byteLength:2,components:1};case ko:case Bo:return{byteLength:2,components:4};case ei:case Oo:case En:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function k0(i){let t=new WeakMap;function e(c,o){let h=c.array,f=c.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(o,p),i.bufferData(o,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,o,h){let f=o.array,d=o.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let v=d[p],g=d[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,v=d.length;m<v;m++){let g=d[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=t.get(c);o&&(i.deleteBuffer(o.buffer),t.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,o));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,o),h.version=c.version}}return{get:r,remove:a,update:l}}var B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Fg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Og=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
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
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,__=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,b_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,S_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,w_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,A_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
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
}`,X_=`#if DEPTH_PACKING == 3200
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
}`,q_=`#define DISTANCE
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
}`,Y_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,rx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ax=`#define PHONG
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
}`,ox=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,lx=`#define STANDARD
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
}`,cx=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,hx=`#define TOON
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
}`,ux=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,dx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,gx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:B0,alphahash_pars_fragment:z0,alphamap_fragment:H0,alphamap_pars_fragment:G0,alphatest_fragment:V0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:q0,batching_pars_vertex:Y0,batching_vertex:Z0,begin_vertex:$0,beginnormal_vertex:J0,bsdfs:K0,iridescence_fragment:j0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:_g,envmap_pars_fragment:xg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Ig,envmap_vertex:yg,fog_vertex:Mg,fog_pars_vertex:bg,fog_fragment:Sg,fog_pars_fragment:wg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Ug,lights_physical_pars_fragment:Fg,lights_fragment_begin:Og,lights_fragment_maps:kg,lights_fragment_end:Bg,lightprobes_pars_fragment:zg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Kg,morphcolor_vertex:jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:t_,morphtarget_vertex:e_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:a_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:c_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:u_,opaque_fragment:d_,packing:f_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:__,roughnessmap_fragment:x_,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:M_,shadowmap_vertex:b_,shadowmask_pars_fragment:S_,skinbase_vertex:w_,skinning_pars_vertex:T_,skinning_vertex:A_,skinnormal_vertex:E_,specularmap_fragment:R_,specularmap_pars_fragment:C_,tonemapping_fragment:I_,tonemapping_pars_fragment:P_,transmission_fragment:L_,transmission_pars_fragment:D_,uv_pars_fragment:N_,uv_pars_vertex:U_,uv_vertex:F_,worldpos_vertex:O_,background_vert:k_,background_frag:B_,backgroundCube_vert:z_,backgroundCube_frag:H_,cube_vert:G_,cube_frag:V_,depth_vert:W_,depth_frag:X_,distance_vert:q_,distance_frag:Y_,equirect_vert:Z_,equirect_frag:$_,linedashed_vert:J_,linedashed_frag:K_,meshbasic_vert:j_,meshbasic_frag:Q_,meshlambert_vert:tx,meshlambert_frag:ex,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:sx,meshnormal_frag:rx,meshphong_vert:ax,meshphong_frag:ox,meshphysical_vert:lx,meshphysical_frag:cx,meshtoon_vert:hx,meshtoon_frag:ux,points_vert:dx,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:_x},pa=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new er(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:xs});r.uniforms.tEquirect.value=e;let a=new te(s,r),l=e.minFilter;return e.minFilter===Li&&(e.minFilter=gn),new rr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Sl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new rr(1,10,null),this._boxMesh=new te(new er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Pi||t.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wl(i,t,e){return new pa(i,{minFilter:Li,generateMipmaps:t,type:ni,colorSpace:Nr,depthBuffer:e})}function ur(i,t,e){return new Le({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Qe,blending:xs,depthTest:!1,depthWrite:!1})}function vf(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yf(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xx=256,Mf=256,vx=512,Lh=class{constructor(t){this._cubeMapGenerator=new Sl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yl(6/r),16),xx),l=Math.min(2*a,Mf),c=2/l,o=2/a,h=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wl(a,!1,!1),n.texture.minFilter=gn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=yx());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pi||t.mapping===ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yl(s),Mf),vx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function yx(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Mt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},pi={basic:{uniforms:cn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:cn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:cn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:cn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:cn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:cn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:cn([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:cn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:cn([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:cn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:cn([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:cn([Mt.common,Mt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:cn([Mt.lights,Mt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};pi.physical={uniforms:cn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Ml={r:0,b:0,g:0},Mx=new Qt,Hf=new Vt;Hf.set(-1,0,0,0,1,0,0,0,1);function bx(i,t,e,n,s,r){let a=new ne(0),l=s===!0?0:1,c,o,h=null,f=0,d=null,p=new WeakMap,m=null;function v(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let u=A.mapping;(u===Pi||u===ji||u===sa||u===ra)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(R):A=t.get(A)}return A}function g(R){let A=R.background,u=p.get(R);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},p.set(R,u));let M=R.backgroundBlurriness;if(u.texture!==A||u.version!==A.pmremVersion||u.blurriness!==M){let y=A.image;if(!(y&&(A.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;m===null&&(m=new Lh(i)),u.renderTarget=m.fromTexture(A,M,u.renderTarget),u.texture!==A&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),A.addEventListener("dispose",u.onTextureDispose),u.texture=A),u.version=A.pmremVersion,u.blurriness=M}return u.renderTarget.texture}function _(R){let A=!1,u=v(R);u===null?I(a,l):u&&u.isColor&&(I(u,1),A=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(R,A){let u=v(A);u&&u.isCubeTexture?(o===void 0&&(o=new te(new er(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Ms(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(M,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=u,o.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(A.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Hf),o.material.toneMapped=se.getTransfer(u.colorSpace)!==de,(h!==u||f!==u.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=u,f=u.version,d=i.toneMapping),o.layers.enableAll(),R.unshift(o,o.geometry,o.material,0,0,null)):u&&u.isTexture&&(c===void 0&&(c=new te(new Je(2,2),new Le({name:"BackgroundMaterial",uniforms:Ms(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=u,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=se.getTransfer(u.colorSpace)!==de,u.matrixAutoUpdate===!0&&u.updateMatrix(),c.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||f!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,f=u.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function I(R,A){R.getRGB(Ml,Ah(i)),e.buffers.color.setClear(Ml.r,Ml.g,Ml.b,A,r)}function E(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,A=1){a.set(R),l=A,I(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,I(a,l)},render:_,addToRenderList:T,dispose:E}}function Sx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(P,D,N,B,F){let G=!1,H=f(P,B,N,D);r!==H&&(r=H,o(r.object)),G=p(P,B,N,F),G&&m(P,B,N,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,E(P,D,N,B),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function o(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,D,N,B){let F=B.wireframe===!0,G=n[D.id];G===void 0&&(G={},n[D.id]=G);let H=P.isInstancedMesh===!0?P.id:0,Z=G[H];Z===void 0&&(Z={},G[H]=Z);let q=Z[N.id];q===void 0&&(q={},Z[N.id]=q);let tt=q[F];return tt===void 0&&(tt=d(c()),q[F]=tt),tt}function d(P){let D=[],N=[],B=[];for(let F=0;F<e;F++)D[F]=0,N[F]=0,B[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:B,object:P,attributes:{},index:null}}function p(P,D,N,B){let F=r.attributes,G=D.attributes,H=0,Z=N.getAttributes();for(let q in Z)if(Z[q].location>=0){let gt=F[q],xt=G[q];if(xt===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(xt=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(xt=P.instanceColor)),gt===void 0||gt.attribute!==xt||xt&&gt.data!==xt.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function m(P,D,N,B){let F={},G=D.attributes,H=0,Z=N.getAttributes();for(let q in Z)if(Z[q].location>=0){let gt=G[q];gt===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(gt=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(gt=P.instanceColor));let xt={};xt.attribute=gt,gt&&gt.data&&(xt.data=gt.data),F[q]=xt,H++}r.attributes=F,r.attributesNum=H,r.index=B}function v(){let P=r.newAttributes;for(let D=0,N=P.length;D<N;D++)P[D]=0}function g(P){_(P,0)}function _(P,D){let N=r.newAttributes,B=r.enabledAttributes,F=r.attributeDivisors;N[P]=1,B[P]===0&&(i.enableVertexAttribArray(P),B[P]=1),F[P]!==D&&(i.vertexAttribDivisor(P,D),F[P]=D)}function T(){let P=r.newAttributes,D=r.enabledAttributes;for(let N=0,B=D.length;N<B;N++)D[N]!==P[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function I(P,D,N,B,F,G,H){H===!0?i.vertexAttribIPointer(P,D,N,F,G):i.vertexAttribPointer(P,D,N,B,F,G)}function E(P,D,N,B){v();let F=B.attributes,G=N.getAttributes(),H=D.defaultAttributeValues;for(let Z in G){let q=G[Z];if(q.location>=0){let tt=F[Z];if(tt===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),tt!==void 0){let gt=tt.normalized,xt=tt.itemSize,Gt=t.get(tt);if(Gt===void 0)continue;let J=Gt.buffer,_t=Gt.type,St=Gt.bytesPerElement,lt=_t===i.INT||_t===i.UNSIGNED_INT||tt.gpuType===Oo;if(tt.isInterleavedBufferAttribute){let rt=tt.data,Pt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,pe=tt.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Dt=0;Dt<q.locationSize;Dt++)_(q.location+Dt,rt.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Dt=0;Dt<q.locationSize;Dt++)g(q.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Dt=0;Dt<q.locationSize;Dt++)I(q.location+Dt,xt/q.locationSize,_t,gt,Pt*St,(pe+xt/q.locationSize*Dt)*St,lt)}else{if(tt.isInstancedBufferAttribute){for(let rt=0;rt<q.locationSize;rt++)_(q.location+rt,tt.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let rt=0;rt<q.locationSize;rt++)g(q.location+rt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let rt=0;rt<q.locationSize;rt++)I(q.location+rt,xt/q.locationSize,_t,gt,xt*St,xt/q.locationSize*rt*St,lt)}}else if(H!==void 0){let gt=H[Z];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(q.location,gt);break;case 3:i.vertexAttrib3fv(q.location,gt);break;case 4:i.vertexAttrib4fv(q.location,gt);break;default:i.vertexAttrib1fv(q.location,gt)}}}}T()}function R(){y();for(let P in n){let D=n[P];for(let N in D){let B=D[N];for(let F in B){let G=B[F];for(let H in G)h(G[H].object),delete G[H];delete B[F]}}delete n[P]}}function A(P){if(n[P.id]===void 0)return;let D=n[P.id];for(let N in D){let B=D[N];for(let F in B){let G=B[F];for(let H in G)h(G[H].object),delete G[H];delete B[F]}}delete n[P.id]}function u(P){for(let D in n){let N=n[D];for(let B in N){let F=N[B];if(F[P.id]===void 0)continue;let G=F[P.id];for(let H in G)h(G[H].object),delete G[H];delete F[P.id]}}}function M(P){for(let D in n){let N=n[D],B=P.isInstancedMesh===!0?P.id:0,F=N[B];if(F!==void 0){for(let G in F){let H=F[G];for(let Z in H)h(H[Z].object),delete H[Z];delete F[G]}delete N[B],Object.keys(N).length===0&&delete n[D]}}}function y(){w(),a=!0,r!==s&&(r=s,o(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:y,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:u,initAttributes:v,enableAttribute:g,disableUnusedAttributes:T}}function wx(i,t,e){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),e.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),e.update(o,n,h))}function l(c,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let d=0;for(let p=0;p<h;p++)d+=o[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Tx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Hn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(u){let M=u===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==vn&&u!==En&&!M&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",h=c(o);h!==o&&(Ut("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:T,maxVaryings:I,maxFragmentUniforms:E,maxSamples:R,samples:A}}function Ax(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,l=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,_=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):o();else{let T=r?0:n,I=T*4,E=_.clippingState||null;c.value=E,E=h(m,d,I,p);for(let R=0;R!==I;++R)E[R]=e[R];_.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let _=p+v*4,T=d.matrixWorldInverse;l.getNormalMatrix(T),(g===null||g.length<_)&&(g=new Float32Array(_));for(let I=0,E=p;I!==v;++I,E+=4)a.copy(f[I]).applyMatrix4(T,l),a.normal.toArray(g,E),g[E+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var bf=256,Ex=3,Rx=20,Gf=256,Vf=16,Cx=3,Ix=new O,Px=new ne,Tl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Ix}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Px));let g=new rr(n,s,h);return g.position.copy(l),g.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bf,yl(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===ji?this._setSize(t.image.length===0?bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wl(t,!1,!1),n=Math.log2(t)-Ex;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lx(),this._integrationMaterial=Dx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vf);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Cx)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Gf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Nx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Lx(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dx(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nx(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ux(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===sa||p===ra)if(t.has(d)){let m=t.get(d).texture;return l(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new pa(m.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",o),l(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===sa||p===ra,v=p===Pi||p===ji;if(m||v){let g=e.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Tl(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let T=d.image;return m&&T&&T.height>0||v&&T&&c(T)?(n===null&&(n=new Tl(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function l(d,p){return p===sa?d.mapping=Pi:p===ra&&(d.mapping=ji),d}function c(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function o(d){let p=d.target;p.removeEventListener("dispose",o);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Fx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function Ox(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function f(m){let v=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let T=v!==null?v.count:g.count-1,I=g.count>=65535?Gr:Hr,E=new I(Math.ceil(T/3)*6,1),R=E.array;if(v!==null){let u=v.array;_=v.version;for(let M=0,y=0;M<T;M+=3){let w=u[M+0],P=u[M+1],D=u[M+2];R[y++]=w,R[y++]=P,R[y++]=P,R[y++]=D,R[y++]=D,R[y++]=w}}else{_=g.version;for(let u=0,M=0;u<T;u+=3){let y=u+0,w=u+1,P=u+2;R[M++]=y,R[M++]=w,R[M++]=w,R[M++]=P,R[M++]=P,R[M++]=y}}E.version=_;let A=r.get(m);A&&t.remove(A),r.set(m,E)}function d(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:o,update:h,getWireframeAttribute:d,dispose:p}}function kx(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function o(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let v=0;for(let g=0;g<p;g++)v+=d[g];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function Bx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zx(i,t,e){let n=new WeakMap,s=new ae;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==f){let y=function(){u.dispose(),n.delete(l),l.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],I=0;p===!0&&(I=1),m===!0&&(I=2),v===!0&&(I=3);let E=l.attributes.position.count*I,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let A=new Float32Array(E*R*4*f),u=new Or(A,E,R,f);u.type=En,u.needsUpdate=!0;let M=I*4;for(let w=0;w<f;w++){let P=g[w],D=_[w],N=T[w],B=E*R*4*w;for(let F=0;F<P.count;F++){let G=F*M;p===!0&&(s.fromBufferAttribute(P,F),A[B+G+0]=s.x,A[B+G+1]=s.y,A[B+G+2]=s.z,A[B+G+3]=0),m===!0&&(s.fromBufferAttribute(D,F),A[B+G+4]=s.x,A[B+G+5]=s.y,A[B+G+6]=s.z,A[B+G+7]=0),v===!0&&(s.fromBufferAttribute(N,F),A[B+G+8]=s.x,A[B+G+9]=s.y,A[B+G+10]=s.z,A[B+G+11]=N.itemSize===4?s.w:1)}}d={count:f,texture:u,size:new jt(E,R)},n.set(l,d),l.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<o.length;v++)p+=o[v];let m=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hx(i,t,e,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,f=o.geometry,d=t.get(o,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let p=o.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Gx={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[ia]:"ACES_FILMIC_TONE_MAPPING",[ch]:"AGX_TONE_MAPPING",[hh]:"NEUTRAL_TONE_MAPPING",[lh]:"CUSTOM_TONE_MAPPING"};function Vx(i,t,e,n,s,r){let a=new Tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new Ne;h.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mn([0,2,0,0,2,0],2));let f=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new te(h,f),p=new Qr(-1,1,1,-1,0,1),m=null,v=null,g=!1,_,T=null,I=[],E=!1,R=performance.now();this.setSize=function(A,u){a.setSize(A,u),l!==null&&l.setSize(A,u),c!==null&&c.setSize(A,u);for(let M=0;M<I.length;M++){let y=I[M];y.setSize&&y.setSize(A,u)}},this.setEffects=function(A){I=A,E=I.length>0&&I[0].isRenderPass===!0;let u=a.width,M=a.height;I.length>0&&l===null&&(l=new Tn(u,M,{type:ni,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(u,M,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&I.some(w=>w.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&o===null&&(o=new Ii(u,M),r===!0&&(o.format=di,o.type=ys)),a.dispose(),a.depthTexture=y?o:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let w=0;w<I.length;w++){let P=I[w];P.setSize&&P.setSize(u,M),y&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(o)}},this.begin=function(A,u){if(g||A.toneMapping===ui&&I.length===0)return!1;if(T=u,u!==null){let M=u.width,y=u.height;(a.width!==M||a.height!==y)&&this.setSize(M,y)}return E===!1&&A.setRenderTarget(a),_=A.toneMapping,A.toneMapping=ui,!0},this.hasRenderPass=function(){return E},this.end=function(A){A.toneMapping=_,g=!0;let u=performance.now(),M=(u-R)/1e3;R=u;let y=a,w=l;for(let P=0;P<I.length;P++){let D=I[P];D.enabled!==!1&&(D.render(A,w,y,M),D.needsSwap!==!1&&(y=w,w=w===l?c:l))}if(m!==A.outputColorSpace||v!==A.toneMapping){m=A.outputColorSpace,v=A.toneMapping,f.defines={},se.getTransfer(m)===de&&(f.defines.SRGB_TRANSFER="");let P=Gx[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,A.setRenderTarget(T),A.render(d,p),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),h.dispose(),f.dispose()}}var Wf=new $e,Xf=new Ii(1,1),qf=new Zr(1),Yf=new Or,Zf=new vo,$f=new Yr,Sf=[],wf=[],Tf=new Float32Array(16),Af=new Float32Array(9),Ef=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function El(i,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),We(e,n)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Af.set(n),i.uniformMatrix3fv(this.addr,!1,Af),We(e,n)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),We(e,n)}}function Kx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Rl(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rl(Xf):r=Wf,e.setTexture2D(t||r,s)}function av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zf,s)}function ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rl(qf):r=$f,e.setTextureCube(t||r,s)}function lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yf,s)}function cv(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return $x;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return lv}}function hv(i,t){i.uniform1fv(this.addr,t)}function uv(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function dv(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function fv(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function pv(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mv(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gv(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _v(i,t){i.uniform1iv(this.addr,t)}function xv(i,t){i.uniform2iv(this.addr,t)}function vv(i,t){i.uniform3iv(this.addr,t)}function yv(i,t){i.uniform4iv(this.addr,t)}function Mv(i,t){i.uniform1uiv(this.addr,t)}function bv(i,t){i.uniform2uiv(this.addr,t)}function Sv(i,t){i.uniform3uiv(this.addr,t)}function wv(i,t){i.uniform4uiv(this.addr,t)}function Tv(i,t,e){let n=this.cache,s=t.length,r=El(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rl(Xf):a=Wf;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Av(i,t,e){let n=this.cache,s=t.length,r=El(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zf,r[a])}function Ev(i,t,e){let n=this.cache,s=t.length,r=El(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Rl(qf):a=$f;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Rv(i,t,e){let n=this.cache,s=t.length,r=El(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yf,r[a])}function Cv(i){switch(i){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return _v;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return bv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Rv}}var Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cv(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cv(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function Rf(i,t){i.seq.push(t),i.map[t.id]=t}function Iv(i,t,e){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),a=Ih.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Rf(e,o===void 0?new Dh(l,i,t):new Nh(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new Uh(l),Rf(e,f)),e=f}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);Iv(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Pv=37297,Lv=0;function Dv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var If=new Vt;function Nv(i){se._getMatrix(If,se.workingColorSpace,i);let t=`mat3( ${If.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Ur:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dv(i.getShaderSource(t),l)}else return r}function Uv(i,t){let e=Nv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fv={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[ia]:"ACESFilmic",[ch]:"AgX",[hh]:"Neutral",[lh]:"Custom"};function Ov(i,t){let e=Fv[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bl=new O;function kv(){se.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),t=bl.y.toFixed(4),e=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function zv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function fa(i){return i!==""}function Lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(Gv,Vv)}function Vv(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fh(e)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(Wv,Xv)}function Xv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qv={[na]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function Yv(i){return qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zv={[ji]:"ENVMAP_MODE_REFRACTION"};function $v(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jv={[sh]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function Kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jv[i.combine]||"ENVMAP_BLENDING_NONE"}function jv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=Yv(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$v(e),f=Kv(e),d=Bv(e),p=zv(r),m=s.createProgram(),v,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(fa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(fa).join(`
`),g.length>0&&(g+=`
`)):(v=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),g=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ui?Ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),kv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=Fh(a),a=Lf(a,e),a=Df(a,e),l=Fh(l),l=Lf(l,e),l=Df(l,e),a=Nf(a),l=Nf(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=_+v+a,I=_+g+l,E=Cf(s,s.VERTEX_SHADER,T),R=Cf(s,s.FRAGMENT_SHADER,I);s.attachShader(m,E),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(R)||"",B=P.trim(),F=D.trim(),G=N.trim(),H=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,R);else{let q=Pf(s,E,"vertex"),tt=Pf(s,R,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+q+`
`+tt)}else B!==""?Ut("WebGLProgram: Program Info Log:",B):(F===""||G==="")&&(Z=!1);Z&&(w.diagnostics={runnable:H,programLog:B,vertexShader:{log:F,prefix:v},fragmentShader:{log:G,prefix:g}})}s.deleteShader(E),s.deleteShader(R),u=new hr(s,m),M=Hv(s,m)}let u;this.getUniforms=function(){return u===void 0&&A(this),u};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(m,Pv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=R,this}var Qv=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=Qv++,this.code=t,this.usedTimes=0}};function ty(i){return i===Qi||i===ha||i===ua}function ey(i,t,e,n,s,r){let a=new kr,l=new Oh,c=new Set,o=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(u){return c.add(u),u===0?"uv":`uv${u}`}function m(u,M,y,w,P,D){let N=w.fog,B=P.geometry,F=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?w.environment:null,G=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,H=t.get(u.envMap||F,G),Z=d[u.type],q=n.precision;u.precision!==null&&(q=n.getMaxPrecision(u.precision),q!==u.precision&&Ut("WebGLProgram.getParameters:",u.precision,"not supported, using",q,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,gt=tt!==void 0?tt.length:0,xt=0;B.morphAttributes.position!==void 0&&(xt=1),B.morphAttributes.normal!==void 0&&(xt=2),B.morphAttributes.color!==void 0&&(xt=3);let Gt,J,_t,St;if(Z){let yt=pi[Z];Gt=yt.vertexShader,J=yt.fragmentShader}else{Gt=u.vertexShader,J=u.fragmentShader;let yt=l.getVertexShaderStage(u),$t=l.getFragmentShaderStage(u);l.update(u,yt,$t),_t=yt.id,St=$t.id}let lt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),Pt=P.isInstancedMesh===!0,pe=P.isBatchedMesh===!0,Dt=!!u.map,le=!!u.matcap,ge=!!H,Kt=ge&&H.isPMREMTexture===!0,Ke=!!u.aoMap,Ie=!!u.lightMap,Dn=!!u.bumpMap&&u.wireframe===!1,Ae=!!u.normalMap,Xn=!!u.displacementMap,je=!!u.emissiveMap,bn=!!u.metalnessMap,Nn=!!u.roughnessMap,Un=u.anisotropy>0,k=u.clearcoat>0,Fn=u.diffuseRoughness>0,Ee=u.dispersion>0,Re=u.retroreflectivity>0,ut=u.iridescence>0,He=u.sheen>0,kt=u.transmission>0,Xt=Un&&!!u.anisotropyMap,C=k&&!!u.clearcoatMap,b=k&&!!u.clearcoatNormalMap,V=k&&!!u.clearcoatRoughnessMap,nt=Fn&&!!u.diffuseRoughnessMap,et=ut&&!!u.iridescenceMap,ct=ut&&!!u.iridescenceThicknessMap,dt=He&&!!u.sheenColorMap,j=He&&!!u.sheenRoughnessMap,Q=!!u.specularMap,ht=!!u.specularColorMap,wt=!!u.specularIntensityMap,L=kt&&!!u.transmissionMap,$=kt&&!!u.thicknessMap,it=!!u.gradientMap,ot=!!u.alphaMap,mt=u.alphaTest>0,vt=!!u.alphaHash,Bt=!!u.extensions,st=ui;u.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Yt=Kt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,It={shaderID:Z,shaderType:u.type,shaderName:u.name,vertexShader:Gt,fragmentShader:J,defines:u.defines,customVertexShaderID:_t,customFragmentShaderID:St,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:q,batching:pe,batchingColor:pe&&P._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&P.instanceColor!==null,instancingMorph:Pt&&P.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Dt,matcap:le,envMap:ge,envMapMode:ge&&H.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Yt.length-1:null,envMapSize:Kt?Yt[0].width:null,aoMap:Ke,lightMap:Ie,bumpMap:Dn,normalMap:Ae,displacementMap:Xn,emissiveMap:je,normalMapObjectSpace:Ae&&u.normalMapType===nf,normalMapTangentSpace:Ae&&u.normalMapType===vl,packedNormalMap:Ae&&u.normalMapType===vl&&ty(u.normalMap.format),metalnessMap:bn,roughnessMap:Nn,anisotropy:Un,anisotropyMap:Xt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:Fn,diffuseRoughnessMap:nt,dispersion:Ee,retroreflection:Re,iridescence:ut,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:He,sheenColorMap:dt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ht,specularIntensityMap:wt,transmission:kt,transmissionMap:L,thicknessMap:$,gradientMap:it,opaque:u.transparent===!1&&u.blending===or&&u.alphaToCoverage===!1,alphaMap:ot,alphaTest:mt,alphaHash:vt,combine:u.combine,mapUv:Dt&&p(u.map.channel),aoMapUv:Ke&&p(u.aoMap.channel),lightMapUv:Ie&&p(u.lightMap.channel),bumpMapUv:Dn&&p(u.bumpMap.channel),normalMapUv:Ae&&p(u.normalMap.channel),displacementMapUv:Xn&&p(u.displacementMap.channel),emissiveMapUv:je&&p(u.emissiveMap.channel),metalnessMapUv:bn&&p(u.metalnessMap.channel),roughnessMapUv:Nn&&p(u.roughnessMap.channel),anisotropyMapUv:Xt&&p(u.anisotropyMap.channel),clearcoatMapUv:C&&p(u.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(u.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(u.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(u.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(u.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(u.sheenRoughnessMap.channel),specularMapUv:Q&&p(u.specularMap.channel),specularColorMapUv:ht&&p(u.specularColorMap.channel),specularIntensityMapUv:wt&&p(u.specularIntensityMap.channel),transmissionMapUv:L&&p(u.transmissionMap.channel),thicknessMapUv:$&&p(u.thicknessMap.channel),alphaMapUv:ot&&p(u.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ae||Un),vertexNormals:!!B.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(Dt||ot),fog:!!N,useFog:u.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||B.attributes.normal===void 0&&Ae===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:xt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Dt&&u.map.isVideoTexture===!0&&se.getTransfer(u.map.colorSpace)===de,decodeVideoTextureEmissive:je&&u.emissiveMap.isVideoTexture===!0&&se.getTransfer(u.emissiveMap.colorSpace)===de,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===zn,flipSided:u.side===Qe,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Bt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&u.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function v(u){let M=[];if(u.shaderID?M.push(u.shaderID):(M.push(u.customVertexShaderID),M.push(u.customFragmentShaderID)),u.defines!==void 0)for(let y in u.defines)M.push(y),M.push(u.defines[y]);return u.isRawShaderMaterial===!1&&(g(M,u),_(M,u)),M.push(u.customProgramCacheKey),M.join()}function g(u,M){u.push(M.precision),u.push(M.outputColorSpace),u.push(M.envMapMode),u.push(M.envMapPMREM),u.push(M.envMapMaxLod),u.push(M.envMapSize),u.push(M.mapUv),u.push(M.alphaMapUv),u.push(M.lightMapUv),u.push(M.aoMapUv),u.push(M.bumpMapUv),u.push(M.normalMapUv),u.push(M.displacementMapUv),u.push(M.emissiveMapUv),u.push(M.metalnessMapUv),u.push(M.roughnessMapUv),u.push(M.anisotropyMapUv),u.push(M.clearcoatMapUv),u.push(M.clearcoatNormalMapUv),u.push(M.clearcoatRoughnessMapUv),u.push(M.diffuseRoughnessMapUv),u.push(M.iridescenceMapUv),u.push(M.iridescenceThicknessMapUv),u.push(M.sheenColorMapUv),u.push(M.sheenRoughnessMapUv),u.push(M.specularMapUv),u.push(M.specularColorMapUv),u.push(M.specularIntensityMapUv),u.push(M.transmissionMapUv),u.push(M.thicknessMapUv),u.push(M.combine),u.push(M.fogExp2),u.push(M.sizeAttenuation),u.push(M.morphTargetsCount),u.push(M.numSunLights),u.push(M.numDirLights),u.push(M.numPointLights),u.push(M.numSpotLights),u.push(M.numSpotLightMaps),u.push(M.numHemiLights),u.push(M.numRectAreaLights),u.push(M.numSunLightShadows),u.push(M.numDirLightShadows),u.push(M.numPointLightShadows),u.push(M.numSpotLightShadows),u.push(M.numSpotLightShadowsWithMaps),u.push(M.numLightProbeGrids),u.push(M.shadowMapType),u.push(M.toneMapping),u.push(M.numClippingPlanes),u.push(M.numClipIntersection),u.push(M.depthPacking)}function _(u,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function T(u){let M=d[u.type],y;if(M){let w=pi[M];y=gf.clone(w.uniforms)}else y=u.uniforms;return y}function I(u,M){let y=h.get(M);return y!==void 0?++y.usedTimes:(y=new jv(i,M,u,s),o.push(y),h.set(M,y)),y}function E(u){if(--u.usedTimes===0){let M=o.indexOf(u);o[M]=o[o.length-1],o.pop(),h.delete(u.cacheKey),u.destroy()}}function R(u){l.remove(u)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:T,acquireProgram:I,releaseProgram:E,releaseShaderCache:R,programs:o,dispose:A}}function ny(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Of(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,m,v,g,_){let T=i[t];return T===void 0?(T={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:_},i[t]=T):(T.id=d.id,T.object=d,T.geometry=p,T.material=m,T.materialVariant=a(d),T.groupOrder=v,T.renderOrder=d.renderOrder,T.z=g,T.group=_),t++,T}function c(d,p,m,v,g,_,T){T.reversedDepth===!0&&(g=-g);let I=l(d,p,m,v,g,_);m.transmission>0?n.push(I):m.transparent===!0?s.push(I):e.push(I)}function o(d,p,m,v,g,_){let T=l(d,p,m,v,g,_);m.transmission>0?n.unshift(T):m.transparent===!0?s.unshift(T):e.unshift(T)}function h(d,p){e.length>1&&e.sort(d||iy),n.length>1&&n.sort(p||Ff),s.length>1&&s.sort(p||Ff)}function f(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:f,sort:h}}function sy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Of,i.set(n,[a])):s>=r.length?(a=new Of,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ry(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new ne};break;case"SpotLight":e={position:new O,direction:new O,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function ay(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var oy=0;function ly(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cy(i){let t=new ry,e=ay(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Qt,a=new Qt;function l(o){let h=0,f=0,d=0,p=0,m=0,v=0,g=0,_=0,T=0,I=0,E=0,R=0,A=0,u=0,M=0,y=0;o.sort(ly);for(let P=0,D=o.length;P<D;P++){let N=o[P],B=N.color,F=N.intensity,G=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Qi?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*F,f+=B.g*F,d+=B.b*F;else if(N.isSunLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=H;let gt=q.getViewportCount();for(let xt=0;xt<gt;xt++)n.sunShadowMatrix[v+xt]=q.getMatrix(xt),n.sunShadowCascade[v+xt]=q._cascadeData[xt];v+=gt,m++}n.sun[p]=Z,p++}else if(N.isDirectionalLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=N.shadow.matrix,R++}n.directional[g]=Z,g++}else if(N.isSpotLight){let Z=t.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(B).multiplyScalar(F),Z.distance=G,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,n.spot[T]=Z;let q=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,q.updateMatrices(N),N.castShadow&&y++),n.spotLightMatrix[T]=q.matrix,N.castShadow){let tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.spotShadow[T]=tt,n.spotShadowMap[T]=H,u++}T++}else if(N.isRectAreaLight){let Z=t.get(N);Z.color.copy(B).multiplyScalar(F),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),n.rectArea[I]=Z,I++}else if(N.isPointLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let q=N.shadow,tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,n.pointShadow[_]=tt,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=N.shadow.matrix,A++}n.point[_]=Z,_++}else if(N.isHemisphereLight){let Z=t.get(N);Z.skyColor.copy(N.color).multiplyScalar(F),Z.groundColor.copy(N.groundColor).multiplyScalar(F),n.hemi[E]=Z,E++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let w=n.hash;(w.sunLength!==p||w.directionalLength!==g||w.pointLength!==_||w.spotLength!==T||w.rectAreaLength!==I||w.hemiLength!==E||w.numSunShadows!==m||w.numDirectionalShadows!==R||w.numPointShadows!==A||w.numSpotShadows!==u||w.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=g,n.spot.length=T,n.rectArea.length=I,n.point.length=_,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+M-y,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=y,w.sunLength=p,w.directionalLength=g,w.pointLength=_,w.spotLength=T,w.rectAreaLength=I,w.hemiLength=E,w.numSunShadows=m,w.numDirectionalShadows=R,w.numPointShadows=A,w.numSpotShadows=u,w.numSpotMaps=M,n.version=oy++)}function c(o,h){let f=0,d=0,p=0,m=0,v=0,g=0,_=h.matrixWorldInverse;for(let T=0,I=o.length;T<I;T++){let E=o[T];if(E.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(_),f++}else if(E.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),d++}else if(E.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),m++}else if(E.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(_),a.identity(),r.copy(E.matrixWorld),r.premultiply(_),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(_),p++}else if(E.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(_),g++}}}return{setup:l,setupView:c,state:n}}function kf(i){let t=new cy(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function o(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function hy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new kf(i),t.set(s,[l])):r>=a.length?(l=new kf(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fy=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],py=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Bf=new Qt,da=new O,Ph=new O;function my(i,t,e){let n=new Yi,s=new jt,r=new jt,a=new ae,l=new ir,c=new So,o={},h=e.maxTextureSize,f={[Ki]:Qe,[Qe]:Ki,[zn]:zn},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:uy,fragmentShader:dy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ne;m.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new te(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let _=this.type;this.render=function(A,u,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Ld&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let y=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(xs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=_!==this.type;N&&u.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(F=>F.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,F=A.length;B<F;B++){let G=A[B],H=G.shadow;if(H===void 0){Ut("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();s.multiply(Z),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ar){if(G.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Tn(s.x,s.y,{format:Qi,type:ni,minFilter:gn,magFilter:gn,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new Ii(s.x,s.y,En),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=ci,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ce,H.map.depthTexture.magFilter=Ce}else G.isPointLight?(H.map=new pa(s.x),H.map.depthTexture=new Zr(s.x,ei)):(H.map=new Tn(s.x,s.y),H.map.depthTexture=new Ii(s.x,s.y,ei)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=ci,this.type===na?(H.map.depthTexture.compareFunction=q?Mh:yh,H.map.depthTexture.minFilter=gn,H.map.depthTexture.magFilter=gn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ce,H.map.depthTexture.magFilter=Ce);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let tt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,M);let gt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let xt=0;xt<tt;xt++){let Gt=H.getCamera(xt);if(G.isPointLight){let J=H.camera,_t=H.matrix,St=G.distance||J.far;St!==J.far&&(J.far=St,J.updateProjectionMatrix()),da.setFromMatrixPosition(G.matrixWorld),J.position.copy(da),Ph.copy(J.position),Ph.add(fy[xt]),J.up.copy(py[xt]),J.lookAt(Ph),J.updateMatrixWorld(),_t.makeTranslation(-da.x,-da.y,-da.z),Bf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Bf,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(xt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(a)}n=H.getFrustum(xt),E(u,M,Gt,G,gt,this.type)}H.isPointLightShadow!==!0&&this.type===ar&&T(H,M),H.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(y,w,P)};function T(A,u){let M=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Tn(s.x,s.y,{format:Qi,type:ni}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(u,null,M,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(u,null,M,p,v,null)}function I(A,u,M,y){let w=null,P=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)w=P;else if(w=M.isPointLight===!0?c:l,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let D=w.uuid,N=u.uuid,B=o[D];B===void 0&&(B={},o[D]=B);let F=B[N];F===void 0&&(F=w.clone(),B[N]=F,u.addEventListener("dispose",R)),w=F}if(w.visible=u.visible,w.wireframe=u.wireframe,y===ar?w.side=u.shadowSide!==null?u.shadowSide:u.side:w.side=u.shadowSide!==null?u.shadowSide:f[u.side],w.alphaMap=u.alphaMap,w.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,w.map=u.map,w.clipShadows=u.clipShadows,w.clippingPlanes=u.clippingPlanes,w.clipIntersection=u.clipIntersection,w.displacementMap=u.displacementMap,w.displacementScale=u.displacementScale,w.displacementBias=u.displacementBias,w.wireframeLinewidth=u.wireframeLinewidth,w.linewidth=u.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=M}return w}function E(A,u,M,y,w,P){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===ar)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let B=t.update(A),F=A.material;if(Array.isArray(F)){let G=B.groups;for(let H=0,Z=G.length;H<Z;H++){let q=G[H],tt=F[q.materialIndex];if(tt&&tt.visible){let gt=I(A,tt,y,P);A.onBeforeShadow(i,A,u,M,B,gt,q),i.renderBufferDirect(M,null,B,gt,A,q),A.onAfterShadow(i,A,u,M,B,gt,q)}}}else if(F.visible){let G=I(A,F,y,P);A.onBeforeShadow(i,A,u,M,B,G,null),i.renderBufferDirect(M,null,B,G,A,null),A.onAfterShadow(i,A,u,M,B,G,null)}}let N=A.children;for(let B=0,F=N.length;B<F;B++)E(N[B],u,M,y,w,P)}function R(A){A.target.removeEventListener("dispose",R);for(let M in o){let y=o[M],w=A.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}function gy(i,t){function e(){let L=!1,$=new ae,it=null,ot=new ae(0,0,0,0);return{setMask:function(mt){it!==mt&&!L&&(i.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){L=mt},setClear:function(mt,vt,Bt,st,Yt){Yt===!0&&(mt*=st,vt*=st,Bt*=st),$.set(mt,vt,Bt,st),ot.equals($)===!1&&(i.clearColor(mt,vt,Bt,st),ot.copy($))},reset:function(){L=!1,it=null,ot.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,it=null,ot=null,mt=null;return{setReversed:function(vt){if($!==vt){let Bt=t.get("EXT_clip_control");vt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),$=vt;let st=mt;mt=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(vt){vt?rt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(vt){it!==vt&&!L&&(i.depthMask(vt),it=vt)},setFunc:function(vt){if($&&(vt=pf[vt]),ot!==vt){switch(vt){case oo:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case co:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case ho:i.depthFunc(i.EQUAL);break;case uo:i.depthFunc(i.GEQUAL);break;case fo:i.depthFunc(i.GREATER);break;case po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=vt}},setLocked:function(vt){L=vt},setClear:function(vt){mt!==vt&&(mt=vt,$&&(vt=1-vt),i.clearDepth(vt))},reset:function(){L=!1,it=null,ot=null,mt=null,$=!1}}}function s(){let L=!1,$=null,it=null,ot=null,mt=null,vt=null,Bt=null,st=null,Yt=null;return{setTest:function(It){L||(It?rt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(It){$!==It&&!L&&(i.stencilMask(It),$=It)},setFunc:function(It,yt,$t){(it!==It||ot!==yt||mt!==$t)&&(i.stencilFunc(It,yt,$t),it=It,ot=yt,mt=$t)},setOp:function(It,yt,$t){(vt!==It||Bt!==yt||st!==$t)&&(i.stencilOp(It,yt,$t),vt=It,Bt=yt,st=$t)},setLocked:function(It){L=It},setClear:function(It){Yt!==It&&(i.clearStencil(It),Yt=It)},reset:function(){L=!1,$=null,it=null,ot=null,mt=null,vt=null,Bt=null,st=null,Yt=null}}}let r=new e,a=new n,l=new s,c={},o=new WeakMap,h={},f={},d={},p=new WeakMap,m=[],v=null,g=!1,_=null,T=null,I=null,E=null,R=null,A=null,u=null,M=new ne(0,0,0),y=0,w=!1,P=null,D=null,N=null,B=null,F=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=Z>=2);let tt=null,gt={},xt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),J=new ae().fromArray(xt),_t=new ae().fromArray(Gt);function St(L,$,it,ot){let mt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(L,vt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<it;Bt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D($+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return vt}let lt={};lt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),rt(i.DEPTH_TEST),a.setFunc(Ys),Ae(!1),Xn(jc),rt(i.CULL_FACE),Ie(xs);function rt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Pt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function pe(L,$){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[L]===$?!1:(i.bindFramebuffer(L,$),d[L]=$,!0)}function Dt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function le(L,$){let it=m,ot=!1;if(L){it=p.get($),it===void 0&&(it=[],p.set($,it));let mt=L.textures;if(it.length!==mt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Bt=mt.length;vt<Bt;vt++)it[vt]=i.COLOR_ATTACHMENT0+vt;it.length=mt.length,ot=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ot=!0);ot&&i.drawBuffers(it)}function ge(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let Kt={[vs]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};Kt[Fd]=i.MIN,Kt[Od]=i.MAX;let Ke={[kd]:i.ZERO,[Bd]:i.ONE,[zd]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Gd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[ih]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[Yd]:i.CONSTANT_COLOR,[Zd]:i.ONE_MINUS_CONSTANT_COLOR,[$d]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(L,$,it,ot,mt,vt,Bt,st,Yt,It){if(L===xs){g===!0&&(Pt(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),L!==Dd){if(L!==_||It!==w){if((T!==vs||R!==vs)&&(i.blendEquation(i.FUNC_ADD),T=vs,R=vs),It)switch(L){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",L);break}else switch(L){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",L);break}I=null,E=null,A=null,u=null,M.set(0,0,0),y=0,_=L,w=It}return}mt=mt||$,vt=vt||it,Bt=Bt||ot,($!==T||mt!==R)&&(i.blendEquationSeparate(Kt[$],Kt[mt]),T=$,R=mt),(it!==I||ot!==E||vt!==A||Bt!==u)&&(i.blendFuncSeparate(Ke[it],Ke[ot],Ke[vt],Ke[Bt]),I=it,E=ot,A=vt,u=Bt),(st.equals(M)===!1||Yt!==y)&&(i.blendColor(st.r,st.g,st.b,Yt),M.copy(st),y=Yt),_=L,w=!1}function Dn(L,$){L.side===zn?Pt(i.CULL_FACE):rt(i.CULL_FACE);let it=L.side===Qe;$&&(it=!it),Ae(it),L.blending===or&&L.transparent===!1?Ie(xs):Ie(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ot=L.stencilWrite;l.setTest(ot),ot&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function Xn(L){L!==Id?(rt(i.CULL_FACE),L!==D&&(L===jc?i.cullFace(i.BACK):L===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),D=L}function je(L){L!==N&&(H&&i.lineWidth(L),N=L)}function bn(L,$,it){L?(rt(i.POLYGON_OFFSET_FILL),(B!==$||F!==it)&&(B=$,F=it,a.getReversed()&&($=-$,it=-it),i.polygonOffset($,it))):Pt(i.POLYGON_OFFSET_FILL)}function Nn(L){L?rt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function Un(L){L===void 0&&(L=i.TEXTURE0+G-1),tt!==L&&(i.activeTexture(L),tt=L)}function k(L,$,it){it===void 0&&(tt===null?it=i.TEXTURE0+G-1:it=tt);let ot=gt[it];ot===void 0&&(ot={type:void 0,texture:void 0},gt[it]=ot),(ot.type!==L||ot.texture!==$)&&(tt!==it&&(i.activeTexture(it),tt=it),i.bindTexture(L,$||lt[L]),ot.type=L,ot.texture=$)}function Fn(){let L=gt[tt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ee(){try{i.compressedTexImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Re(){try{i.compressedTexImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function ut(){try{i.texSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function He(){try{i.texSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function V(){try{i.texImage2D(...arguments)}catch(L){zt("WebGLState:",L)}}function nt(){try{i.texImage3D(...arguments)}catch(L){zt("WebGLState:",L)}}function et(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function ct(L,$){f[L]!==$&&(i.pixelStorei(L,$),f[L]=$)}function dt(L){J.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function j(L){_t.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),_t.copy(L))}function Q(L,$){let it=o.get($);it===void 0&&(it=new WeakMap,o.set($,it));let ot=it.get(L);ot===void 0&&(ot=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,ot,ot),it.set(L,ot))}function ht(L,$,it){let mt=o.get($).get(L);c[mt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,it),c[mt]=it)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,gt={},d={},c={},p=new WeakMap,m=[],v=null,g=!1,_=null,T=null,I=null,E=null,R=null,A=null,u=null,M=new ne(0,0,0),y=0,w=!1,P=null,D=null,N=null,B=null,F=null,J.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:rt,disable:Pt,bindFramebuffer:pe,getBoundFramebuffer:Dt,drawBuffers:le,useProgram:ge,setBlending:Ie,setMaterial:Dn,setFlipSided:Ae,setCullFace:Xn,setLineWidth:je,setPolygonOffset:bn,setScissorTest:Nn,activeTexture:Un,bindTexture:k,unbindTexture:Fn,compressedTexImage2D:Ee,compressedTexImage3D:Re,texImage2D:V,texImage3D:nt,pixelStorei:ct,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:ht,texStorage2D:C,texStorage3D:b,texSubImage2D:ut,texSubImage3D:He,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:dt,viewport:j,reset:wt}}function _y(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new jt,h=new WeakMap,f=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,b){return g?new OffscreenCanvas(C,b):Fr("canvas")}function T(C,b,V){let nt=1,et=Xt(C);if((et.width>V||et.height>V)&&(nt=V/Math.max(et.width,et.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(nt*et.width),dt=Math.floor(nt*et.height);d===void 0&&(d=_(ct,dt));let j=b?_(ct,dt):d;return j.width=ct,j.height=dt,j.getContext("2d").drawImage(C,0,0,ct,dt),Ut("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+dt+")."),j}else return"data"in C&&Ut("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function I(C){return C.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function E(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,b,V,nt,et,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;nt&&(dt=t.get("EXT_texture_norm16"),dt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),V===i.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),b===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),V===i.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),V===i.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Q=ct?Ur:se.getTransfer(et);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Q===de?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),V===i.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function u(C,b){let V;return C?b===null||b===ei||b===ys?V=i.DEPTH24_STENCIL8:b===En?V=i.DEPTH32F_STENCIL8:b===lr&&(V=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ei||b===ys?V=i.DEPTH_COMPONENT24:b===En?V=i.DEPTH_COMPONENT32F:b===lr&&(V=i.DEPTH_COMPONENT16),V}function M(C,b){return I(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ce&&C.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function y(C){let b=new WeakRef(C);n.get(C).__ref=b,m.add(b),v.register(C,b,b)}function w(C){let b=n.get(C).__ref;b!==void 0&&(m.delete(b),v.unregister(b))}function P(C){N(C.target)}function D(C){B(C.target)}function N(C){C.removeEventListener("dispose",P),w(C),G(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",D),w(C),Z(C)}function F(){for(let C of m){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):N(b))}m.clear(),f.clear()}function G(C){let b=n.get(C);if(b.__webglInit===void 0)return;let V=C.source,nt=p.get(V);if(nt){let et=nt[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&H(C),Object.keys(nt).length===0&&p.delete(V)}n.remove(C)}function H(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let V=C.source,nt=p.get(V);delete nt[b.__cacheKey],a.memory.textures--}function Z(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&N(V),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ct=0;ct<b.__webglFramebuffer[et].length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[et][ct]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=C.textures;for(let et=0,ct=nt.length;et<ct;et++){let dt=n.get(nt[et]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(nt[et])}n.remove(C)}let q=0;function tt(){q=0}function gt(){return q}function xt(C){q=C}function Gt(){let C=q;return C>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function J(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function _t(C,b){let V=n.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let nt=C.image;if(nt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(V,C,b);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function St(C,b){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ie(V,C,b);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function lt(C,b){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ie(V,C,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function rt(C,b){let V=n.get(C);if(C.version>0&&V.__version!==C.version){Dn(V,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let Pt={[Zs]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[gs]:i.MIRRORED_REPEAT},pe={[Ce]:i.NEAREST,[Fo]:i.NEAREST_MIPMAP_NEAREST,[dh]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[tf]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},Dt={[rf]:i.NEVER,[bh]:i.ALWAYS,[af]:i.LESS,[yh]:i.LEQUAL,[of]:i.EQUAL,[Mh]:i.GEQUAL,[lf]:i.GREATER,[cf]:i.NOTEQUAL};function le(C,b){let V=b.magFilter,nt=b.minFilter;if(b.type===En&&b.format!==ci&&b.format!==di&&t.has("OES_texture_float_linear")===!1&&((V!==Ce||nt!==Ce&&nt!==Fo)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ce,nt=nt!==Ce&&nt!==gn&&b.mipmaps.length>0?Fo:Ce),i.texParameteri(C,i.TEXTURE_WRAP_S,Pt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Pt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Pt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pe[V]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pe[nt]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ce||b.minFilter!==dh&&b.minFilter!==Li||b.type===En&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ge(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",P),y(b));let nt=b.source,et=p.get(nt);et===void 0&&(et={},p.set(nt,et));let ct=J(b);if(ct!==C.__cacheKey){et[ct]===void 0&&(et[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[ct].usedTimes++;let dt=et[C.__cacheKey];dt!==void 0&&(et[C.__cacheKey].usedTimes--,dt.usedTimes===0&&H(b)),C.__cacheKey=ct,C.__webglTexture=et[ct].texture}return V}function Kt(C,b,V){return Math.floor(Math.floor(C/V)/b)}function Ke(C,b,V,nt){let ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,nt,b.data);else{ct.sort((wt,L)=>wt.start-L.start);let dt=0;for(let wt=1;wt<ct.length;wt++){let L=ct[dt],$=ct[wt],it=L.start+L.count,ot=Kt($.start,b.width,4),mt=Kt(L.start,b.width,4);$.start<=it+1&&ot===mt&&Kt($.start+$.count-1,b.width,4)===ot?L.count=Math.max(L.count,$.start+$.count-L.start):(++dt,ct[dt]=$)}ct.length=dt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let wt=0,L=ct.length;wt<L;wt++){let $=ct[wt],it=Math.floor($.start/4),ot=Math.ceil($.count/4),mt=it%b.width,vt=Math.floor(it/b.width),Bt=ot,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,mt,vt,Bt,st,V,nt,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function Ie(C,b,V){let nt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=i.TEXTURE_3D);let et=ge(C,b),ct=b.source;e.bindTexture(nt,C.__webglTexture,i.TEXTURE0+V);let dt=n.get(ct);if(ct.version!==dt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=se.getPrimaries(se.workingColorSpace),Yt=b.colorSpace===Di?null:se.getPrimaries(b.colorSpace),It=b.colorSpace===Di||st===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=T(b.image,!1,s.maxTextureSize);Q=kt(b,Q);let ht=r.convert(b.format,b.colorSpace),wt=r.convert(b.type),L=A(b.internalFormat,ht,wt,b.normalized,b.colorSpace,b.isVideoTexture);le(nt,b);let $,it=b.mipmaps,ot=b.isVideoTexture!==!0,mt=dt.__version===void 0||et===!0,vt=ct.dataReady,Bt=M(b,Q);if(b.isDepthTexture)L=u(b.format===di,b.type),mt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,L,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,ht,wt,null));else if(b.isDataTexture)if(it.length>0){ot&&mt&&e.texStorage2D(i.TEXTURE_2D,Bt,L,it[0].width,it[0].height);for(let st=0,Yt=it.length;st<Yt;st++)$=it[st],ot?vt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,ht,wt,$.data):e.texImage2D(i.TEXTURE_2D,st,L,$.width,$.height,0,ht,wt,$.data);b.generateMipmaps=!1}else ot?(mt&&e.texStorage2D(i.TEXTURE_2D,Bt,L,Q.width,Q.height),vt&&Ke(b,Q,ht,wt)):e.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,ht,wt,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,it[0].width,it[0].height,Q.depth);for(let st=0,Yt=it.length;st<Yt;st++)if($=it[st],b.format!==Hn)if(ht!==null)if(ot){if(vt)if(b.layerUpdates.size>0){let It=Ch($.width,$.height,b.format,b.type);for(let yt of b.layerUpdates){let $t=$.data.subarray(yt*It/$.data.BYTES_PER_ELEMENT,(yt+1)*It/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,yt,$.width,$.height,1,ht,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,Q.depth,ht,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,L,$.width,$.height,Q.depth,0,$.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,Q.depth,ht,wt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,L,$.width,$.height,Q.depth,0,ht,wt,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&mt&&e.texStorage2D(i.TEXTURE_2D,Bt,L,it[0].width,it[0].height);for(let st=0,Yt=it.length;st<Yt;st++)$=it[st],b.format!==Hn?ht!==null?ot?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,ht,$.data):e.compressedTexImage2D(i.TEXTURE_2D,st,L,$.width,$.height,0,$.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?vt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,ht,wt,$.data):e.texImage2D(i.TEXTURE_2D,st,L,$.width,$.height,0,ht,wt,$.data)}else if(b.isDataArrayTexture)if(ot){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,Q.width,Q.height,Q.depth),vt)if(b.layerUpdates.size>0){let st=Ch(Q.width,Q.height,b.format,b.type);for(let Yt of b.layerUpdates){let It=Q.data.subarray(Yt*st/Q.data.BYTES_PER_ELEMENT,(Yt+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,Q.width,Q.height,1,ht,wt,It)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,wt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,ht,wt,Q.data);else if(b.isData3DTexture)ot?(mt&&e.texStorage3D(i.TEXTURE_3D,Bt,L,Q.width,Q.height,Q.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,wt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,ht,wt,Q.data);else if(b.isFramebufferTexture){if(mt)if(ot)e.texStorage2D(i.TEXTURE_2D,Bt,L,Q.width,Q.height);else{let st=Q.width,Yt=Q.height;for(let It=0;It<Bt;It++)e.texImage2D(i.TEXTURE_2D,It,L,st,Yt,0,ht,wt,null),st>>=1,Yt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==st){st.appendChild(Q),f.add(b),st.onpaint=$t=>{let Oe=$t.changedElements;for(let qn of f)Oe.includes(qn.image)&&(qn.needsUpdate=!0)},st.requestPaint();return}let Yt;try{Yt=st.getElementImageDefaultSize(Q)}catch($t){if($t.name!=="InvalidStateError")throw $t;st.requestPaint();return}let It=Math.ceil(Yt.width),yt=Math.ceil(Yt.height);if(It===0||yt===0)return;(mt||C.__width!==It||C.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=It,C.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:It,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ot&&mt){let st=Xt(it[0]);e.texStorage2D(i.TEXTURE_2D,Bt,L,st.width,st.height)}for(let st=0,Yt=it.length;st<Yt;st++)$=it[st],ot?vt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ht,wt,$):e.texImage2D(i.TEXTURE_2D,st,L,ht,wt,$);b.generateMipmaps=!1}else if(ot){if(mt){let st=Xt(Q);e.texStorage2D(i.TEXTURE_2D,Bt,L,st.width,st.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,wt,Q)}else e.texImage2D(i.TEXTURE_2D,0,L,ht,wt,Q);I(b)&&b.mipmapsAutoUpdate===!0&&E(nt),dt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Dn(C,b,V){if(b.image.length!==6)return;let nt=ge(C,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let ct=n.get(et);if(et.version!==ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+V);let dt=se.getPrimaries(se.workingColorSpace),j=b.colorSpace===Di?null:se.getPrimaries(b.colorSpace),Q=b.colorSpace===Di||dt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=b.isCompressedTexture||b.image[0].isCompressedTexture,wt=b.image[0]&&b.image[0].isDataTexture,L=[];for(let yt=0;yt<6;yt++)!ht&&!wt?L[yt]=T(b.image[yt],!0,s.maxCubemapSize):L[yt]=wt?b.image[yt].image:b.image[yt],L[yt]=kt(b,L[yt]);let $=L[0],it=r.convert(b.format,b.colorSpace),ot=r.convert(b.type),mt=A(b.internalFormat,it,ot,b.normalized,b.colorSpace),vt=b.isVideoTexture!==!0,Bt=ct.__version===void 0||nt===!0,st=et.dataReady,Yt=M(b,$);le(i.TEXTURE_CUBE_MAP,b);let It;if(b.isDepthTexture){if(mt=u(b.format===di,b.type),Bt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,$.width,$.height,0,it,ot,null)}else if(ht){vt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,mt,$.width,$.height);for(let yt=0;yt<6;yt++){It=L[yt].mipmaps;for(let $t=0;$t<It.length;$t++){let Oe=It[$t];b.format!==Hn?it!==null?vt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,0,0,Oe.width,Oe.height,it,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,mt,Oe.width,Oe.height,0,Oe.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,0,0,Oe.width,Oe.height,it,ot,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,mt,Oe.width,Oe.height,0,it,ot,Oe.data)}}}else{if(It=b.mipmaps,vt&&Bt){It.length>0&&Yt++;let yt=Xt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,mt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(wt){vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,L[yt].width,L[yt].height,it,ot,L[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,L[yt].width,L[yt].height,0,it,ot,L[yt].data);for(let $t=0;$t<It.length;$t++){let qn=It[$t].image[yt].image;vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,0,0,qn.width,qn.height,it,ot,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,mt,qn.width,qn.height,0,it,ot,qn.data)}}else{vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,it,ot,L[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,it,ot,L[yt]);for(let $t=0;$t<It.length;$t++){let Oe=It[$t];vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,0,0,it,ot,Oe.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,mt,it,ot,Oe.image[yt])}}}I(b)&&b.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ct.__version=et.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ae(C,b,V,nt,et,ct){let dt=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=A(V.internalFormat,dt,j,V.normalized,V.colorSpace),ht=n.get(b),wt=n.get(V);if(wt.__renderTarget=b,!ht.__hasExternalTextures){let L=Math.max(1,b.width>>ct),$=Math.max(1,b.height>>ct);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,Q,L,$,b.depth,0,dt,j,null):e.texImage2D(et,ct,Q,L,$,0,dt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ut(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,et,wt.__webglTexture,0,Re(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,et,wt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let nt=b.depthTexture,et=nt&&nt.isDepthTexture?nt.type:null,ct=u(b.stencilBuffer,et),dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(b),ct,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(b),ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ct,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,C)}else{let nt=b.textures;for(let et=0;et<nt.length;et++){let ct=nt[et],dt=r.convert(ct.format,ct.colorSpace),j=r.convert(ct.type),Q=A(ct.internalFormat,dt,j,ct.normalized,ct.colorSpace);ut(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(b),Q,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(C,b,V){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(b.depthTexture);et.__renderTarget=b;let ct=nt?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||ct.width!==b.width||ct.height!==b.height)&&(ct.width=b.width,ct.height=b.height,b.depthTexture.needsUpdate=!0),nt?rt(b.depthTexture,0):_t(b.depthTexture,0);let dt=et.__webglTexture,j=Re(b),Q=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ht=b.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ci)ut(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Q,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Q,dt,0);else if(b.depthTexture.format===di)ut(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Q,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Q,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(C){let b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",et)};nt.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=nt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let nt=0;nt<6;nt++)je(b.__webglFramebuffer[nt],C,nt);else C.texture.mipmaps.length>0?je(b.__webglFramebuffer[0],C,0):je(b.__webglFramebuffer,C,0);else if(V){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=i.createRenderbuffer(),Xn(b.__webglDepthbuffer[nt],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Xn(b.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nn(C,b,V){let nt=n.get(C);b!==void 0&&Ae(nt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&bn(C)}function Un(C){let b=C.texture,V=n.get(C),nt=n.get(b);C.addEventListener("dispose",D),y(C);let et=C.textures,ct=C.isWebGLCubeRenderTarget===!0,dt=et.length>1;if(dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=b.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(dt)for(let j=0,Q=et.length;j<Q;j++){let ht=n.get(et[j]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ut(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let ht=r.convert(Q.format,Q.colorSpace),wt=r.convert(Q.type),L=A(Q.internalFormat,ht,wt,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),$=Re(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Xn(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),le(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Ae(V.__webglFramebuffer[j][Q],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Ae(V.__webglFramebuffer[j],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);I(b)?E(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let j=0,Q=et.length;j<Q;j++){let ht=et[j],wt=n.get(ht),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,wt.__webglTexture),le(L,ht),Ae(V.__webglFramebuffer,C,ht,i.COLOR_ATTACHMENT0+j,L,0),I(ht)&&E(L)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),le(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Ae(V.__webglFramebuffer[Q],C,b,i.COLOR_ATTACHMENT0,j,Q);else Ae(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,j,0);I(b)?E(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&bn(C)}function k(C){let b=C.textures;for(let V=0,nt=b.length;V<nt;V++){let et=b[V];if(I(et)&&et.mipmapsAutoUpdate===!0){let ct=R(C),dt=n.get(et).__webglTexture;e.bindTexture(ct,dt),E(ct),e.unbindTexture()}}}let Fn=[];function Ee(C){if(C.samples>0){if(ut(C)===!1){let b=C.textures,V=C.width,nt=C.height,et=i.COLOR_BUFFER_BIT,ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(C),j=b.length>1;if(j)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let wt=n.get(b[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,V,nt,0,0,V,nt,et,i.NEAREST),c===!0&&(Fn.length=0,Fn.push(i.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Fn.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let wt=n.get(b[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Re(C){return Math.min(s.maxSamples,C.samples)}function ut(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function He(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function kt(C,b){let V=C.colorSpace,nt=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Nr&&V!==Di&&(se.getTransfer(V)===de?(nt!==Hn||et!==vn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",V)),b}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(o.width=C.naturalWidth||C.width,o.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(o.width=C.displayWidth,o.height=C.displayHeight):(o.width=C.width,o.height=C.height),o}this.allocateTextureUnit=Gt,this.resetTextureUnits=tt,this.getTextureUnits=gt,this.setTextureUnits=xt,this.setTexture2D=_t,this.setTexture2DArray=St,this.setTexture3D=lt,this.setTextureCube=rt,this.rebindTextures=Nn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ut,this.dispose=F}function xy(i,t){function e(n,s=Di){let r,a=se.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===ph)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===xh)return i.RGB;if(n===Hn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===zo)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===aa||n===oa||n===la||n===ca)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===ha||n===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===Zo)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jo)return r.COMPRESSED_R11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===_l||n===ua||n===xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:vy,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,f=null,d=null,p=null,m=null,v=typeof XRWebGLBinding<"u",g=new Bh,_={},T=e.getContextAttributes(),I=null,E=null,R=[],A=[],u=new jt,M=null,y=null,w=new pn;w.viewport=new ae;let P=new pn;P.viewport=new ae;let D=[w,P],N=new Uo,B=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let _t=R[J];return _t===void 0&&(_t=new js,R[J]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(J){let _t=R[J];return _t===void 0&&(_t=new js,R[J]=_t),_t.getGripSpace()},this.getHand=function(J){let _t=R[J];return _t===void 0&&(_t=new js,R[J]=_t),_t.getHandSpace()};function G(J){let _t=A.indexOf(J.inputSource);if(_t===-1)return;let St=R[_t];St!==void 0&&(St.update(J.inputSource,J.frame,o||a),St.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<R.length;J++){let _t=A[J];_t!==null&&(A[J]=null,R[J].disconnect(_t))}B=null,F=null,g.reset();for(let J in _)delete _[J];if(t.setRenderTarget(I),p=null,d=null,f=null,s=null,E=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(u.width,u.height,!1),y!==null){let J=y.camera;J.fov=y.fov,J.zoom=y.zoom,J.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(J){o=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),T.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(u),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,lt=null,rt=null;T.depth&&(rt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=T.stencil?di:ci,lt=T.stencil?ys:ei);let Pt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new Tn(d.textureWidth,d.textureHeight,{format:Hn,type:vn,depthTexture:new Ii(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Tn(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(J){for(let _t=0;_t<J.removed.length;_t++){let St=J.removed[_t],lt=A.indexOf(St);lt>=0&&(A[lt]=null,R[lt].disconnect(St))}for(let _t=0;_t<J.added.length;_t++){let St=J.added[_t],lt=A.indexOf(St);if(lt===-1){for(let Pt=0;Pt<R.length;Pt++)if(Pt>=A.length){A.push(St),lt=Pt;break}else if(A[Pt]===null){A[Pt]=St,lt=Pt;break}if(lt===-1)break}let rt=R[lt];rt&&rt.connect(St)}}function q(J,_t){_t===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(_t.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let _t=J.near,St=J.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(St=g.depthFar)),N.near=P.near=w.near=_t,N.far=P.far=w.far=St,(B!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,F=N.far),N.layers.mask=J.layers.mask|6,w.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let lt=J.parent,rt=N.cameras;q(N,lt);for(let Pt=0;Pt<rt.length;Pt++)q(rt[Pt],lt);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),y===null&&J.isPerspectiveCamera&&(y={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,N,lt)};function tt(J,_t,St){St===null?J.matrix.copy(_t.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(_t.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(_t.projectionMatrix),J.projectionMatrixInverse.copy(_t.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=go*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(J){return _[J]};let gt=null;function xt(J,_t){if(h=_t.getViewerPose(o||a),m=_t,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let lt=!1;St.length!==N.cameras.length&&(N.cameras.length=0,lt=!0);for(let Dt=0;Dt<St.length;Dt++){let le=St[Dt],ge=null;if(p!==null)ge=p.getViewport(le);else{let Ke=f.getViewSubImage(d,le);ge=Ke.viewport,Dt===0&&(t.setRenderTargetTextures(E,Ke.colorTexture,Ke.depthStencilTexture),t.setRenderTarget(E))}let Kt=D[Dt];Kt===void 0&&(Kt=new pn,Kt.layers.enable(Dt),Kt.viewport=new ae,D[Dt]=Kt),Kt.matrix.fromArray(le.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(le.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ge.x,ge.y,ge.width,ge.height),Dt===0&&(N.matrix.copy(Kt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),lt===!0&&N.cameras.push(Kt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Dt=f.getDepthInformation(St[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,s.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Dt=0;Dt<St.length;Dt++){let le=St[Dt].camera;if(le){let ge=_[le];ge||(ge=new $r,_[le]=ge);let Kt=f.getCameraImage(le);ge.sourceTexture=Kt}}}}for(let St=0;St<R.length;St++){let lt=A[St],rt=R[St];lt!==null&&rt!==void 0&&rt.update(lt,_t,o||a)}gt&&gt(J,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),m=null}let Gt=new zf;Gt.setAnimationLoop(xt),this.setAnimationLoop=function(J){gt=J},this.dispose=function(){}}},My=new Qt,Jf=new Vt;Jf.set(-1,0,0,0,1,0,0,0,1);function by(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Ah(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,T,I,E){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),f(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),d(g,_),_.isMeshPhysicalMaterial&&p(g,_,E)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),v(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&l(g,_)):_.isPointsMaterial?c(g,_,T,I):_.isSpriteMaterial?o(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Qe&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Qe&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let T=t.get(_),I=T.envMap,E=T.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jf),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function l(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,T,I){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*T,g.scale.value=I*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function o(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function f(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function p(g,_,T){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Qe&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function v(g,_){let T=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sy(i,t,e,n){let s={},r={};function a(T,I){let E=I.program;n.uniformBlockBinding(T,E,s[T.id])}function l(T,I){let E=s[T.id];E===void 0&&(m(T),E=c(T),s[T.id]=E,T.addEventListener("dispose",g));let R=I.program;n.updateUBOMapping(T,R);let A=t.render.frame;r[T.id]!==A&&(o(T),r[T.id]=A)}function c(T){let I=i.createBuffer(),E=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function o(T){let I=s[T.id],E=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let A=0,u=E.length;A<u;A++){let M=E[A];if(Array.isArray(M))for(let y=0,w=M.length;y<w;y++)h(M[y],A,y,R);else h(M,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,I,E,R){if(d(T,I,E,R)===!0){let A=T.__offset,u=T.value;if(Array.isArray(u)){let M=0;for(let y=0;y<u.length;y++){let w=u[y],P=v(w,!0);f(w,T.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(u,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,T.__data)}}function f(T,I,E){typeof T=="number"||typeof T=="boolean"?I[E]=T:T.isMatrix3?(I[E]=T.elements[0],I[E+1]=T.elements[1],I[E+2]=T.elements[2],I[E+3]=0,I[E+4]=T.elements[3],I[E+5]=T.elements[4],I[E+6]=T.elements[5],I[E+7]=0,I[E+8]=T.elements[6],I[E+9]=T.elements[7],I[E+10]=T.elements[8],I[E+11]=0):ArrayBuffer.isView(T)?I.set(T.subarray(0,I.length-E),E):T.toArray(I,E)}function d(T,I,E,R){let A=T.value,u=I+"_"+E;if(Array.isArray(A)){R[u]===void 0&&(R[u]=[]);let M=R[u],y=!1;for(let w=0;w<A.length;w++)p(A[w],M,w)===!0&&(y=!0);return y}return p(A,R,u)}function p(T,I,E){if(I[E]===void 0)return typeof T=="number"||typeof T=="boolean"?I[E]=T:ArrayBuffer.isView(T)?I[E]=T.slice():I[E]=T.clone(),!0;{let R=I[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return I[E]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(R.equals(T)===!1)return R.copy(T),!0}}return!1}function m(T){let I=T.uniforms,E=0,R=16;for(let u=0,M=I.length;u<M;u++){let y=Array.isArray(I[u])?I[u]:[I[u]];for(let w=0,P=y.length;w<P;w++){let D=y[w],N=Array.isArray(D.value)?D.value:[D.value],B=Array.isArray(I[u])||Array.isArray(D.value),F=E;for(let H=0,Z=N.length;H<Z;H++){let q=N[H],tt=v(q,B),gt=E%R,xt=gt%tt.boundary,Gt=gt+xt;E+=xt,Gt!==0&&R-Gt<tt.storage&&(E+=R-Gt),H===0&&(F=E),E+=tt.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((E-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}let A=E%R;return A>0&&(E+=R-A),T.__size=E,T.__cache={},this}function v(T,I){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=16,E.storage=48):T.isMatrix4?(E.boundary=16,E.storage=64):T.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(E.boundary=16,E.storage=T.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",T),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(T){let I=T.target;I.removeEventListener("dispose",g),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function _(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:l,dispose:_}}var wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function Ty(){return fi===null&&(fi=new Wr(wy,16,16,Qi,ni),fi.name="DFG_LUT",fi.minFilter=gn,fi.magFilter=gn,fi.wrapS=oi,fi.wrapT=oi,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Al=class{constructor(t={}){let{canvas:e=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=vn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=p,g=new Set([Go,Ho,zo]),_=new Set([vn,ei,lr,ys,ko,Bo]),T=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,u=[],M=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,D=null,N=null,B=null,F=null;this._outputColorSpace=De;let G=0,H=0,Z=null,q=-1,tt=null,gt=new ae,xt=new ae,Gt=null,J=new ne(0),_t=0,St=e.width,lt=e.height,rt=1,Pt=null,pe=null,Dt=new ae(0,0,St,lt),le=new ae(0,0,St,lt),ge=!1,Kt=new Yi,Ke=new yo,Ie=!1,Dn=!1,Ae=new Qt,Xn=new O,je=new ae,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nn=!1;function Un(){return Z===null?rt:1}let k=n;function Fn(S,U){return e.getContext(S,U)}let Ee,Re,ut,He,kt,Xt,C,b,V,nt,et,ct,dt,j,Q,ht,wt,L,$,it,ot,mt,vt;try{let S={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",yt,!1),k===null){let U="webgl2";if(k=Fn(U,S),k===null)throw Fn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(S){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),zt("WebGLRenderer: "+S.message),S}function Bt(){Ee=new Fx(k),Ee.init(),ot=new xy(k,Ee),Re=new Tx(k,Ee,t,ot),ut=new gy(k,Ee),Re.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),N=k.createFramebuffer(),B=k.createFramebuffer(),F=k.createFramebuffer(),He=new Bx(k),kt=new ny,Xt=new _y(k,Ee,ut,kt,Re,ot,He),C=new Ux(w),b=new k0(k),mt=new Sx(k,b),V=new Ox(k,b,He,mt),nt=new Hx(k,V,b,mt,He),L=new zx(k,Re,Xt),Q=new Ax(kt),et=new ey(w,C,Ee,Re,mt,Q),ct=new by(w,kt),dt=new sy,j=new hy(Ee),wt=new bx(w,C,ut,nt,m,c),ht=new my(w,nt,Re),vt=new Sy(k,He,Re,ut),$=new wx(k,Ee,He),it=new kx(k,Ee,He),He.programs=et.programs,w.capabilities=Re,w.extensions=Ee,w.properties=kt,w.renderLists=dt,w.shadowMap=ht,w.state=ut,w.info=He}v!==vn&&(y=new Vx(v,e.width,e.height,l,s,r));let st=new zh(w,k);this.xr=st,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=Ee.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ee.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(S){S===void 0||S===rt||(rt=S,this.setSize(St,lt,!1))},this.getSize=function(S){return S.set(St,lt)},this.setSize=function(S,U,Y=!0){if(st.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}St=S,lt=U,e.width=Math.floor(S*rt),e.height=Math.floor(U*rt),Y===!0&&(e.style.width=S+"px",e.style.height=U+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(St*rt,lt*rt).floor()},this.setDrawingBufferSize=function(S,U,Y){St=S,lt=U,rt=Y,e.width=Math.floor(S*Y),e.height=Math.floor(U*Y),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(v===vn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(gt)},this.getViewport=function(S){return S.copy(Dt)},this.setViewport=function(S,U,Y,W){S.isVector4?Dt.set(S.x,S.y,S.z,S.w):Dt.set(S,U,Y,W),ut.viewport(gt.copy(Dt).multiplyScalar(Un()).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,U,Y,W){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,U,Y,W),ut.scissor(xt.copy(le).multiplyScalar(Un()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(S){ut.setScissorTest(ge=S)},this.setOpaqueSort=function(S){Pt=S},this.setTransparentSort=function(S){pe=S},this.getClearColor=function(S){return S.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,Y=!0){let W=0;if(S){let X=!1;if(Z!==null){let ft=Z.texture.format;X=g.has(ft)}if(X){let ft=Z.texture.type,Tt=_.has(ft),pt=wt.getClearColor(),bt=wt.getClearAlpha(),Lt=pt.r,Ht=pt.g,ie=pt.b;Tt?(T[0]=Lt,T[1]=Ht,T[2]=ie,T[3]=bt,k.clearBufferuiv(k.COLOR,0,T)):(I[0]=Lt,I[1]=Ht,I[2]=ie,I[3]=bt,k.clearBufferiv(k.COLOR,0,I))}else W|=k.COLOR_BUFFER_BIT}U&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),y!==null&&y.dispose(),wt.dispose(),dt.dispose(),j.dispose(),Xt.dispose(),kt.dispose(),C.dispose(),nt.dispose(),V.dispose(),mt.dispose(),vt.dispose(),et.dispose(),st.dispose(),st.removeEventListener("sessionstart",Hu),st.removeEventListener("sessionend",Gu),ls.stop()};function Yt(S){S.preventDefault(),wh("WebGLRenderer: Context Lost."),P=!0}function It(){wh("WebGLRenderer: Context Restored."),P=!1;let S=He.autoReset,U=ht.enabled,Y=ht.autoUpdate,W=ht.needsUpdate,X=ht.type;Bt(),He.autoReset=S,ht.enabled=U,ht.autoUpdate=Y,ht.needsUpdate=W,ht.type=X}function yt(S){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $t(S){let U=S.target;U.removeEventListener("dispose",$t),Oe(U)}function Oe(S){qn(S),kt.remove(S)}function qn(S){let U=kt.get(S).programs;U!==void 0&&(U.forEach(function(Y){et.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&et.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,Y,W,X,ft){U===null&&(U=bn);let Tt=X.isMesh&&X.matrixWorld.determinantAffine()<0,pt=Zm(S,U,Y,W,X);ut.setMaterial(W,Tt);let bt=Y.index,Lt=1;if(W.wireframe===!0){if(bt=V.getWireframeAttribute(Y),bt===void 0)return;Lt=2}let Ht=Y.drawRange,ie=Y.attributes.position,Ct=Ht.start*Lt,ee=(Ht.start+Ht.count)*Lt;ft!==null&&(Ct=Math.max(Ct,ft.start*Lt),ee=Math.min(ee,(ft.start+ft.count)*Lt)),bt!==null?(Ct=Math.max(Ct,0),ee=Math.min(ee,bt.count)):ie!=null&&(Ct=Math.max(Ct,0),ee=Math.min(ee,ie.count));let Pe=ee-Ct;if(Pe<0||Pe===1/0)return;mt.setup(X,W,pt,Y,bt);let ve,_e=$;if(bt!==null&&(ve=b.get(bt),_e=it,_e.setIndex(ve)),X.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*Un()),_e.setMode(k.LINES)):_e.setMode(k.TRIANGLES);else if(X.isLine){let sn=W.linewidth;sn===void 0&&(sn=1),ut.setLineWidth(sn*Un()),X.isLineSegments?_e.setMode(k.LINES):X.isLineLoop?_e.setMode(k.LINE_LOOP):_e.setMode(k.LINE_STRIP)}else X.isPoints?_e.setMode(k.POINTS):X.isSprite&&_e.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let sn=X._multiDrawStarts,At=X._multiDrawCounts,fn=X._multiDrawCount,ue=bt?b.get(bt).bytesPerElement:1,cs=kt.get(W).currentProgram.getUniforms();for(let rn=0;rn<fn;rn++)cs.setValue(k,"_gl_DrawID",rn),_e.render(sn[rn]/ue,At[rn])}else if(X.isInstancedMesh)_e.renderInstances(Ct,Pe,X.count);else if(Y.isInstancedBufferGeometry){let sn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,At=Math.min(Y.instanceCount,sn);_e.renderInstances(Ct,Pe,At)}else _e.render(Ct,Pe)};function zu(S,U,Y,W){D!==null&&S.isNodeMaterial&&D.setObject(W,S),Ie===!0&&Q.setState(S,Y,!1),S.transparent===!0&&S.side===zn&&S.forceSinglePass===!1?(S.side=Qe,S.needsUpdate=!0,Ar(S,U,W),S.side=Ki,S.needsUpdate=!0,Ar(S,U,W),S.side=zn):Ar(S,U,W)}this.compile=function(S,U,Y=null){Y===null&&(Y=S),D!==null&&D.renderStart(S,U,Y),A=j.get(Y),A.init(U),M.push(A),Y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),S!==Y&&S.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),Dn=this.localClippingEnabled,Ie=Q.init(this.clippingPlanes,Dn),Ie===!0&&Q.setGlobalState(this.clippingPlanes,U),D!==null&&ht.render(A.state.shadowsArray,Y,U);let W=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ft=X.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let pt=ft[Tt];zu(pt,Y,U,X),W.add(pt)}else zu(ft,Y,U,X),W.add(ft)}),A=M.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(S,U,Y=null){let W=this.compile(S,U,Y);return new Promise(X=>{function ft(){if(W.forEach(function(Tt){let bt=kt.get(Tt).currentProgram;(bt===void 0||bt.isReady())&&W.delete(Tt)}),W.size===0){X(S);return}setTimeout(ft,10)}Ee.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let mc=null;function qm(S){mc&&mc(S)}function Hu(){ls.stop()}function Gu(){ls.start()}let ls=new zf;ls.setAnimationLoop(qm),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(S){mc=S,st.setAnimationLoop(S),S===null?ls.stop():ls.start()},st.addEventListener("sessionstart",Hu),st.addEventListener("sessionend",Gu),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(S,U);let Y=st.enabled===!0&&st.isPresenting===!0,W=y!==null&&(Z===null||Y)&&y.begin(w,Z);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,U,Z),A=j.get(S,M.length),A.init(U),A.state.textureUnits=Xt.getTextureUnits(),M.push(A),Ae.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ke.setFromArrayCamera(U):Kt.setFromProjectionMatrix(Ae,kn,U.reversedDepth),Dn=this.localClippingEnabled,Ie=Q.init(this.clippingPlanes,Dn),R=dt.get(S,u.length),R.init(),u.push(R),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Tt=w.xr.getDepthSensingMesh();Tt!==null&&gc(Tt,U,-1/0,w.sortObjects)}gc(S,U,0,w.sortObjects),R.finish(),D!==null&&D.updateLights(A.state.lightsArray),w.sortObjects===!0&&R.sort(Pt,pe),Nn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Nn&&wt.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&Q.beginShadows();let X=A.state.shadowsArray;if(ht.render(X,S,U),Ie===!0&&Q.endShadows(),(W&&y.hasRenderPass())===!1){let Tt=R.opaque,pt=R.transmissive;if(A.setupLights(),U.isArrayCamera){let bt=U.cameras;if(pt.length>0)for(let Lt=0,Ht=bt.length;Lt<Ht;Lt++){let ie=bt[Lt];Wu(Tt,pt,S,ie)}Nn&&wt.render(S);for(let Lt=0,Ht=bt.length;Lt<Ht;Lt++){let ie=bt[Lt];Vu(R,S,ie,ie.viewport)}}else pt.length>0&&Wu(Tt,pt,S,U),Nn&&wt.render(S),Vu(R,S,U)}Z!==null&&H===0&&(Xt.updateMultisampleRenderTarget(Z),Xt.updateRenderTargetMipmap(Z)),W&&y.end(w),S.isScene===!0&&S.onAfterRender(w,S,U),mt.resetDefaultState(),q=-1,tt=null,M.pop(),M.length>0?(A=M[M.length-1],Xt.setTextureUnits(A.state.textureUnits),Ie===!0&&Q.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,u.pop(),u.length>0?R=u[u.length-1]:R=null,D!==null&&D.renderEnd()};function gc(S,U,Y,W){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let Tt=U.isArrayCamera?Ke:Kt;if(!S.frustumCulled||S.intersectsFrustum(Tt)){W&&je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ae);let pt=nt.update(S),bt=S.material;bt.visible&&R.push(S,pt,bt,Y,je.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Tt=U.isArrayCamera?Ke:Kt;if(!S.frustumCulled||S.intersectsFrustum(Tt)){let pt=nt.update(S),bt=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),je.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),je.copy(pt.boundingSphere.center)),je.applyMatrix4(S.matrixWorld).applyMatrix4(Ae)),Array.isArray(bt)){let Lt=pt.groups;for(let Ht=0,ie=Lt.length;Ht<ie;Ht++){let Ct=Lt[Ht],ee=bt[Ct.materialIndex];ee&&ee.visible&&R.push(S,pt,ee,Y,je.z,Ct,U)}}else bt.visible&&R.push(S,pt,bt,Y,je.z,null,U)}}}let ft=S.children;for(let Tt=0,pt=ft.length;Tt<pt;Tt++)gc(ft[Tt],U,Y,W)}function Vu(S,U,Y,W){let{opaque:X,transmissive:ft,transparent:Tt}=S;A.setupLightsView(Y),Ie===!0&&Q.setGlobalState(w.clippingPlanes,Y),W&&ut.viewport(gt.copy(W)),X.length>0&&Ca(X,U,Y),ft.length>0&&Ca(ft,U,Y),Tt.length>0&&Ca(Tt,U,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Wu(S,U,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){let Ct=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new Tn(1,1,{generateMipmaps:!0,type:Ct?ni:vn,minFilter:Li,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let ft=A.state.transmissionRenderTarget[W.id],Tt=W.viewport||gt;ft.setSize(Tt.z*w.transmissionResolutionScale,Tt.w*w.transmissionResolutionScale);let pt=w.getRenderTarget(),bt=w.getActiveCubeFace(),Lt=w.getActiveMipmapLevel();w.setRenderTarget(ft),w.getClearColor(J),_t=w.getClearAlpha(),_t<1&&w.setClearColor(16777215,.5),w.clear(),Nn&&wt.render(Y);let Ht=w.toneMapping;w.toneMapping=ui;let ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),Ie===!0&&Q.setGlobalState(w.clippingPlanes,W),Ca(S,Y,W),Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ee=0,Pe=U.length;ee<Pe;ee++){let ve=U[ee],{object:_e,geometry:sn,material:At,group:fn}=ve;if(At.side===zn&&_e.layers.test(W.layers)){let ue=At.side;At.side=Qe,At.needsUpdate=!0,Xu(_e,Y,W,sn,At,fn),At.side=ue,At.needsUpdate=!0,Ct=!0}}Ct===!0&&(Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft))}w.setRenderTarget(pt,bt,Lt),w.setClearColor(J,_t),ie!==void 0&&(W.viewport=ie),w.toneMapping=Ht}function Ca(S,U,Y){let W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,ft=S.length;X<ft;X++){let Tt=S[X],{object:pt,geometry:bt,group:Lt}=Tt,Ht=Tt.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),pt.layers.test(Y.layers)&&Xu(pt,U,Y,bt,Ht,Lt)}}function Xu(S,U,Y,W,X,ft){D!==null&&X.isNodeMaterial&&D.setObject(S,X),S.onBeforeRender(w,U,Y,W,X,ft),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(w,U,Y,W,S,ft),X.transparent===!0&&X.side===zn&&X.forceSinglePass===!1?(X.side=Qe,X.needsUpdate=!0,w.renderBufferDirect(Y,U,W,X,S,ft),X.side=Ki,X.needsUpdate=!0,w.renderBufferDirect(Y,U,W,X,S,ft),X.side=zn):w.renderBufferDirect(Y,U,W,X,S,ft),S.onAfterRender(w,U,Y,W,X,ft)}function qu(S){let U=0;for(let Y of S)Y.texture!==null&&U++;return U}function Ar(S,U,Y){U.isScene!==!0&&(U=bn);let W=kt.get(S),X=A.state.lights,ft=A.state.shadowsArray,Tt=X.state.version,pt=et.getParameters(S,X.state,ft,U,Y,A.state.lightProbeGridArray),bt=et.getProgramCacheKey(pt),Lt=W.programs;W.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let Ht=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;W.envMap=C.get(S.envMap||W.environment,Ht),W.envMapRotation=W.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Lt===void 0&&(S.addEventListener("dispose",$t),Lt=new Map,W.programs=Lt,W.programVariants=new Map);let ie=Lt.get(bt);if(ie!==void 0){if(W.currentProgram===ie&&W.lightsStateVersion===Tt)return Zu(S,pt),ie}else pt.uniforms=et.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,Y,pt),S.onBeforeCompile(pt,w),ie=et.acquireProgram(pt,bt),Lt.set(bt,ie),W.uniforms=pt.uniforms;let Ct=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=Q.uniform),Zu(S,pt),W.needsLights=Jm(S),W.lightsStateVersion=Tt,W.needsLights&&(Ct.ambientLightColor.value=X.state.ambient,Ct.sunLights.value=X.state.sun,Ct.sunLightShadows.value=X.state.sunShadow,Ct.directionalLights.value=X.state.directional,Ct.directionalLightShadows.value=X.state.directionalShadow,Ct.spotLights.value=X.state.spot,Ct.spotLightShadows.value=X.state.spotShadow,Ct.rectAreaLights.value=X.state.rectArea,Ct.ltc_1.value=X.state.rectAreaLTC1,Ct.ltc_2.value=X.state.rectAreaLTC2,Ct.pointLights.value=X.state.point,Ct.pointLightShadows.value=X.state.pointShadow,Ct.hemisphereLights.value=X.state.hemi,Ct.sunShadowMatrix.value=X.state.sunShadowMatrix,Ct.sunShadowCascade.value=X.state.sunShadowCascade,Ct.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ct.spotLightMatrix.value=X.state.spotLightMatrix,Ct.spotLightMap.value=X.state.spotLightMap,Ct.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=qu(A.state.lightProbeGridArray),W.currentProgram=ie,W.uniformsList=null,ie}function Ym(S,U,Y,W,X){let ft=kt.get(S),Tt=ft.currentProgram.id+","+W+","+X,pt=ft.programVariants.get(Tt);return pt===void 0?(pt=Ar(S,U,Y),ft.programVariants.set(Tt,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=W,ft.toneMapping=X),pt}function Yu(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=hr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Zu(S,U){let Y=kt.get(S);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Zm(S,U,Y,W,X){U.isScene!==!0&&(U=bn),Xt.resetTextureUnits();let ft=U.fog,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,pt=Z===null?w.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:se.workingColorSpace,bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Lt=C.get(W.envMap||Tt,bt),Ht=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ie=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ct=!!Y.morphAttributes.position,ee=!!Y.morphAttributes.normal,Pe=!!Y.morphAttributes.color,ve=ui;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ve=w.toneMapping);let _e=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,sn=_e!==void 0?_e.length:0,At=kt.get(W),fn=A.state.lights;if(Ie===!0&&(Dn===!0||S!==tt)){let be=S===tt&&W.id===q;Q.setState(W,S,be)}let ue=!1,cs=!1;W.version===At.__version?At.needsLights&&At.lightsStateVersion!==fn.state.version||X.isBatchedMesh&&At.batching===!1||!X.isBatchedMesh&&At.batching===!0||X.isBatchedMesh&&At.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&At.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&At.instancing===!1||!X.isInstancedMesh&&At.instancing===!0||X.isSkinnedMesh&&At.skinning===!1||!X.isSkinnedMesh&&At.skinning===!0||X.isInstancedMesh&&At.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&At.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&At.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&At.instancingMorph===!1&&X.morphTexture!==null||At.envMap!==Lt||W.fog===!0&&At.fog!==ft||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==Ht||At.vertexTangents!==ie||At.morphTargets!==Ct||At.morphNormals!==ee||At.morphColors!==Pe||At.morphTargetsCount!==sn||At.numLightProbeGrids!==qu(A.state.lightProbeGridArray)?ue=!0:(At.outputColorSpace!==pt||At.toneMapping!==ve)&&(cs=!0):(ue=!0,At.__version=W.version);let rn=At.currentProgram;(ue===!0||cs===!0)&&(rn=cs===!0?Ym(W,U,X,pt,ve):Ar(W,U,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,rn,At));let Ia=!1,Gi=!1,hs=!1,ce=rn.getUniforms(),Ze=At.uniforms;if(ut.useProgram(rn.program)&&(Ia=!0,Gi=!0,hs=!0),W.id!==q&&(q=W.id,Gi=!0),Ia||tt!==S){ut.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ce.setValue(k,"projectionMatrix",S.projectionMatrix),ce.setValue(k,"viewMatrix",S.matrixWorldInverse);let Ge=ce.map.cameraPosition;Ge!==void 0&&Ge.setValue(k,Xn.setFromMatrixPosition(S.matrixWorld)),Re.logarithmicDepthBuffer&&ce.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ce.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,Gi=!0,hs=!0)}if(At.needsLights&&(fn.state.sunShadowMap.length>0&&ce.setValue(k,"sunShadowMap",fn.state.sunShadowMap,Xt),fn.state.directionalShadowMap.length>0&&ce.setValue(k,"directionalShadowMap",fn.state.directionalShadowMap,Xt),fn.state.spotShadowMap.length>0&&ce.setValue(k,"spotShadowMap",fn.state.spotShadowMap,Xt),fn.state.pointShadowMap.length>0&&ce.setValue(k,"pointShadowMap",fn.state.pointShadowMap,Xt)),X.isSkinnedMesh){ce.setOptional(k,X,"bindMatrix"),ce.setOptional(k,X,"bindMatrixInverse");let be=X.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),ce.setValue(k,"boneTexture",be.boneTexture,Xt))}X.isBatchedMesh&&(ce.setOptional(k,X,"batchingTexture"),ce.setValue(k,"batchingTexture",X._matricesTexture,Xt),ce.setOptional(k,X,"batchingIdTexture"),ce.setValue(k,"batchingIdTexture",X._indirectTexture,Xt),ce.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&ce.setValue(k,"batchingColorTexture",X._colorsTexture,Xt));let Yn=Y.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&L.update(X,Y,rn),(Gi||At.receiveShadow!==X.receiveShadow)&&(At.receiveShadow=X.receiveShadow,ce.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(Ze.envMapIntensity.value=U.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Ty()),Gi){if(ce.setValue(k,"toneMappingExposure",w.toneMappingExposure),At.needsLights&&$m(Ze,hs),ft&&W.fog===!0&&ct.refreshFogUniforms(Ze,ft),ct.refreshMaterialUniforms(Ze,W,rt,lt,A.state.transmissionRenderTarget[S.id]),At.needsLights&&At.numLightProbeGrids>0){let be=E,Ge=0;for(let si of A.state.lightProbeGridArray)si.texture!==null&&(be.textures[Ge]=si.texture,be.min[Ge]=si.boundingBox.min,be.max[Ge]=si.boundingBox.max,be.resolution[Ge]=si.resolution,be.intensity[Ge]=si.intensity,Ge++);for(let si in be)be[si].length=Ge;Ze.probesSH.value=be.textures,Ze.probesMin.value=be.min,Ze.probesMax.value=be.max,Ze.probesResolution.value=be.resolution,Ze.probesIntensity.value=be.intensity}hr.upload(k,Yu(At),Ze,Xt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(hr.upload(k,Yu(At),Ze,Xt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ce.setValue(k,"center",X.center),ce.setValue(k,"modelViewMatrix",X.modelViewMatrix),ce.setValue(k,"normalMatrix",X.normalMatrix),ce.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let be=W.uniformsGroups;for(let Ge=0,si=be.length;Ge<si;Ge++){let Ju=be[Ge];vt.update(Ju,rn),vt.bind(Ju,rn)}}return rn}function $m(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Jm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(S,U,Y){let W=kt.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),kt.get(S.texture).__webglTexture=U,kt.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let Y=kt.get(S);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,Y=0){Z=S,G=U,H=Y;let W=null,X=!1,ft=!1;if(S){let pt=kt.get(S);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(k.FRAMEBUFFER,pt.__webglFramebuffer),gt.copy(S.viewport),xt.copy(S.scissor),Gt=S.scissorTest,ut.viewport(gt),ut.scissor(xt),ut.setScissorTest(Gt),q=-1;return}else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(S);else if(pt.__hasExternalTextures)Xt.rebindTextures(S,kt.get(S.texture).__webglTexture,kt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ht=S.depthTexture;if(pt.__boundDepthTexture!==Ht){if(Ht!==null&&kt.has(Ht)&&(S.width!==Ht.image.width||S.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(S)}}let bt=S.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ft=!0);let Lt=kt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?W=Lt[U][Y]:W=Lt[U],X=!0):S.samples>0&&Xt.useMultisampledRTT(S)===!1?W=kt.get(S).__webglMultisampledFramebuffer:Array.isArray(Lt)?W=Lt[Y]:W=Lt,gt.copy(S.viewport),xt.copy(S.scissor),Gt=S.scissorTest}else gt.copy(Dt).multiplyScalar(rt).round(),xt.copy(le).multiplyScalar(rt).round(),Gt=ge;if(Y!==0&&(W=N),ut.bindFramebuffer(k.FRAMEBUFFER,W)&&ut.drawBuffers(S,W),ut.viewport(gt),ut.scissor(xt),ut.setScissorTest(Gt),X){let pt=kt.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,Y)}else if(ft){let pt=U;for(let bt=0;bt<S.textures.length;bt++){let Lt=kt.get(S.textures[bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+bt,Lt.__webglTexture,Y,pt)}}else if(S!==null&&Y!==0){let pt=kt.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pt.__webglTexture,Y)}q=-1};function $u(S){let U=kt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=Re.textureFormatReadable(S.format),U.__typeReadable=Re.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,Y,W,X,ft,Tt,pt=0){if(!(S&&S.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Lt=ut.getBoundFramebuffer(k.READ_FRAMEBUFFER);ut.bindFramebuffer(k.READ_FRAMEBUFFER,bt);try{let Ht=S.textures[pt],ie=Ht.format,Ct=Ht.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pt);let ee=$u(Ht);if(ee.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-W&&Y>=0&&Y<=S.height-X&&k.readPixels(U,Y,W,X,ot.convert(ie),ot.convert(Ct),ft)}finally{ut.bindFramebuffer(k.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(S,U,Y,W,X,ft,Tt,pt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(U>=0&&U<=S.width-W&&Y>=0&&Y<=S.height-X){let Lt=ut.getBoundFramebuffer(k.READ_FRAMEBUFFER);ut.bindFramebuffer(k.READ_FRAMEBUFFER,bt);let Ht=S.textures[pt],ie=Ht.format,Ct=Ht.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pt);let ee=$u(Ht);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Pe),k.bufferData(k.PIXEL_PACK_BUFFER,ft.byteLength,k.STREAM_READ),k.readPixels(U,Y,W,X,ot.convert(ie),ot.convert(Ct),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(k.READ_FRAMEBUFFER,Lt);let ve=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ff(k,ve,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Pe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ft),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Pe),k.deleteSync(ve),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(S.image.width*W),ft=Math.floor(S.image.height*W),Tt=U!==null?U.x:0,pt=U!==null?U.y:0;Xt.setTexture2D(S,0),ut.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Tt,pt,X,ft),ut.unbindTexture()},this.copyTextureToTexture=function(S,U,Y=null,W=null,X=0,ft=0){let Tt,pt,bt,Lt,Ht,ie,Ct,ee,Pe,ve=S.isCompressedTexture?S.mipmaps[ft]:S.image;if(Y!==null)Tt=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,bt=Y.isBox3?Y.max.z-Y.min.z:1,Lt=Y.min.x,Ht=Y.min.y,ie=Y.isBox3?Y.min.z:0;else{let ce=Math.pow(2,-X);Tt=Math.floor(S.width*ce),pt=Math.floor(S.height*ce),S.isDataArrayTexture?bt=ve.depth:S.isData3DTexture?bt=Math.floor(ve.depth*ce):bt=1,Lt=0,Ht=0,ie=0}W!==null?(Ct=W.x,ee=W.y,Pe=W.z):(Ct=0,ee=0,Pe=0);let _e=ot.convert(U.format),sn=ot.convert(U.type),At;U.isData3DTexture?(Xt.setTexture3D(U,0),At=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xt.setTexture2DArray(U,0),At=k.TEXTURE_2D_ARRAY):(Xt.setTexture2D(U,0),At=k.TEXTURE_2D),ut.activeTexture(k.TEXTURE0),ut.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),ut.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ut.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let fn=ut.getParameter(k.UNPACK_ROW_LENGTH),ue=ut.getParameter(k.UNPACK_IMAGE_HEIGHT),cs=ut.getParameter(k.UNPACK_SKIP_PIXELS),rn=ut.getParameter(k.UNPACK_SKIP_ROWS),Ia=ut.getParameter(k.UNPACK_SKIP_IMAGES);ut.pixelStorei(k.UNPACK_ROW_LENGTH,ve.width),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ve.height),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,Lt),ut.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,ie);let Gi=S.isDataArrayTexture||S.isData3DTexture,hs=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let ce=kt.get(S),Ze=kt.get(U),Yn=kt.get(ce.__renderTarget),be=kt.get(Ze.__renderTarget);ut.bindFramebuffer(k.READ_FRAMEBUFFER,Yn.__webglFramebuffer),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ge=0;Ge<bt;Ge++)Gi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.get(S).__webglTexture,X,ie+Ge),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.get(U).__webglTexture,ft,Pe+Ge)),k.blitFramebuffer(Lt,Ht,Lt+Tt,Ht+pt,Ct,ee,Ct+Tt,ee+pt,k.DEPTH_BUFFER_BIT,k.NEAREST);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||kt.has(S)){let ce=kt.get(S),Ze=kt.get(U);ut.bindFramebuffer(k.READ_FRAMEBUFFER,B),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let Yn=0;Yn<bt;Yn++)Gi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ce.__webglTexture,X,ie+Yn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ce.__webglTexture,X),hs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.__webglTexture,ft,Pe+Yn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ze.__webglTexture,ft),X!==0?k.blitFramebuffer(Lt,Ht,Lt+Tt,Ht+pt,Ct,ee,Ct+Tt,ee+pt,k.COLOR_BUFFER_BIT,k.NEAREST):hs?k.copyTexSubImage3D(At,ft,Ct,ee,Pe+Yn,Lt,Ht,Tt,pt):k.copyTexSubImage2D(At,ft,Ct,ee,Lt,Ht,Tt,pt);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else hs?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(At,ft,Ct,ee,Pe,Tt,pt,bt,_e,sn,ve.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(At,ft,Ct,ee,Pe,ve.width,ve.height,bt,_e,ve.data):k.texSubImage3D(At,ft,Ct,ee,Pe,Tt,pt,bt,_e,sn,ve):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ft,Ct,ee,Tt,pt,_e,sn,ve.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ft,Ct,ee,ve.width,ve.height,_e,ve.data):k.texSubImage2D(k.TEXTURE_2D,ft,Ct,ee,Tt,pt,_e,sn,ve);ut.pixelStorei(k.UNPACK_ROW_LENGTH,fn),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ue),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,cs),ut.pixelStorei(k.UNPACK_SKIP_ROWS,rn),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,Ia),ft===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(At),ut.unbindTexture()},this.initRenderTarget=function(S){kt.get(S).__webglFramebuffer===void 0&&Xt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Xt.setTextureCube(S,0):S.isData3DTexture?Xt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Xt.setTexture2DArray(S,0):Xt.setTexture2D(S,0),ut.unbindTexture()},this.resetState=function(){G=0,H=0,Z=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Et=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),qt=(i,t,e)=>i+(t-i)*e,Xe=(i,t,e)=>(e=Et((e-i)/(t-i)),e*e*(3-2*e)),xe=(i,t,e,n)=>qt(i,t,1-Math.exp(-e*n)),K=(i=1,t)=>t===void 0?Math.random()*i:i+Math.random()*(t-i),Rn=i=>i[Math.random()*i.length|0];var Hh=(i,t)=>{let e=i.length/t;for(let n=0;n<t;n++)for(let s=1;s<e;s++)i[n*e+s]+=i[n*e+s-1];return i},fr=(i,t,e,n,s)=>{let r=new n(t*e);for(let a=0;a<e;a++)for(let l=0;l<t;l++)r[l*e+a]=i[a*t+l]*s;return r};async function Qf(i){let e=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=(a,l,c)=>new a(e.slice(4+n+l,4+n+l+c*a.BYTES_PER_ELEMENT));for(let a of Object.values(s))for(let l in a.parts){let c=a.parts[l],o=c.n,h=new Ne;h.setAttribute("position",new he(fr(Hh(r(Int16Array,c.p,o*3),3),o,3,Float32Array,a.q),3)),h.setAttribute("normal",new he(fr(r(Int8Array,c.N,o*3),o,3,Int8Array,1),3,!0)),h.setAttribute("uv",new he(fr(Hh(r(Uint16Array,c.u,o*2),2),o,2,Uint16Array,1),2,!0)),h.setAttribute("skinIndex",new he(fr(r(Uint8Array,c.j,o*4),o,4,Uint8Array,1),4)),h.setAttribute("skinWeight",new he(fr(r(Uint8Array,c.w,o*4),o,4,Uint8Array,1),4,!0)),h.setIndex(new he(Hh(r(Uint16Array,c.i,c.t),1),1)),c.m&&(h.morphTargetsRelative=!0,c.names=Object.keys(c.m),h.morphAttributes.position=c.names.map(f=>new he(fr(r(Int16Array,c.m[f],o*3),o,3,Float32Array,a.q),3))),c.geo=h}return s}var Gh=new O,Kf=new O,Cl=new O,bs=new O,jf=new we,pr=new O,Il=class{constructor(t,e,n=.1){this.def=t,this.g=new xn,this.g.scale.setScalar(n),this.b={},this.rest={};let s=t.bones.map((l,c)=>{let o=new tr;if(this.b[l]=o,this.rest[l]=new O(...t.pos[c]),o.position.copy(this.rest[l]),t.par[c]>=0){let h=t.bones[t.par[c]];o.position.sub(this.rest[h]),this.b[h].add(o)}else this.g.add(o);return o}),r=t.bones.map(l=>new Qt().makeTranslation(this.rest[l].clone().negate())),a=new Xr(s,r);for(let l in t.parts){if(!e[l])continue;let c=l==="hair"||l==="brow",o=new _s({map:e[l],roughness:{eye:.16,hair:.62,skin:.6}[l]??.92,side:c||l==="cloth"?zn:0,alphaTest:c?.5:0}),h=new Vr(t.parts[l].geo,o);h.frustumCulled=!1,h.castShadow=l!=="brow"&&l!=="eye",h.receiveShadow=!0,h.bind(a,new Qt),this.g.add(h),this[l]=h}this.names=t.parts.skin.names||[]}morph(t,e){let n=this.names.indexOf(t);n>=0&&(this.skin.morphTargetInfluences[n]=e)}rot(t,e,n=0,s=0){this.b[t].rotation.set(e,n,s,"YXZ")}arm(t,e,n,s=0,r=0,a=0){let l=this.b["upperarm01."+t],c=this.b["lowerarm01."+t],o=this.b["wrist."+t],h=this.rest;this.g.updateWorldMatrix(!0,!0);let f=this.g.scale.x,d=c.position.length()*f,p=o.position.length()*f;l.getWorldPosition(pr),bs.copy(e).sub(pr);let m=Math.min(bs.length(),(d+p)*.995);bs.normalize();let v=(d*d+m*m-p*p)/(2*d*m),g=Math.sqrt(Math.max(0,1-v*v));Cl.copy(n).sub(pr),Cl.addScaledVector(bs,-Cl.dot(bs)).normalize(),Gh.copy(pr).addScaledVector(bs,d*v).addScaledVector(Cl,d*g),Kf.copy(pr).addScaledVector(bs,m);let _=(T,I,E,R)=>{T.parent.getWorldQuaternion(jf).invert();let A=R.clone().sub(E).normalize().applyQuaternion(jf);T.quaternion.setFromUnitVectors(I.position.clone().normalize(),A),T.updateWorldMatrix(!1,!0)};_(l,c,pr,Gh),_(c,o,Gh,Kf),o.rotation.set(s,r,a)}};var Vh=(i,t,e,n,s)=>{let r=Math.sin(i*e+n*t+s+1.1*Math.sin(t*2+s*2.3)+.7*Math.sin(t*3-i*17+s));return Math.pow(.5+.5*r,2.2)};function tp(i=.36,t=96,e=64){let n=[],s=[],r=[];for(let o=0;o<=t;o++)for(let h=0;h<=e;h++){let f=o/t,d=(f-.5)*i,p=h/e*Math.PI*2,m=(1-f)*i,v=m<.024,g=Math.exp(-Math.pow(Math.max(0,m-.024)/.07,1.3)),_=.0345+.0145*Math.pow(1-f,.8);if(v)_=.0322+6e-4*Math.sin(p*44)+(m<.003?-(.003-m)*.5:0);else{let I=Math.min(1,(m-.024)/.012),E=(.0036+.0062*g)*I;_+=I*.0035*g+E*(.75*Vh(d,p,118,1,0)+.6*Vh(d,p,74,-2,2.1)+.3*Vh(d,p,205,3,4.4)-.55)}let T=-.0055*g*Math.max(0,-Math.sin(p))*(v?0:1);if(n.push(Math.cos(p)*_,d,Math.sin(p)*_*1.04+T*0+(Math.sin(p)<0?T:0)),s.push(h/e,f),o<t&&h<e){let I=o*(e+1)+h;r.push(I,I+e+1,I+1,I+1,I+e+1,I+e+2)}}let a=n.length/3;for(let o=0;o<=e;o++){let h=o/e*Math.PI*2;if(n.push(Math.cos(h)*.0225,i/2-.012,Math.sin(h)*.0225),s.push(o/e,.985),o<e){let f=t*(e+1)+o;r.push(f,a+o,f+1,f+1,a+o,a+o+1)}}let l=new Ne;l.setAttribute("position",new he(new Float32Array(n),3)),l.setAttribute("uv",new he(new Float32Array(s),2)),l.setIndex(r),l.computeVertexNormals();let c=l.attributes.normal;for(let o=0;o<=t;o++){let h=o*(e+1),f=h+e;for(let d of["X","Y","Z"]){let p=(c["get"+d](h)+c["get"+d](f))/2;c["set"+d](h,p),c["set"+d](f,p)}}return l}function ep(i){let t=i.attributes.uv,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),a=r>.5;e[n*2]=a?(s-.645)/.115*.6:(s-.565)/.205,e[n*2+1]=a?.74+(r-.76)/.12*.25:(r-.005)/.19*.72}i.setAttribute("uv",new he(e,2))}var Wh=[[-.42,1.6],[0,1.9],[0,1.25]],np=[[-.7,.9],[-.1,1],[-.25,1.3]],Ni=(i,t,e)=>Math.min(e,Math.max(t,i)),Ay=new O(0,1,0),Xh=new we,uw=new we,mr=new O,Pl=new O,Ll=class{constructor(t){this.f=t,this.j={},this.fresh=!0;let e=t.rest,n=t.def.tip.map(s=>new O(...s));for(let s=1;s<=5;s++){let r=[s===1?null:e["wrist.L"],...[1,2,3].map(o=>e[`finger${s}-${o}.L`]),n[s-1]],a=[0,1,2,3].map(o=>r[o]&&r[o+1].clone().sub(r[o]).normalize()),l=new O().crossVectors(a[1],a[2]).add(mr.crossVectors(a[2],a[3])).normalize(),c=(o,h)=>Math.atan2(mr.crossVectors(o,h).dot(l),o.dot(h));this.j[s]={ax:l,rest:[a[0]?c(a[0],a[1]):0,c(a[1],a[2]),c(a[2],a[3])],x:[0,0,0,0],v:[0,0,0,0],to:[0,0,0,0],tip:n[s-1].clone().sub(r[3])}}this.dq=t.def.bones.map(()=>[new ae(0,0,0,1),new ae(0,0,0,0)]).flat(),this.w=t.def.bones.map(()=>({q:new we,p:new O})),this.names=t.def.bones,this.par=t.def.par,this.patch(t.skin.material),t.skin.customDepthMaterial=this.patch(new ir)}finger(t,e,n,s=0,r=n*.66){let a=this.j[t].to,l=t===1?np:Wh;a[0]=Ni(e,...l[0]),a[1]=Ni(n,...l[1]),a[2]=Ni(r,...l[2]),a[3]=t===1?Ni(s,-1.2,1.2):Ni(s,-.42,.42)*Ni(1.25-Math.max(0,e)*.7,.15,1)}move(t){let e=[900,620,460,700],n=[.8,.72,.66,.8],s=Math.max(1,Math.ceil(t*240)),r=t/s;for(let a in this.j){let l=this.j[a],c=a==="1"?np:Wh;for(let o=0;o<4;o++){if(this.fresh)l.x[o]=l.to[o],l.v[o]=0;else for(let h=0;h<s;h++)l.v[o]+=(e[o]*(l.to[o]-l.x[o])-2*n[o]*Math.sqrt(e[o])*l.v[o])*r,l.x[o]+=l.v[o]*r;if(o<3){let h=Ni(l.x[o],c[o][0]-.05,c[o][1]+.05);h!==l.x[o]&&(l.x[o]=h,l.v[o]=0)}}this.set(+a)}this.fresh=!1}set(t){let e=this.j[t],n=this.f.b,s=r=>n[`finger${t}-${r}.L`].quaternion;s(1).setFromAxisAngle(Ay,e.x[3]).multiply(Xh.setFromAxisAngle(e.ax,e.x[0]-e.rest[0])),s(2).setFromAxisAngle(e.ax,e.x[1]-e.rest[1]),s(3).setFromAxisAngle(e.ax,e.x[2]-e.rest[2])}tip(t,e){return this.f.b[`finger${t}-3.L`].localToWorld(e.copy(this.j[t].tip))}plant(t){if(!(t<.01))for(let e=0;e<3;e++){let n=[2,3].map(r=>this.tip(r,Pl).y),s=(n[0]+n[1])/2;[2,3].forEach((r,a)=>{let l=this.f.b[`finger${r}-1.L`],c=this.j[r];this.tip(r,Pl).sub(l.getWorldPosition(mr));let o=Pl.length();l.getWorldQuaternion(Xh),mr.copy(c.ax).applyQuaternion(Xh).cross(Pl);let h=mr.y;Math.abs(h)<o*.12||(c.x[0]=Ni(c.x[0]+Ni((s-n[a])/h,-.3,.3)*t,...Wh[0]),this.set(r),l.updateMatrixWorld(!0))})}}skin(){this.names.forEach((t,e)=>{let n=this.f.b[t],s=this.w[e],r=this.w[this.par[e]],a=this.f.rest[t];r?(s.q.copy(r.q).multiply(n.quaternion),s.p.copy(n.position).applyQuaternion(r.q).add(r.p)):(s.q.copy(n.quaternion),s.p.copy(n.position));let l=s.q,c=mr.copy(a).applyQuaternion(l).multiplyScalar(-1).add(s.p);this.dq[e*2].copy(l),this.dq[e*2+1].set(.5*(c.x*l.w+c.y*l.z-c.z*l.y),.5*(-c.x*l.z+c.y*l.w+c.z*l.x),.5*(c.x*l.y-c.y*l.x+c.z*l.w),-.5*(c.x*l.x+c.y*l.y+c.z*l.z))})}patch(t){let e=this.dq.length;return t.onBeforeCompile=n=>{n.uniforms.dq={value:this.dq},n.vertexShader=n.vertexShader.replace("#include <skinning_pars_vertex>",`#include <skinning_pars_vertex>
uniform vec4 dq[${e}];vec3 turn(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}`).replace("#include <skinbase_vertex>","vec4 dr=vec4(0.),dd=vec4(0.),d0=dq[int(skinIndex.x)*2];for(int i=0;i<4;i++){int k=int(skinIndex[i])*2;float w=skinWeight[i]*(dot(d0,dq[k])<0.?-1.:1.);dr+=w*dq[k];dd+=w*dq[k+1];}float dl=length(dr);dr/=dl;dd/=dl;").replace("#include <skinnormal_vertex>","objectNormal=turn(dr,objectNormal);").replace("#include <skinning_vertex>","transformed=turn(dr,transformed)+2.*(dr.w*dd.xyz-dd.w*dr.xyz+cross(dr.xyz,dd.xyz));")},t.customProgramCacheKey=()=>"dq"+e,t}};var Ey='Impact,Haettenschweiler,"Arial Narrow Bold","Arial Black",sans-serif',ga=[["road trip","#1c1a1b","#ecdfc2","#7d8a86","#2b7a7d","#d29a35"],["sunset","#2a1a2b","#f0d9b8","#8a6f78","#c4552b","#7a3a5c"],["highway","#161616","#eee9dc","#7f7f7b","#d8a51d","#2f6b4a"],["old jeans","#161c2a","#e6e2d6","#74808f","#35608c","#b8492f"],["skate tape","#12100f","#d8ccb4","#857a6b","#93271c","#9c6430"]],Be,Gn,ip,Cn,ws,Ry,Zh;function ap(i){[,Be,Gn,ip,Cn,ws]=ga[i],Ry=[Be,Be,Gn,Cn,ip,ws],Zh={brush:[[Cn,Be],[ws,Be],[Be,Cn]],splat:[[Be,Be],[Cn,Be],[ws,Be]],spray:[[Be,Be],[Gn,Be]],scratch:[[Gn,Be]],zap:[[Gn,Be]]}}ap(0);var Ss=Math.PI*2,sp=12,Ui=(i,t)=>{let e=document.createElement("canvas");return e.width=Math.ceil(i),e.height=Math.ceil(t),e},Vn=i=>()=>(i=Math.imul(i^i>>>15,2246822519)+2654435769|0,((i^i>>>13)>>>0)/4294967296),qh,Jh=()=>{if(qh)return qh;let i=512,t=Ui(i,i),e=t.getContext("2d"),n=e.createImageData(i,i),s=Vn(41),r=[6,17,46,128].map(l=>({n:l,v:Float32Array.from({length:l*l},s)})),a=(l,c,o)=>{let h=c/i*l.n,f=o/i*l.n,d=h|0,p=f|0,m=h-d,v=f-p,g=(_,T)=>l.v[T%l.n*l.n+_%l.n];return(g(d,p)*(1-m)+g(d+1,p)*m)*(1-v)+(g(d,p+1)*(1-m)+g(d+1,p+1)*m)*v};for(let l=0;l<i;l++)for(let c=0;c<i;c++){let o=a(r[0],c,l)*.5+a(r[1],c,l)*.5,h=o*.5+a(r[2],c,l)*.22+a(r[3],c,l)*.28;n.data[(l*i+c)*4+3]=Et((h-.585)*14)*255+(s()<.035?150*o:0)}e.putImageData(n,0,0),e.strokeStyle="#000";for(let l=0;l<46;l++){let c=s()*i,o=s()*i,h=-.5+(s()-.5)*.7,f=20+s()*130;e.globalAlpha=.4+s()*.6,e.lineWidth=.5+s()*1.5,e.beginPath(),e.moveTo(c,o),e.lineTo(c+Math.cos(h)*f,o+Math.sin(h)*f),e.stroke()}return qh=t},ma=(i,t,e,n,s=1,r=1)=>{i.save(),i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="destination-out",i.globalAlpha=r;let a=512*s,l=n()*a,c=n()*a;for(let o=-l;o<t;o+=a)for(let h=-c;h<e;h+=a)i.drawImage(Jh(),o,h,a,a);i.restore()},Yh=(i,t,e,n,s,r,a=5)=>{i.beginPath();let l=(c,o,h,f)=>{let d=Math.max(3,Math.hypot(h-c,f-o)/9|0);for(let p=0;p<d;p++)i.lineTo(c+(h-c)*p/d+(r()-.5)*a,o+(f-o)*p/d+(r()-.5)*a)};l(t,e,n,e+(r()-.5)*9),l(n,e,n,s),l(n,s,t,s+(r()-.5)*9),l(t,s,t,e),i.closePath()},rp=(i,t,e,n,s,r,a,l=.06)=>{let c=Math.max(8,r/1.6|0),o=n-t,h=s-e,f=Math.hypot(o,h),d=-h/f,p=o/f;i.lineCap="butt";for(let m=0;m<c;m++){let v=(m/(c-1)-.5)*r,g=1-Math.abs(v/r*2)**3,_=a()*.06,T=.72+a()*.28*(.5+g);for(;_<T;){let I=_+(.12+a()*.5)*(.4+g),E=Math.min(T,I),R=A=>[t+o*A+d*(v+l*f*Math.sin(A*Math.PI)),e+h*A+p*(v+l*f*Math.sin(A*Math.PI))];i.globalAlpha=.55+a()*.45,i.lineWidth=r/c*(1+a()*1.3),i.beginPath(),i.moveTo(...R(_)),i.quadraticCurveTo(...R((_+E)/2),...R(E)),i.stroke(),_=I+a()*a()*.3}}i.globalAlpha=1};function Cy(i,t,e,n,s){let r=Vn(e),a=Vn(e*7+n*131+5),l=46,c=Ui(8,8).getContext("2d");if(t==="scrawl"){c.font="150px Fog,cursive";let R=i.toLowerCase(),A=c.measureText(R).width,u=Ui(A+l*2,190),M=u.getContext("2d");M.font=c.font,M.textBaseline="middle",M.lineJoin=M.lineCap="round";for(let[y,w]of[[Be,17],[s,5]]){M.strokeStyle=M.fillStyle=y,M.lineWidth=w;for(let P=0;P<2;P++){let D=l+(a()-.5)*5,N=88+(a()-.5)*5;M.strokeText(R,D,N),M.fillText(R,D,N)}M.lineWidth=w*.8,M.beginPath(),M.moveTo(l,152),M.quadraticCurveTo(u.width*.5,138+a()*8,u.width-l,146),M.quadraticCurveTo(u.width*.6,152,u.width*.3,166+a()*5),M.stroke()}return ma(M,u.width,u.height,a,.7,.5),u}let o=104,h=1.22;c.font=`${o}px ${Ey}`;let f=l,d=[...i].map(R=>{let A=c.measureText(R).width,u={ch:R,x:f+A/2,w:A,y:(r()-.5)*5,r:(r()-.5)*.025};return f+=A+3,u}),p=Ui(f+l,o*h+l*1.7),m=p.getContext("2d"),v=p.height/2,g=(R,A,u=0,M=0)=>d.forEach(y=>{R.save(),R.translate(y.x+u,v+y.y+M),R.rotate(y.r),R.scale(1,h),R.font=c.font,R.textAlign="center",R.textBaseline="middle",A(y),R.restore()}),_=(a()-.5)*3,T=(a()-.5)*3;if(t==="paper"){m.save(),m.translate(4,6),m.fillStyle="rgba(0,0,0,.5)",Yh(m,16,20,p.width-16,p.height-20,Vn(e+1)),m.fill(),m.restore(),m.fillStyle="#e6dcc8",Yh(m,13,17,p.width-13,p.height-17,Vn(e+2),8),m.fill(),m.fillStyle=s===Cn?"#c9bfac":"#d3cab8",Yh(m,16,21,p.width-17,p.height-21,Vn(e+1)),m.fill();let R=Ui(p.width,p.height),A=R.getContext("2d");return A.fillStyle=s===Cn?Cn:Be,g(A,u=>A.fillText(u.ch,0,0),_,T),A.fillRect(26,27,p.width-60,2.5),A.fillRect(38,p.height-31,p.width-66,2.5),ma(A,p.width,p.height,a,.8),m.drawImage(R,0,0),m.globalAlpha=.13,m.globalCompositeOperation="source-atop",m.drawImage(Jh(),-r()*200,-r()*200,1024,1024),p}m.filter="blur(7px)",m.fillStyle="rgba(10,8,7,.8)",g(m,R=>m.fillText(R.ch,0,0),2,4),m.filter="none";let I=Ui(p.width,p.height),E=I.getContext("2d");E.fillStyle=E.strokeStyle=s,g(E,R=>{E.fillText(R.ch,0,0),R.ch!==" "&&!/[!1I]/.test(R.ch)&&(E.globalCompositeOperation="destination-out",E.fillRect(-2+R.w*.02,-o,4.5,o*2),E.globalCompositeOperation="source-over")},_,T),E.lineCap="round";for(let R=0;R<2+d.length/5;R++){let A=d[r()*d.length|0];if(A.ch===" ")continue;let u=A.x+(r()-.5)*A.w*.5;E.lineWidth=2+r()*2.5,E.beginPath(),E.moveTo(u,v+o*.4),E.lineTo(u,v+o*.5+r()*30),E.stroke()}ma(E,p.width,p.height,a,.9,.72),E.fillStyle=s;for(let R=0;R<150;R++)E.globalAlpha=r()*.7,E.fillRect(r()*p.width,v+(r()+r()-1)*o*.85,1+r()*1.6,1+r()*1.6);return m.drawImage(I,0,0),p}var $h={cross:(i,t)=>{for(let e of[1,-1])i.moveTo(-44*e+t()*8,-40+t()*8),i.quadraticCurveTo(t()*14-7,t()*14-7,42*e+t()*8,42+t()*8)},ring:(i,t)=>{for(let e=0;e<=54;e++){let n=e/54*Ss*2.15-1,s=38+Math.sin(n*1.4)*7+t()*3;i[e?"lineTo":"moveTo"](Math.cos(n)*s*1.25,Math.sin(n)*s*.8)}},arrow:(i,t)=>{i.moveTo(-54,22+t()*6),i.quadraticCurveTo(-8,-28,48,-8+t()*5),i.moveTo(22,-34+t()*5),i.lineTo(50,-7),i.lineTo(24,20+t()*5)},tally:(i,t)=>{for(let e=0;e<4;e++)i.moveTo(-34+e*21+t()*5,-38+t()*8),i.lineTo(-37+e*21+t()*5,36+t()*8);i.moveTo(-52,22),i.lineTo(48,-20+t()*6)},slash:(i,t)=>{i.moveTo(-60,14);for(let e=1;e<8;e++)i.lineTo(-60+e*17,(e%2?-24:22)+t()*8)}},Iy=(i,t,e)=>[0,1,2].map(n=>{let s=Ui(150,130),r=s.getContext("2d");r.translate(75,65),r.lineCap=r.lineJoin="round";for(let[a,l]of[[Be,11],[t,5.5]])r.beginPath(),$h[i](r,Vn(e+n*91)),r.strokeStyle=a,r.lineWidth=l,r.globalAlpha=a===Be?.75:1,r.stroke();return ma(r,150,130,Vn(e+n),.6,.8),s}),Py={splat(i,t,e){i.fillStyle=e;for(let n=0;n<9;n++)i.beginPath(),i.ellipse((t()-.5)*90,(t()-.5)*70,26+t()*38,18+t()*32,t()*3,0,Ss),i.fill();for(let n=0;n<150;n++){let s=t()*Ss,r=60+t()**1.7*165,a=(.6+t()**5*13)*(1.25-r/240),l=1+t()*2.4;i.beginPath(),i.ellipse(Math.cos(s)*r,Math.sin(s)*r*.8,a*l,a,s,0,Ss),i.fill()}i.strokeStyle=e;for(let n=0;n<4;n++){let s=(t()-.5)*110;i.lineWidth=2+t()*4,i.beginPath(),i.moveTo(s,20),i.lineTo(s,80+t()*110),i.stroke()}},brush(i,t,e,n){i.strokeStyle=e,rp(i,-215,50+t()*30,215,-60-t()*30,120,t),i.strokeStyle=n,rp(i,-170,105,190,30-t()*30,34,t,.03)},spray(i,t,e){i.fillStyle=e;for(let n=0;n<2600;n++){let s=t()*Ss,r=Math.abs(118+(t()+t()+t()-1.5)*86),a=.7+t()**6*4;i.globalAlpha=.35+t()*.6,i.fillRect(Math.cos(s)*r,Math.sin(s)*r*.86,a,a)}i.globalAlpha=1,i.strokeStyle=e;for(let n=0;n<3;n++){let s=(t()-.5)*170;i.lineWidth=2+t()*2,i.beginPath(),i.moveTo(s,90),i.lineTo(s,130+t()*80),i.stroke()}},scratch(i,t,e){i.strokeStyle=e;for(let n=0;n<46;n++){let s=t()*Ss,r=80+t()*60,a=r+20+t()*t()*130,l=s+(t()-.5)*.14;i.globalAlpha=.4+t()*.6,i.lineWidth=.8+t()*t()*4,i.beginPath(),i.moveTo(Math.cos(s)*r,Math.sin(s)*r),i.lineTo(Math.cos(l)*a,Math.sin(l)*a),i.stroke()}i.globalAlpha=1},zap(i,t,e){i.lineJoin="miter";for(let n=0;n<9;n++){let s=t()*Ss,r=50,a=[[Math.cos(s)*r,Math.sin(s)*r]];for(;r<215;)r+=9+t()*24,s+=(t()-.5)*.34,a.push([Math.cos(s)*r,Math.sin(s)*r]);for(let[l,c]of[[Be,6],[e,2.4]])i.strokeStyle=l,i.lineWidth=c,i.beginPath(),a.forEach(o=>i.lineTo(...o)),i.stroke()}}},Ly=(i,t,e,n)=>[0,1].map(s=>{let r=Ui(480,480),a=r.getContext("2d");return a.translate(240,240),Py[i](a,Vn(i==="scratch"||i==="zap"?n+s*13:n),t,e),ma(a,480,480,Vn(n+s),1.1,i==="zap"?.3:1),r}),Dl=class{constructor(t,e,n,s,r){Object.assign(this,{R:t,scene:e,cam:n,hand:s,el:r,x:r.getContext("2d"),items:[],back:[],made:new Map,kept:{},t:0,n:0,beat:0,edge:0,up:0,dim:0,calm:matchMedia("(prefers-reduced-motion:reduce)").matches,style:0}),this.bc=Ui(1024,576),this.bx=this.bc.getContext("2d"),this.tex=new Bn(this.bc),this.tex.colorSpace=De,this.tex.generateMipmaps=!1,this.tex.minFilter=1006,this.quad=new te(new Je(1,1),new ti({map:this.tex,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,side:2})),this.quad.renderOrder=-2,this.quad.visible=!1,this.quad.frustumCulled=!1,n.add(this.quad),n.parent||e.add(n);let a=(h,f)=>{let d=h.onBeforeCompile;return h.onBeforeCompile=(p,m)=>{p.uniforms.fat=this.fat,d?.call(h,p,m),p.vertexShader=`uniform float fat;
`+p.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position+normal*fat*${f};`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 far = projectionMatrix * (mvPosition - vec4(0., 0., .16, 0.)); gl_Position.z = far.z / far.w * gl_Position.w;`)},h.customProgramCacheKey=()=>"puff"+f,h};this.fat={value:0};let l=()=>new ti({color:14208180,transparent:!0,opacity:.85,side:Qe,toneMapped:!1,fog:!1}),c=s.skin.clone();c.material=a(s.rig.patch(l()),"1."),c.customDepthMaterial=void 0,c.castShadow=c.receiveShadow=!1,c.bind(s.skin.skeleton,s.skin.bindMatrix),s.g.add(c);let o=new te(s.sleeve.geometry,a(l(),".1"));o.position.copy(s.sleeve.position),o.rotation.copy(s.sleeve.rotation),o.scale.copy(s.sleeve.scale),s.g.add(o),this.hull=[c,o],this.hull.forEach(h=>{h.visible=!1,h.frustumCulled=!1}),this.jobs=[],this.dk={},this.v=new O,this.at=[.5,.5]}async scheme(t){t=Et(t|0,0,ga.length-1),!this.busy&&(ap(t),this.pal=t,this.clear(),this.made.clear(),this.kept={},this.dk={},this.hull.forEach(e=>e.material.color.set(Gn)),this.words&&(this.busy=1,await this.warm(this.words),this.busy=0))}add(t){this.busy||this.up<(t.word?.28:.7)||this.items.push({t:0,life:1,rot:0,s:1,seed:K(1e6)|0,...t})}word(t,{big:e=0,col:n,style:s}={}){for(let l of this.items)l.word&&(l.life=Math.min(l.life,l.t+.14));if(this.busy||this.up<.28)return;let r=K(1e6)|0,a=this.make(t,s,n);this.add({word:1,cv:a,x:e?.42:.31,y:e?.72:.81,rot:K(-.025,.025),w:e?.43:.29,life:e?1.6:1,seed:r})}make(t,e,n){let s=7;for(let l of t)s=Math.imul(s,31)+l.charCodeAt(0)|0;s=Math.abs(s),e??=s%3?"stencil":"paper",n=n==="main"?Cn:n==="bone"?Gn:n??(s%5?Gn:s%2?Cn:ws);let r=t+e+n,a=this.made.get(r);return a?this.made.delete(r):a=[0,1].map(l=>Cy(t.toUpperCase(),e,s%1e6,l,n)),this.made.set(r,a),this.made.size>64&&this.made.delete(this.made.keys().next().value),a}back2(t,e,n){let s=this.kept[t+e+n]||=[];return s.length<2&&s.push(Ly(t,e,n,K(1e6)|0)),s}pen(t,e){return this.dk[t+e]||=Iy(t,e,K(1e6)|0)}async warm(t){this.words=t,Jh();for(let[e,n]of Object.entries(Zh))for(let[s,r]of n)this.jobs.push(()=>this.back2(e,s,r),()=>this.back2(e,s,r));for(let e of Object.keys($h))for(let n of[Gn,Cn,ws])this.jobs.push(()=>this.pen(e,n));for(let e of t)this.jobs.push(()=>this.make(...e));for(let e=0;e<this.jobs.length;e++){let n=this.jobs[e](),s=Array.isArray(n)?n:[n];for(let r of s.flat())r.getContext&&(r.width===480?this.bx:this.x).drawImage(r,0,0,8,8);e%(this.busy?1:6)===(this.busy?0:5)&&await new Promise(r=>setTimeout(r))}this.jobs=[],this.x.clearRect(0,0,999,999),this.bx.clearRect(0,0,999,999)}burst(t,{size:e=1,life:n=.55,c:s,c2:r}={}){this.busy||this.up<=(t==="scratch"?0:.5)||(s||([s,r]=Rn(Zh[t])),this.back.push({size:e,life:n,t:0,cv:Rn(this.back2(t,s,r)),rot:K(-.5,.5)}),this.back.length>2&&this.back.shift())}light(t){this.quad.material.color.setRGB(Et(t.x,.2,1.05),Et(t.y,.2,1.05),Et(t.z,.2,1.05)),this.dim=1-Et(t.x*.4+t.y*.45+t.z*.15,.4,1)}cut(t){this.up<=0||(this.edge=Math.max(this.edge,t))}doodles(t){for(let e=0;e<t;e++)this.add({cv:this.pen(Rn(Object.keys($h)),Rn([Gn,Gn,Cn,ws])),x:K()<.5?K(.05,.3):K(.6,.95),y:K()<.5?K(.06,.2):K(.74,.94),rot:K(-.3,.3),w:K(.06,.11),life:K(.8,1.6),late:e*.05,dx:K(-.05,.05)})}mark(t,e=Cn){return this.pen(t,e)}gild(t){t!==this.gold&&(this.gold=t,this.hull.forEach(e=>e.material.color.set(t?"#d9a62e":Gn))),t&&(this.edge=Math.max(this.edge,.2))}clear(){this.items=[],this.back=[],this.edge=0}update(t,e){this.mirror=e,this.edge=Math.max(0,this.edge-t);let n=Et(this.edge*6);this.fat.value=qt(this.fat.value,n*(.018+this.beat%3*.007),1-Math.exp(-24*t)),this.hull.forEach(s=>s.visible=this.fat.value>.004);for(let s of[this.items,this.back])for(let r=s.length;r--;){let a=s[r];if(a.late>0){a.late-=t;continue}a.t+=t,a.t>a.life&&s.splice(r,1)}this.t+=t,!(this.t<1/sp)&&(this.t%=1/sp,this.beat++,this.front(),this.behind())}front(){let{el:t,x:e,items:n}=this;if(!n.length){this.dirty&&(e.clearRect(0,0,t.width,t.height),t.style.display="none"),this.dirty=0;return}this.dirty||(t.style.display=""),this.dirty=1;let s=t.clientWidth/Math.max(1,t.clientHeight),r=Math.min(1280,t.clientWidth|0)||640,a=Math.round(r/s);t.width!==r||t.height!==a?(t.width=r,t.height=a):e.clearRect(0,0,r,a);let l=Math.min(r,a*1.8),c=this.calm?0:1,o=Vn(this.beat);for(let h of n){if(h.late>0)continue;let f=h.cv[this.calm?0:this.beat%h.cv.length],d=h.t/.15,p=Et((h.t-h.life+.2)/.2),m=Math.min(h.w*l,r*.92),v=m*f.height/f.width,g=Math.min(1,l*.34/v),_=(d<1?qt(1.35,1,d):1)*g;if(p>.2&&this.beat%2)continue;e.save(),e.globalAlpha=qt(.6,.93,Et(this.up*1.4));let T=this.mirror?-1:1;e.translate((T<0?1-h.x:h.x)*r+(h.dx||0)*l*h.t+(o()-.5)*l*.005*c,h.y*a+(o()-.5)*l*.005*c),h.word&&e.transform(1,.075*T,0,1,0,0),e.rotate(h.rot+(o()-.5)*.022*c),e.scale(h.flip?-_:_,_),e.drawImage(f,-m/2,-v/2,m,v),e.restore()}this.dim>.03&&(e.save(),e.globalCompositeOperation="source-atop",e.globalAlpha=this.dim*.8,e.fillStyle="#0b0a12",e.fillRect(0,0,r,a),e.restore())}behind(){let{quad:t,bc:e,bx:n,cam:s,back:r}=this;if(t.visible=r.length>0,t.material.opacity=qt(.5,.86,Et(this.up*1.3)),!r.length)return;let a=1.6,l=Math.tan(s.fov*Math.PI/360)*a;t.position.set(0,0,-a),t.scale.set(l*2*s.aspect,l*2,1);let c=Math.round(1024/s.aspect);Math.abs(e.height-c)>2&&(e.height=c,this.tex.dispose());let o=this.v.set(0,0,0);for(let d of["wrist.L","finger2-3.L"])o.addScaledVector(this.hand.b[d].getWorldPosition(new O),.5);o.project(s),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e.width,e.height);let h=Math.min(e.width,e.height*1.8),f=Vn(this.beat*3+1);for(let d of r){if(d.life-d.t<.12&&this.beat%2)continue;let m=h*.36*d.size*qt(.8,1,Et(d.t/.1));n.save(),n.translate((o.x+1)/2*e.width+(f()-.5)*5,(1-o.y)/2*e.height+(f()-.5)*5),n.rotate(d.rot),n.drawImage(d.cv[this.calm?0:this.beat%d.cv.length],-m/2,-m/2,m,m),n.restore()}this.tex.needsUpdate=!0}};var op=["oak","oak","oak2","birch","pine","birch","bush","deadtree"],Ue=[{id:"farm",g:0,far:"mountain",near:"hills",day:[1,1,1],tree:op,big:["barn","silo","house","watertower","barn"],cb:"EXIT 42",need:["jersey","corn","picket","br","store","shop","church","motel","gas","tractor","horse","scarecrow","cone","portapotty","trash","sedan","pickup","semi","flamingo","pig","payphone","couch","soda","goldstar","stickyhand","mixcd"],bill:["FREE DIRT|you haul","WORLD'S 3RD LARGEST|BALL OF LINT","Y2K SHELTER|still open","BE KIND|rewind"],road:[["rail",330,["marker","marker","mailbox","sign"]],["fence",200,["hay","cow","couch","horse","mailbox","cow","hay"],{wires:1}],["none",60,["mailbox","cow","marker"]],["corn",150,["scarecrow","mailbox","tractor"],{k:2}],["picket",190,["mailbox","payphone","flamingo","trash","flamingo"],{k:3,town:["store","house","shop","church","gas","house","motel"]}]],say:[[8,"mom3"],[30,"dad2"],[58,"mom2"]]},{id:"climb",tilt:.075,g:0,far:"mountain",near:"hills",day:[.96,1,1.05],tree:["pine","pine2","pine","pine2","birch"],big:["cabin","goat","cabin"],cb:"900 MILES",bill:["BIGFOOT|PARKING ONLY","STEEP HILL|good luck","FREE INTERNET|1000 hours"],need:["bigfoot","logtruck","rv","moose","cabin","goat","flatbed","boxtruck","hotdogcar"],road:[["jersey",330,[],{lane:-1,cars:["logtruck","semi","rv","flatbed","hotdogcar","boxtruck","pickup"]}],["rail",130,["sign","moose","marker","moose"],{wires:1}]],say:[[4,"dad4"],[22,"sis3"],[34,"dad17"]]},{id:"rushmore",tilt:-.06,seq:1,g:0,far:"mountain",near:"hills",day:[1.03,1,.98],tree:["pine","pine2","pine","pine2"],big:["rushmore","cabin","goat","cabin","cabin","goat","cabin","cabin","goat","cabin"],cb:"800 MILES",bill:["FOUR BIG HEADS|next left","NOSE TOURS|wear a helmet","FROSTED TIPS|walk ins welcome"],need:["rushmore","payphone","couch"],road:[["rail",210,["sign","payphone","couch","marker","moose","payphone"],{wires:1}],["fence",170,["couch","payphone","portapotty","moose","sign"],{wires:1}]],say:[[2.5,"dad12"],[8,"sis10"],[15,"mom11"]]},{id:"snow",tilt:.02,g:1,far:"p_alps",near:"n_snow",day:[.98,1.02,1.1],fall:"snow",tree:["pine","pine2","pine"],frost:1,big:["chalet","chalet","pylon"],cb:"700 MILES",bill:["YELLOW SNOW CONES|50 cents","SKI SCHOOL|you will fall","DIAL UP|please hold"],need:["p_alps","n_snow","bank","chalet","chair","gondola","snowman","plow","boarder","yeti"],road:[["none",170,["snowman","boarder","snowman","yeti"],{lift:1}],["bank",160,["snowman","boarder","sign"],{lift:1}],["none",120,["boarder","yeti","snowman","snowman"],{lift:1}],["jersey",220,[],{lane:-1,cars:["plow","rv","plow","sedan"]}]],say:[[3,"mom5"],[36,"dad5"]]},{id:"desert",tilt:-.045,g:2,far:"p_mesa",near:"",day:[1.1,.97,.85],tree:["cactus","cactus","rock","bush"],big:["adobe","dino","rock"],cb:"450 MILES",bill:["LAST BATHROOM|for 900 miles","YOU SHOULD HAVE GONE|before we left","BIG HOLE AHEAD|bring a camera"],need:["pipecab","pipetruck1","pipetruck2","pipe","pipelip","pipestrap","pipefoot","p_mesa","cactus","rock","dino","airstream","adobe","ufo","wreckcar","tipped","police","duck"],road:[["rail",170,["cactus","sign","cactus","airstream","marker"],{wires:1,ufo:1}],["jersey",120,[],{w:"wreck",lane:9}],["fence",130,["cactus","cow","airstream","cactus","hay"],{wires:1}],["jersey",540,[],{w:"pipes",lane:9}]],say:[[4,"mom6"],[26,"dad6"]]},{id:"canyon",tilt:-.22,rim:1,tunnel:1,g:10,far:"p_canyon",near:"",day:[1.1,.98,.88],tree:["bush","rock","cactus","bush"],big:[],cb:"300 MILES",bill:["GRAND CANYON|its a hole","NO BRAKES?|no problem","RINGTONES|3 for 9.99"],need:["p_canyon","cactus","rock","payphone","couch","airstream"],road:[["rail",330,["sign","couch","marker","payphone","airstream","sign"]],["none",80,["couch","payphone","marker"]],["fence",200,["airstream","couch","cactus","payphone"]]],say:[[4,"dad13"],[11,"mom12"],[19,"sis11"],[29,"mom14"]]},{id:"city",tunnel:1,g:3,far:"p_city",near:"",row:"n_city",day:[1.06,1.02,1.05],tree:[],big:[],cb:"NOT IN THIS CITY",bill:["HONK IF YOU|love honking","LAWYERS!|we also do hair","BEEPERS|the future is now"],need:["p_city","n_city","taxi","citybus","hotdog","hydrant","firetruck","icecream","pigeon","tubeman","payphone"],road:[["br",200,["hydrant","payphone","pigeon","hotdog","trash","tubeman","pigeon","hydrant"],{k:3}],["jersey",280,[],{lane:1,cars:["taxi","citybus","taxi","firetruck","icecream","taxi","sedan","hotdogcar"]}]],say:[[4,"dad7"],[24,"sis4"],[33,"sis13"]]},{id:"coast",g:4,far:"",near:"",day:[1.1,.98,.86],swap:1,sea:["sail","sail","whale","light","whale"],tree:["palm"],big:[],cb:"NOT IN THE OCEAN",bill:["THE OCEAN|now with more water","NO LIFEGUARD|no refunds"],need:["van","convert","tower","gull","palm","beachhouse","sail","whale","light"],road:[["rail",240,["gull","marker","tower","gull","sign","tower"],{wires:1}],["none",90,["gull","tower","gull","tower"]],["jersey",240,[],{lane:1,cars:["van","sedan","rv","van","pickup"]}]],say:[[6,"mom7"],[28,"sis5"]]},{id:"japan",g:0,tunnel:1,far:"p_fuji",near:"n_japan",day:[1.04,.97,1.02],fall:"petal",tree:["cherry","cherry","pine2"],big:["pagoda","jhouse","torii","jhouse"],cb:"5,400 MILES",bill:["WELCOME TO JAPAN|do not ask how","GIANT SUSHI|please do not lick"],need:["p_fuji","n_japan","torii","pagoda","bullet","cherry","vending","luckycat","sushi","jhouse"],road:[["fence",170,["vending","sushi","luckycat","vending","sushi"]],["jersey",230,[],{lane:1,cars:["bullet"]}]],say:[[2,"dad8"],[14,"mom8"]]},{id:"egypt",seq:1,g:5,tunnel:1,far:"p_pyr",near:"",day:[1.14,1,.78],tree:["datepalm","datepalm","rock"],big:["giza","sphinx","stall","giza","ruin"],cb:"7,000 MILES",bill:["PYRAMID SCHEME|ask me how","MUMMY'S BOY|fine linens","USED PYRAMIDS|one owner"],tint:[1.05,.9,.66],need:["giza","p_pyr","sphinx","camel","mummy","ruin","stall","datepalm"],road:[["jersey",200,["camel","mummy","camel","stall","mummy"],{wires:1}],["none",160,["mummy","camel","ruin","camel","mummy"]]],say:[[2,"sis6"],[14,"dad14"]]},{id:"mexico",seq:1,g:0,tunnel:1,far:"p_jungle",near:"",day:[1.08,1,.9],tree:["palm","bush","palm","bush"],big:["maya","adobe","maya","adobe"],cb:"1,900 MILES",bill:["PYRAMIDS|now with stairs","HOT SAUCE|sign here first","SAME PYRAMIDS|better parking"],need:["maya","p_jungle","taco","burro","palm","adobe","cactus","van","taxi","payphone"],road:[["fence",190,["burro","taco","cactus","burro","payphone","taco"],{wires:1}],["none",100,["taco","burro","cactus","burro"]],["jersey",170,[],{lane:1,cars:["taxi","van","pickup","taxi","sedan"]}]],say:[[4,"dad15"],[10.5,"sis12"],[16,"dad16"],[27,"mom13"]]},{id:"holland",g:6,tunnel:1,far:"p_dutch",near:"",day:[1,1.02,1.04],tree:["birch","bush"],big:["windmill","canalhouse","windmill"],cb:"4,500 MILES",bill:["WOODEN SHOE|like to know","CHEESE|that is the whole sign"],need:["p_dutch","windmill","cheese","clog","bike","canalhouse"],road:[["picket",170,["bike","cheese","clog","bike","cow"],{wires:1}],["none",80,["cheese","clog","cheese"]],["br",110,["bike","cheese"],{k:4}]],say:[[3,"dad9"]]},{id:"paris",g:7,tunnel:1,far:"p_paris",near:"",row:"n_paris",day:[1.02,.9,.92],tree:[],big:["eiffel"],cb:"LE 4,700 MILES",bill:["LE|BILLBOARD","FREE HUGS|3 euros"],tint:[1.08,1.03,.92],need:["p_paris","n_paris","eiffel","cafe","mime","poodle","deux","baguette"],road:[["br",210,["mime","baguette","poodle","cafe","mime","baguette"],{k:3}],["jersey",190,[],{lane:1,cars:["deux","baguettecar","deux","citybus","deux"]}]],say:[[3,"mom9"],[22,"sis7"]]},{id:"safari",g:8,tunnel:1,far:"p_kili",near:"n_sav",day:[1.12,.93,.74],tree:["acacia","acacia","bush"],big:["giraffe","acacia","giraffe"],cb:"8,000 MILES",bill:["DO NOT PET THE LIONS|ok maybe one","ELEPHANT CROSSING|they do not look"],need:["p_kili","n_sav","elephant","giraffe","zebra","hippo","lion","jeep","acacia","ostrich"],road:[["fence",190,["zebra","elephant","ostrich","hippo","lion"],{wires:1}],["none",170,["elephant","zebra","lion","elephant","ostrich"]]],say:[[3,"dad10"],[20,"mom10"]]},{id:"moon",g:9,tunnel:1,far:"",near:"",dark:1,day:[.92,.95,1.02],tree:["rock"],grey:1,big:["lander","rock"],cb:"238,900 MILES",bill:["THE MOON|closed mondays","CHEESE FACTORY|tours daily","QUIET ON SET|moon landing in progress"],need:["lander","rover","astro","spacecow","filmcrew","dirchair","filmlight"],road:[["rail",200,["astro","spacecow","rover","astro","spacecow"]],["none",85,[],{w:"set"}],["none",150,["spacecow","astro","rover","cheese","spacecow"]]],say:[[9,"dad11"],[26,"sis8"]]},{id:"end",g:0,tunnel:1,far:"mountain",near:"hills",day:[1.1,.9,.7],tree:op,big:[],cb:"YOU MADE IT",bill:[],need:["store2"],road:[["picket",130,["mailbox","marker"],{k:3,w:"end"}]],say:[]}],lp={sis1:"Ugh. Are we there yet?",honey:"Honey? Hey, honey, look! Look out there!",cracker:"Ooh, Cracker Barrel! Wouldn't that be fun? Wouldn't that be fun for the boys?",dadwoo:"Oh, WOW. Cracker Barrel! Woo! I am... so... pumped. Yay.",mom3:"You want some crackers? They're the cheesy ones.",dad2:"Did somebody just hit something?",mom2:"Sweetie, keep your hands inside the car.",poop:"Ew! Ew ew ew! What is that?!",dadpoop:"That better not be on my car.",dad4:"Come on, come on. My grandma drives faster than this. And she's dead.",sis3:"My ears popped. I hate it here.",mom5:"Oh, look! Snow! Everybody say snow!",dad5:"We're not lost. I just don't know where we are.",mom6:"Is it hot in here, or is it just the desert?",dad6:"Nobody look. Okay, everybody look.",dad7:"Lock your doors. No, not that one, that's the window.",sis4:"That hot dog is a car. That car is a hot dog.",swap:"Okay, you two. Switch seats.",swap2:"He smells like crackers.",mom7:"Ooh, the ocean! It's so... wet!",sis5:"I need to pee.",cut:"I know a shortcut.",dad8:"See? Shortcut.",mom8:"Honey, are we in Japan?",sis6:"This is literally Egypt.",dad9:"Wooden shoe believe it.",mom9:"It's so romantic! Honey? Honey, wake up, you're driving!",sis7:"That guy is stuck in a box.",dad10:"If anybody asks, that lion was like that when we got here.",mom10:"Roll up your window. Roll it up. Roll it up!",dad11:"Okay. Now we might be lost.",sis8:"There is no way there is a Cracker Barrel up here.",mom4:"Okay, everybody! We're here!",closed:"It's closed.",sis14:"We went to the moon for this.",nobody:"Wow. Nobody cares.",occupied:"Occupied!",dad3:"Don't make me turn this car around.",dad17:"I printed these directions off the internet. Page nine is a pizza coupon.",dad12:"Look, kids! Four guys who also never asked for directions.",sis10:"That one looks like my gym teacher.",mom11:"Which one is Abraham Washington?",dad13:"Relax. The brakes are mostly fine.",mom12:"Honey, slow down. Honey. HONEY.",sis11:"We drove nine hours to look at a hole.",mom14:"Did anybody remember to tape my show?",sis13:"My CD is skipping. This is the worst day of my life.",dad14:"Bet you a dollar they have a gift shop.",dad15:"Same pyramids! See? I've just been driving in circles.",sis12:"Dad. Those have stairs. This is Mexico.",dad16:"So they added stairs. Good for them.",mom13:"Ooh, tacos! Do they have a kids menu?",dadcb1:"Ooh, look! Another sign! Yay. So close. So, so close.",dadcb2:"There it is again! Cracker Barrel! I'm not crying, I'm excited.",dadcb3:"Boy, I sure hope they have the rocking chairs. Woo.",dadphone:"Don't answer it. It's my boss.",momcouch:"Ooh, free couch! Honey, pull over!",dadtaco:"Hey! That was my lunch!",sisfilm:"Why is there a camera crew?",dadfilm:"Don't look at it. Just keep driving.",momfilm:"Ooh! Are we on TV?",sisplumb:"Is that Mario?",dadplumb:"No. It's a legally distinct parody.",sisfoot:"Was that Bigfoot?",dadfoot:"No, that's your uncle Gary.",dadmono:"My God. It's full of parking spaces.",dadhonk:"Who keeps honking? Oh. That was me."},cp=new Set(["dadwoo","sis14","dad17","dad12","sis10","mom11","dad13","mom12","sis11","mom14","sis13","dad14","dad15","sis12","dad16","mom13","dadcb1","dadcb2","dadcb3","dadphone","momcouch","dadtaco","sisfilm","dadfilm","momfilm","sisplumb","dadplumb","sisfoot","dadfoot","dadmono","dadhonk"]),hp=i=>/^(honey|cracker|mom|swap$)/.test(i)?"mom":/^(sis|swap2|poop|nobody)/.test(i)?"sis":/^(dad|cut|closed)/.test(i)?"dad":"";var Ft=new O(.26,1.16,.72),Kh=4.4,jh=.41,up={rail:["rail",4.4,.78,3.82,"guard rail"],fence:["fence",5.4,1.25,3.9,"fence"],jersey:["jersey",4.4,.86,3.12,"barrier"],picket:["picket",6.2,1,2.52,"picket fence"],br:["br",4.8,.92,3.02,"railing"],bank:["bank",5,.8,5.6,"snowbank"],corn:["corn",5.5,1.62,3.5,"corn"]},Qh=["ALL YOUR BASE|are belong to us","YOU ARE STILL|in the car","THIS SIGN|intentionally left blank","HAVE YOU TRIED|turning it off and on","ERROR 404|sign not found","MAKE IT STOP|he said, grinding"],Fi=5.9,dp=[7.6,.9],pp=new Set(["cow","horse","moose","camel","elephant","zebra","hippo","spacecow","ostrich","lion","goat","burro"]),tn={oak:{H:9.5,k:"soft",snd:"leaf"},oak2:{H:8,k:"soft",snd:"leaf"},birch:{H:8,k:"soft",snd:"leaf"},pine:{H:11,k:"soft",snd:"leaf"},pine2:{H:10,k:"soft",snd:"leaf"},bush:{H:1.5,k:"soft",snd:"leaf"},deadtree:{H:8,k:"soft",snd:"wood"},mailbox:{H:1.34,k:"hit",top:1,snd:"metal",pts:100,n:"mailbox"},barrel:{H:1.12,k:"hit",top:1,slide:1,snd:"thunk",pts:80,n:"barrel"},cone:{H:.98,k:"hit",snd:"thunk",pts:60,n:"cone"},trash:{H:1.12,k:"hit",top:1,slide:1,snd:"crash",pts:90,n:"trash can"},marker:{H:1.22,k:"hit",snd:"thunk",pts:50,n:"post"},sign:{H:1.5,k:"hit",top:1,snd:"metal",pts:120,n:"road sign"},scarecrow:{H:1.75,k:"hit",snd:"leaf",pts:200,n:"scarecrow"},hay:{H:1.6,k:"ride",snd:"leaf",pts:60,n:"hay bale",shot:1},cow:{H:1.65,k:"ride",snd:"moo",pts:150,n:"cow"},portapotty:{H:2.3,k:"ride",snd:"plastic",pts:90,n:"porta potty",shot:1},pickup:{H:1.75,k:"ride",snd:"metal",pts:90,n:"pickup"},sedan:{H:1.4,k:"ride",snd:"metal",pts:80,n:"car"},semi:{H:3.6,k:"ride",snd:"metal",pts:140,n:"semi"},barn:{H:9,k:"ride",snd:"roof",pts:120,n:"barn"},house:{H:7,k:"ride",snd:"roof",pts:110,n:"house"},gas:{H:5,k:"ride",snd:"roof",pts:110,n:"diner"},watertower:{H:21,k:"ride",snd:"metal",pts:200,n:"water tower"},silo:{H:13,k:"ride",snd:"metal",pts:130,n:"silo"},store:{H:9,k:"ride",snd:"roof",pts:120,n:"main street"},shop:{H:7,k:"ride",snd:"roof",pts:120,n:"shops"},church:{H:17,k:"ride",snd:"roof",pts:180,n:"steeple"},motel:{H:4.8,k:"ride",snd:"roof",pts:110,n:"motel"},logtruck:{H:3.1,k:"ride",snd:"wood",pts:150,n:"log truck"},rv:{H:2.9,k:"ride",snd:"metal",pts:120,n:"camper"},flatbed:{H:2.9,k:"ride",snd:"metal",pts:120,n:"flatbed"},boxtruck:{H:3,k:"ride",snd:"metal",pts:120,n:"moving truck"},hotdogcar:{H:2.6,k:"ride",snd:"plastic",pts:300,n:"giant hot dog"},moose:{H:2.2,k:"ride",snd:"moo",pts:180,n:"moose"},cabin:{H:4.5,x:20,k:"ride",snd:"roof",pts:120,n:"cabin"},goat:{H:3.7,x:15,k:"ride",snd:"moo",pts:250,n:"goat"},chalet:{H:5.4,x:25,k:"ride",snd:"snow",pts:130,n:"ski chalet"},chair:{H:2.1,k:"none",top:1,snd:"metal",pts:250,n:"ski chair"},gondola:{H:2.2,k:"none",top:1,snd:"metal",pts:300,n:"gondola"},pylon:{H:9,x:24,k:"none"},snowman:{H:1.35,k:"hit",top:1,slide:1,snd:"snow",pts:120,n:"snowman"},plow:{H:2.3,k:"ride",snd:"metal",pts:130,n:"snowplow"},boarder:{H:1.5,k:"hit",top:1,slide:1,snd:"snow",pts:150,n:"snowboarder"},yeti:{H:2,k:"hit",top:1,slide:1,snd:"yeti",pts:500,n:"YETI"},cactus:{H:1.7,k:"hit",snd:"ouch",pts:90,n:"cactus"},rock:{H:3.4,x:14,k:"ride",snd:"wood",pts:80,n:"big rock"},dino:{H:5,x:22,k:"ride",snd:"wood",pts:300,n:"dinosaur"},airstream:{H:2.2,k:"ride",snd:"metal",pts:120,n:"trailer"},adobe:{H:4.4,x:20,k:"ride",snd:"roof",pts:110,n:"trading post"},ufo:{H:3,k:"none"},wreckcar:{H:1.4,k:"ride",snd:"crash",pts:200,n:"the wreck"},tipped:{H:2.3,k:"ride",snd:"metal",pts:250,n:"tipped truck"},police:{H:1.65,k:"ride",snd:"metal",pts:200,n:"police car"},duck:{H:.75,k:"hit",snd:"duck",pts:60,n:"rubber duck"},taxi:{H:1.5,k:"ride",snd:"metal",pts:100,n:"taxi"},citybus:{H:2.95,k:"ride",snd:"metal",pts:130,n:"bus"},hotdog:{H:2.1,k:"ride",snd:"plastic",pts:120,n:"hot dog stand"},hydrant:{H:.95,k:"hit",snd:"hydrant",pts:120,n:"fire hydrant"},firetruck:{H:2.9,k:"ride",snd:"metal",pts:180,n:"fire truck"},icecream:{H:3,k:"ride",snd:"plastic",pts:180,n:"ice cream truck"},pigeon:{H:.8,k:"hit",snd:"duck",pts:90,n:"very fat pigeon"},tubeman:{H:2.6,k:"hit",snd:"plastic",pts:150,n:"wiggly guy",wig:1},van:{H:2.2,k:"ride",snd:"metal",pts:130,n:"surf van"},convert:{H:1.35,k:"ride",snd:"metal",pts:110,n:"convertible"},tower:{H:3,k:"ride",snd:"wood",pts:130,n:"lifeguard tower"},gull:{H:1.4,k:"hit",snd:"gull",pts:90,n:"seagull"},palm:{H:11,k:"soft"},beachhouse:{H:5,x:20,k:"ride",snd:"roof",pts:120,n:"beach house"},sail:{H:11,k:"none",sea:1},whale:{H:9,k:"none",sea:1,top:1,snd:"splat",pts:500,n:"WHALE"},light:{H:15,k:"none",sea:1},torii:{H:6,x:28,k:"ride",snd:"wood",pts:250,n:"temple gate"},pagoda:{H:20,x:48,k:"none",top:1,snd:"roof",pts:400,n:"pagoda"},bullet:{H:2.9,k:"ride",snd:"metal",pts:250,n:"BULLET TRAIN"},cherry:{H:7,k:"soft"},vending:{H:1.8,k:"hit",top:1,slide:1,snd:"crash",pts:120,n:"vending machine"},luckycat:{H:2.6,k:"ride",snd:"cat",pts:200,n:"lucky cat"},sushi:{H:1.7,k:"ride",snd:"splat",pts:250,n:"giant sushi"},jhouse:{H:5.4,x:26,k:"ride",snd:"roof",pts:120,n:"tile roof"},sphinx:{H:6,x:29,k:"ride",snd:"wood",pts:400,n:"the Sphinx"},camel:{H:2.4,k:"ride",snd:"moo",pts:180,n:"camel"},mummy:{H:1.75,k:"hit",snd:"yeti",pts:200,n:"mummy"},ruin:{H:4.6,x:21,k:"ride",snd:"wood",pts:150,n:"old temple"},stall:{H:2.5,k:"ride",snd:"cloth",pts:110,n:"rug stand"},datepalm:{H:8,k:"soft"},rushmore:{H:72,x:140,k:"none",top:1,snd:"stone",pts:1e3,n:"MOUNT RUSHMORE"},giza:{H:40,x:60,k:"none",top:1,snd:"stone",pts:800,n:"THE GREAT PYRAMID"},maya:{H:27,x:46,k:"none",top:1,snd:"stone",pts:800,n:"THE OTHER PYRAMID"},payphone:{H:1.75,k:"hit",top:1,slide:1,snd:"phone",pts:150,n:"pay phone"},couch:{H:1.05,k:"ride",snd:"cloth",pts:180,n:"free couch"},taco:{H:2.6,k:"ride",snd:"cloth",pts:200,n:"taco stand"},burro:{H:1.75,k:"ride",snd:"burro",pts:220,n:"donkey"},soda:{H:1,k:"none",pw:"fast"},goldstar:{H:1,k:"none",pw:"star"},stickyhand:{H:1,k:"none",pw:"sticky"},mixcd:{H:1,k:"none",pw:"x2"},bigfoot:{H:2.5,x:12,k:"none",top:1,snd:"yeti",pts:1500,n:"BIGFOOT"},monolith:{H:4.2,x:9.6,k:"ride",snd:"stone",pts:2001,n:"THE MONOLITH"},filmcrew:{H:2.1,k:"none"},dirchair:{H:1.15,k:"none"},filmlight:{H:2.7,k:"none"},moonset:{H:4.4,k:"ride",snd:"wood",pts:1969,n:"one giant grind"},clapper:{H:1.5,k:"none"},windmill:{H:14,x:38,k:"none",top:1,snd:"wood",pts:350,n:"windmill"},cheese:{H:1.7,k:"ride",snd:"splat",pts:200,n:"big cheese"},clog:{H:1.6,k:"ride",snd:"wood",pts:200,n:"giant shoe"},bike:{H:1.1,k:"hit",top:1,slide:1,snd:"crash",pts:90,n:"bicycle"},canalhouse:{H:7,x:34,k:"ride",snd:"roof",pts:130,n:"skinny house"},eiffel:{H:58,x:95,k:"none"},cafe:{H:3.1,k:"ride",snd:"cloth",pts:120,n:"cafe"},mime:{H:1.7,k:"hit",snd:"none",pts:300,n:"(mime)"},poodle:{H:1.05,k:"hit",snd:"dog",pts:120,n:"poodle"},deux:{H:1.6,k:"ride",snd:"metal",pts:110,n:"tiny car"},baguette:{H:.95,k:"ride",snd:"wood",pts:250,n:"le baguette"},elephant:{H:3,k:"ride",snd:"elephant",pts:300,n:"elephant"},giraffe:{H:6.5,x:17,k:"none"},zebra:{H:1.7,k:"ride",snd:"moo",pts:170,n:"zebra"},hippo:{H:1.6,k:"ride",snd:"moo",pts:200,n:"hippo"},lion:{H:1.3,k:"ride",snd:"yeti",pts:350,n:"LION"},jeep:{H:1.9,k:"ride",snd:"metal",pts:120,n:"jeep"},acacia:{H:7,k:"soft"},ostrich:{H:2,k:"ride",snd:"duck",pts:200,n:"ostrich"},lander:{H:6,x:28,k:"ride",snd:"metal",pts:400,n:"moon lander"},rover:{H:1.7,k:"ride",snd:"metal",pts:200,n:"moon buggy"},astro:{H:1.85,k:"hit",snd:"thunk",pts:250,n:"astronaut"},spacecow:{H:1.8,k:"ride",snd:"moo",pts:500,n:"SPACE COW"},store2:{H:6,k:"none",top:1,snd:"roof",pts:500,n:"THE CRACKER BARREL"},flamingo:{H:1.05,k:"hit",snd:"plastic",pts:80,n:"flamingo"},pig:{H:1.6,k:"none",top:1,snd:"moo",pts:750,n:"FLYING PIG"},bill:{H:6.2,x:12.5,k:"ride",snd:"metal",pts:200,n:"billboard"},tractor:{H:2.4,k:"ride",snd:"metal",pts:110,n:"tractor"},horse:{H:2.1,k:"ride",snd:"leaf",pts:150,n:"horse"}},Dy=`varying vec2 u;varying float d;uniform sampler2D dm;uniform vec4 r,dr;uniform float rel,sway,now;
void main(){u=uv;vec3 q=position;if(rel>0.){q.z+=(texture2D(dm,(uv*r.xy+r.zw)*dr.xy+dr.zw).r-.5)*rel;q.x+=sin(now*1.7+modelMatrix[3].x*3.+uv.y*2.)*sway*uv.y*uv.y;}vec4 p=modelViewMatrix*vec4(q,1.);d=length(p.xyz);gl_Position=projectionMatrix*p;}`,mp=`uniform sampler2D m,dm;uniform vec4 r,dr;uniform float b,hz,fade,rel,asp,crisp;uniform vec3 tint,day,hc;varying vec2 u;varying float d;
float D(vec2 q){return texture2D(dm,clamp(q,.02,.98)*dr.xy+dr.zw).r;}
void main(){vec2 q=u*r.xy+r.zw;vec4 c;if(b>.0015){vec3 s=vec3(0.);float a=0.;for(int i=-3;i<=3;i++){vec4 t=texture2D(m,q+vec2(float(i)*b/6.,0.),1.3);s+=t.rgb*t.a;a+=t.a;}c=vec4(s/max(a,.001),a/7.);}else{c=texture2D(m,q);if(crisp>0.){float w=max(fwidth(c.a)*.7,.06);c.a=smoothstep(.5-w,.5+w,c.a);}}
if(c.a<.02)discard;vec3 k=c.rgb*tint;if(rel>0.){float e=.03;vec2 g=vec2((D(q+vec2(e,0.))-D(q-vec2(e,0.)))*sign(r.x),(D(q+vec2(0.,e))-D(q-vec2(0.,e)))*asp)*3.2;vec3 n=normalize(vec3(-g,1.));float l=dot(n,normalize(vec3(-.45,.7,.6)));k*=mix(vec3(.66,.73,.88),vec3(1.24,1.16,1.),smoothstep(.1,.95,l));k*=.82+.18*smoothstep(0.,.22,u.y);}
gl_FragColor=vec4(mix(k,hc,1.-exp(-d*hz))*day,c.a*fade);}`,Nl={value:0},es={value:new O(1,1,1)},Ol={value:new O(.8,.84,.86)},gp={value:null},gr=(i,t={})=>new Le({vertexShader:Dy,fragmentShader:mp,transparent:!0,depthWrite:!1,side:2,uniforms:{m:{value:i},r:{value:t.r||[1,1,0,0]},b:{value:0},hz:{value:t.hz??.003},fade:{value:1},tint:{value:new O(1,1,1)},dm:gp,dr:{value:[1,1,0,0]},rel:{value:0},asp:{value:1},sway:{value:0},crisp:{value:1},now:Nl,day:es,hc:Ol}}),fp=i=>new Le({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;varying float d;void main(){u=uv*2.-1.;vec4 p=modelViewMatrix*vec4(position,1.);d=length(p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 u;varying float d;void main(){float a=${i?"smoothstep(1.,.1,abs(u.y))":"smoothstep(1.,.05,length(u))"};gl_FragColor=vec4(.05,.08,.04,a*.62*exp(-d*.012));}`}),_n=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Ul=i=>{let t=new Bn(i);return t.anisotropy=4,t},ts=(i,t,e,n,s)=>{for(let r=0;r<n;r++){let a=Math.random()*255|0;i.fillStyle=`rgba(${a},${a},${a},${s*Math.random()})`,i.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*3,1+Math.random()*3)}},Fl=class{constructor(t,e,n=new Set){this.late=n,gp.value=t.depth,this.relief=new Je(1,1,22,22),this.relief.translate(0,.5,0),this.flatG=new Je(1,1),this.flatG.rotateX(-Math.PI/2),this.shM=fp(0),this.shS=fp(1),Object.assign(this,{tex:t,cuts:e,g:new xn,items:[],dist:0,v:9,next:{},phase:0,fx:[]});let s=u=>({H:u}),r=_n(48,256,(u,M,y)=>{let w=u.createLinearGradient(8,0,40,0);w.addColorStop(0,"#fff"),w.addColorStop(.6,"#e4e2da"),w.addColorStop(1,"#9b9a94"),u.fillStyle=w,u.beginPath(),u.roundRect(8,2,32,262,9),u.fill(),u.fillStyle="#c96f12",u.fillRect(13,14,22,46),u.fillStyle="rgba(255,220,150,.5)";for(let P=0;P<9;P++)u.fillRect(13,15+P*5,22,1.5);u.globalCompositeOperation="source-atop",ts(u,M,y,500,.16)}),a=_n(192,320,(u,M,y)=>{let w=u.createLinearGradient(88,0,104,0);w.addColorStop(0,"#b9bcbd"),w.addColorStop(1,"#6d7173"),u.fillStyle=w,u.fillRect(88,120,16,200),u.fillStyle="#f1efe6",u.beginPath(),u.roundRect(22,6,148,186,12),u.fill(),u.lineWidth=5,u.strokeStyle="#191919",u.beginPath(),u.roundRect(30,14,132,170,8),u.stroke(),u.fillStyle="#161616",u.textAlign="center",u.font="bold 30px Arial,sans-serif",u.fillText("SPEED",96,50),u.fillText("LIMIT",96,80),u.font="bold 84px Arial,sans-serif",u.fillText("55",96,160),u.globalCompositeOperation="source-atop",ts(u,M,y,1500,.15),u.fillStyle="rgba(110,70,30,.25)",u.fillRect(40,0,3,180)}),l=_n(192,1024,(u,M,y)=>{let w=u.createLinearGradient(84,0,110,0);w.addColorStop(0,"#8d7660"),w.addColorStop(.5,"#6b5644"),w.addColorStop(1,"#3a2e25"),u.fillStyle=w,u.fillRect(85,0,24,y),u.fillStyle="#5d4b3b",u.fillRect(8,60,176,13),u.fillStyle="#40342a",u.fillRect(8,70,176,4),u.fillStyle="#5e7a78";for(let P of[16,60,126,170])u.beginPath(),u.roundRect(P-5,44,11,17,4),u.fill();u.globalCompositeOperation="source-atop";for(let P=0;P<500;P++)u.fillStyle=`rgba(${Math.random()<.5?"20,12,6":"190,165,140"},${Math.random()*.3})`,u.fillRect(85+Math.random()*24,Math.random()*y,1,10+Math.random()*60)}),c=_n(256,768,(u,M,y)=>{let w=u.createLinearGradient(110,0,146,0);w.addColorStop(0,"#9aa7ad"),w.addColorStop(1,"#4b565c"),u.fillStyle=w,u.fillRect(112,40,32,y),u.fillStyle="#5c686e",u.fillRect(16,44,224,20);for(let P of[30,60,180,210])u.fillStyle="#23282b",u.beginPath(),u.arc(P+8,40,14,0,7),u.fill();u.fillStyle="#f4f7fb",u.fillRect(16,38,224,8),u.globalCompositeOperation="source-atop",ts(u,M,y,900,.12)}),o=_n(128,256,(u,M,y)=>{let w=u.createLinearGradient(0,0,0,y);w.addColorStop(0,"rgba(190,255,190,.85)"),w.addColorStop(1,"rgba(190,255,190,.12)"),u.fillStyle=w,u.beginPath(),u.moveTo(46,0),u.lineTo(82,0),u.lineTo(128,y),u.lineTo(0,y),u.fill()}),h=_n(128,128,u=>{for(let M=0;M<26;M++){let y=K(34,94),w=K(34,94),P=u.createRadialGradient(y,w,0,y,w,34);P.addColorStop(0,"rgba(60,58,56,.22)"),P.addColorStop(1,"rgba(60,58,56,0)"),u.fillStyle=P,u.fillRect(0,0,128,128)}}),f=_n(128,128,u=>{let M=(y,w,P)=>{let D=u.createRadialGradient(54,y-5,2,64,y,w);D.addColorStop(0,"#a9713a"),D.addColorStop(.5,"#74451c"),D.addColorStop(1,"#46260c"),u.fillStyle=D,u.beginPath(),u.ellipse(64,y,w,P,0,0,7),u.fill()};M(98,52,22),M(70,38,20),M(45,25,16),u.fillStyle="#74451c",u.beginPath(),u.moveTo(48,38),u.quadraticCurveTo(60,14,76,8),u.quadraticCurveTo(74,26,82,40),u.fill(),u.fillStyle="rgba(255,225,180,.45)",u.beginPath(),u.ellipse(42,64,7,4,-.6,0,7),u.fill()}),d=_n(160,360,(u,M,y)=>{let w=u.createLinearGradient(0,0,M,y);w.addColorStop(0,"#24252b"),w.addColorStop(.35,"#0b0b0e"),w.addColorStop(1,"#050507"),u.fillStyle=w,u.fillRect(0,0,M,y),u.fillStyle="rgba(190,205,235,.35)",u.fillRect(0,0,3,y),u.fillRect(0,0,M,3),ts(u,M,y,700,.05)}),p=_n(1100,440,(u,M,y)=>{u.fillStyle="#8a6a42";for(let w of[60,M/2-12,M-84])u.fillRect(w,0,24,y);u.fillStyle="#0d1230",u.fillRect(0,0,M,y-46),u.fillStyle="#e9e6d8";for(let w=0;w<70;w++)u.beginPath(),u.arc(K(20,M-20),K(26,y*.6),K(1.5,5),0,7),u.fill();u.fillStyle="#2f64a8",u.beginPath(),u.arc(M*.77,110,62,0,7),u.fill(),u.fillStyle="#5b8f4a";for(let[w,P,D]of[[-22,-14,24],[16,18,20],[22,-30,13]])u.beginPath(),u.arc(M*.77+w,110+P,D,0,7),u.fill();u.fillStyle="#8f9096",u.beginPath(),u.moveTo(0,y-46),u.lineTo(0,285),u.quadraticCurveTo(M*.3,235,M*.55,292),u.quadraticCurveTo(M*.8,330,M,270),u.lineTo(M,y-46),u.fill(),u.fillStyle="#74757c";for(let[w,P,D]of[[150,340,46],[420,355,30],[700,350,52],[960,335,36]])u.beginPath(),u.ellipse(w,P,D,D*.35,0,0,7),u.fill();u.strokeStyle="#a5824f",u.lineWidth=16,u.strokeRect(8,8,M-16,y-62),ts(u,M,y,5e3,.09)}),m=_n(420,380,(u,M,y)=>{let w=(P,D)=>{u.save(),u.translate(8,P),u.rotate(D),u.fillStyle="#17181b",u.fillRect(0,-44,M-20,44),u.fillStyle="#e8e4d8";for(let N=0;N<5;N++)u.beginPath(),u.moveTo(20+N*82,0),u.lineTo(56+N*82,0),u.lineTo(84+N*82,-44),u.lineTo(48+N*82,-44),u.fill();u.restore()};u.fillStyle="#1b1c20",u.fillRect(8,128,M-20,y-136),w(120,-.17),w(170,0),u.fillStyle="#eeeadd",u.textAlign="center",u.font="bold 50px Georgia",u.fillText("MOON LANDING",M/2-2,238,M-50),u.font="bold 82px Georgia",u.fillText("TAKE 37",M/2-2,335,M-50),ts(u,M,y,900,.07)}),v=_n(1024,512,(u,M,y)=>{u.fillStyle="#020207",u.fillRect(0,0,M,y);for(let D=0;D<900;D++){u.fillStyle=`rgba(255,255,${200+K(55)|0},${K(.15,1)})`;let N=K(.5,1.7);u.fillRect(K(M),K(y*.86),N,N)}let w=u.createRadialGradient(590,150,8,620,180,74);w.addColorStop(0,"#bfe4ff"),w.addColorStop(.45,"#2f74c9"),w.addColorStop(.92,"#0a2350"),w.addColorStop(1,"#02040a"),u.fillStyle=w,u.beginPath(),u.arc(612,172,62,0,7),u.fill(),u.save(),u.clip(),u.fillStyle="rgba(70,140,70,.75)";for(let[D,N,B,F]of[[590,150,24,14],[612,188,15,24],[648,160,12,18]])u.beginPath(),u.ellipse(D,N,B,F,.5,0,7),u.fill();u.strokeStyle="rgba(255,255,255,.6)",u.lineWidth=5;for(let D of[130,166,206])u.beginPath(),u.moveTo(550,D),u.bezierCurveTo(590,D-14,630,D+16,676,D-6),u.stroke();u.restore(),u.fillStyle="#6d6e72",u.beginPath(),u.moveTo(0,y);let P=455;for(let D=0;D<=M;D+=16)P=Et(P+K(-7,7),425,480),u.lineTo(D,P);u.lineTo(M,y),u.fill()}),g=_n(32,32,u=>{let M=u.createRadialGradient(16,16,0,16,16,16);M.addColorStop(0,"#fff"),M.addColorStop(.35,"#ffe08a"),M.addColorStop(1,"rgba(255,140,30,0)"),u.fillStyle=M,u.fillRect(0,0,32,32)}),_=_n(64,64,u=>{for(let M=0;M<14;M++){let y=K(18,46),w=K(18,46),P=u.createRadialGradient(y,w,0,y,w,17);P.addColorStop(0,"rgba(255,255,255,.3)"),P.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=P,u.fillRect(0,0,64,64)}});for(let[u,M]of[["spark",g],["dust",_],["pylon",c],["beam",o],["smoke",h],["poop",f],["stars",v],["monolith",d],["moonset",p],["clapper",m]])this.tex[u]=Ul(M),e[u]={a:M.width/M.height,top:Array(32).fill(1)};for(let[u,M,y]of[["marker",r,0],["sign",a,0],["pole",l,0]])this.tex[u]=Ul(M),e[u]={a:M.width/M.height,top:u==="sign"?Array(32).fill(1).map((w,P)=>P>3&&P<28?.98:0):Array(32).fill(1).map((w,P)=>P>6&&P<25?1:0)};this.back=new xn,this.g.add(this.back);let T=(u,M,y,w,P,D={})=>{let N=t[u];N.wrapS=gs,N.needsUpdate=!0;let B=gr(N,{hz:D.hz??0,r:[P,1,0,0]}),F=new te(new nr(M,M,y,48,1,!0),B);return F.position.set(Ft.x,w+y/2,Ft.z),F.renderOrder=D.o,F.frustumCulled=!1,this.back.add(F),{o:F,m:B,rad:M,h:y,y:w,rep:P}};this.sky=T("sky",900,760,-60,4,{o:-1e3}),this.sky.m.transparent=!1,this.sky.m.fragmentShader=mp.replace("gl_FragColor","k=mix(k,vec3(.25,.38,.54)*tint,smoothstep(.76,.97,u.y));gl_FragColor");let I=new te(new nr(60,900,620,48,6,!0),new Le({side:2,depthWrite:!1,uniforms:this.sky.m.uniforms,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 tint,day;varying vec2 u;void main(){gl_FragColor=vec4(mix(vec3(.25,.38,.54),vec3(.15,.26,.43),smoothstep(0.,.7,u.y))*tint*day,1.);}"}));I.position.set(Ft.x,1010,Ft.z),I.renderOrder=-1001,I.frustumCulled=!1,this.back.add(I);let E=(u,M,y,w,P,D)=>[0,1].map(N=>{let B=T("mountain",u,M,y,w,{o:P+N,hz:D});return B.name="",B.o.visible=!1,B});this.far=E(600,150,-12,4,-900,0),this.near=E(150,17,-2.2,9,-400,.0012),this.mix=1,this.sky.m.uniforms.crisp.value=0;let R=t.grass;R.wrapS=R.wrapT=Zs,R.minFilter=Li,R.anisotropy=8,R.generateMipmaps=!0,R.needsUpdate=!0,this.gm=new Le({uniforms:{m:{value:R},s:{value:0},now:Nl,day:es,hc:Ol,gk:{value:new O(-9e3,0,0)},pa:{value:[0,1,2,3].map(()=>new O(9e3,9e3,0))}},vertexShader:"varying vec3 w;void main(){w=vec3(position.x,0.,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D m;uniform float s,now;uniform vec3 day,hc,gk;uniform vec3 pa[4];varying vec3 w;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      vec3 sea(vec2 p,float d,vec3 lo){float r1=n(vec2(p.x*.5+now*.35,p.y*2.2))+.5*n(vec2(p.x*1.4-now*.5,p.y*5.));float fr=pow(1.-clamp(normalize(cameraPosition-w).y,0.,1.),2.2);vec3 b=mix(lo,vec3(.60,.70,.80),clamp(fr*.75+(r1-.75)*.38,0.,1.));return b+vec3(1.,.95,.8)*smoothstep(1.1,1.3,r1)*.45*smoothstep(14.,40.,d);}
      vec3 base(float k,vec2 p,float d){vec3 g=vec3(0.);
        if(k<.5||(k>3.5&&k<4.5)||(k>5.5&&k<6.5)||(k>7.5&&k<8.5)){g=texture2D(m,p*.42).rgb*.55+texture2D(m,p.yx*.071).rgb*.5;float q=n(p*.09);g*=mix(vec3(1.18,1.1,.82),vec3(.86,1.,.8),q);g=mix(g,vec3(.62,.58,.38),smoothstep(12.,60.,d)*.45*n(p*.02+3.));}
        if(k<.5)return g;
        if(k<1.5){float q=n(p*.35)*.6+n(p*1.7)*.3+n(vec2(p.x*7.,p.y*1.2))*.1;return mix(vec3(.60,.70,.86),vec3(.99,1.,1.02),smoothstep(.15,.75,q))+step(.985,h(floor(p*22.)))*.25*smoothstep(16.,5.,d);}
        if(k<2.5){float q=n(p*.5);vec3 c=mix(vec3(.62,.35,.22),vec3(.83,.55,.37),q)*(.78+.3*n(p*6.)+.1*n(p*21.));return mix(c,vec3(.36,.36,.20),smoothstep(.72,.8,n(p*.9+4.))*.6);}
        if(k<3.5){vec2 f=abs(fract(p/3.)-.5);return vec3(.47,.465,.46)*(.82+.25*n(p*2.)+.12*n(p*13.))*(1.-.35*smoothstep(.487,.497,max(f.x,f.y)));}
        if(k<4.5){g*=vec3(1.25,1.02,.62);g=mix(g,vec3(.80,.69,.50)*(.85+.25*n(p*4.)),smoothstep(9.,10.5,w.x+n(p*.4)*2.));float e=w.x+n(vec2(p.x,p.y*.25+now*.1))*3.;g=mix(g,sea(p,d,vec3(.03,.20,.25)),smoothstep(15.,15.6,e));return mix(g,vec3(.96,.98,1.),smoothstep(.75,0.,abs(e-15.6-.8*sin(now*.7+p.y*.05)))*.85);}
        if(k<5.5){float q=n(vec2(p.x*.25,p.y*.09)),rp=sin(p.x*7.+n(p*.7)*7.)*.5+.5;return mix(vec3(.78,.60,.36),vec3(.97,.82,.56),q)*(.9+.09*rp*smoothstep(26.,6.,d)+.1*n(p*9.));}
        if(k<6.5){float r=floor(w.x/2.2),c=mod(r,5.),f=abs(fract(w.x/2.2)-.5);vec3 t=c<1.?vec3(.86,.10,.13):c<2.?vec3(.98,.78,.10):c<3.?vec3(.95,.38,.62):c<4.?vec3(.97,.93,.88):vec3(.46,.16,.60);float dots=mix(n(p*vec2(9.,9.)),.62,smoothstep(8.,40.,d));t=mix(vec3(.17,.33,.09),t,smoothstep(.36,.5,dots))*(.75+.4*n(p*15.));t=mix(t,g*.8,smoothstep(.36,.42,f));return mix(g,t,smoothstep(6.7,7.1,w.x));}
        if(k<7.5){vec2 q=p*3.2;q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5);float c=h(floor(q));return vec3(.46,.45,.45)*(.72+.4*c)*(1.-.5*smoothstep(.36,.48,max(f.x,f.y))*smoothstep(22.,8.,d));}
        if(k<8.5)return g*vec3(1.35,1.16,.74)+vec3(.05,.035,.01);
        if(k>9.5){float q=n(p*.5),rim=8.7+(n(p*.2)-.5)*2.4+(n(p*1.4)-.5)*.6,e=rim-p.x;if(e<0.)discard;vec3 c=mix(vec3(.60,.35,.23),vec3(.83,.57,.39),q)*(.78+.3*n(p*6.)+.1*n(p*21.));c=mix(vec3(.86,.70,.53)*(.62+.5*n(p*vec2(5.,2.))),c,smoothstep(.1,1.1,e+.5*(n(p*2.)-.5)));return c*(.55+.45*smoothstep(0.,.16,e));}
        float q=n(p*.6),cr=smoothstep(.12,.0,abs(n(p*.23)-.62))*.35;return vec3(.50,.50,.51)*(.62+.45*q+.18*n(p*5.))*(1.-cr)+step(.8,n(p*.23))*-.06;}
      void main(){float d=length(w-cameraPosition);vec2 p=vec2(w.x,w.z-s);float gj=(n(p*.35)-.5)*9.;vec3 g=w.z+gj>gk.x?base(gk.y,p,d):base(gk.z,p,d);
      float x=w.x+.25*(n(p*1.5)-.5);float e=smoothstep(3.7,3.3,x)*smoothstep(-6.4,-6.,x);vec3 a=vec3(.36,.355,.35)*(.86+.22*n(p*9.)+.12*n(vec2(p.x*3.,p.y*.2)));vec3 a0=a;a=mix(a,vec3(.52,.49,.44),smoothstep(2.1,3.4,w.x)*.7);
      a=mix(a,vec3(.86,.85,.8),smoothstep(.07,.05,abs(w.x-1.75))*.85);a=mix(a,vec3(.86,.68,.2),smoothstep(.07,.05,abs(w.x+2.))*step(.55,fract(p.y/9.)));
      for(int i=0;i<4;i++){vec3 q=pa[i];if(q.z<.5)continue;float t=q.z>2.5?.4:2.5,j=(n(p*1.3)-.5)*t,o=smoothstep(q.x+.4,q.x-.4,w.z+j)*smoothstep(q.y-.4,q.y+.4,w.z+j);if(o<=0.)continue;vec3 b;
        if(q.z<1.5){b=mix(vec3(.47,.36,.25),vec3(.62,.51,.37),n(p*.8))*(.8+.35*n(p*7.));b=mix(b,g,smoothstep(.62,.8,n(p*.35+9.)));o*=smoothstep(26.,16.,w.x+j*2.);} // dug-up dirt
        else if(q.z<2.5){float r=abs(fract(w.x/.76)-.5);b=mix(vec3(.24,.19,.12),vec3(.17,.23,.07),smoothstep(.1,.4,r+.2*n(p*6.)))*(.8+.4*n(p*5.));o*=smoothstep(4.9,5.6,w.x+j*.3);} // corn rows
        else if(q.z<3.5){float k=smoothstep(4.24,4.2,w.x);vec2 sl=abs(fract(vec2((w.x-4.2)/1.5,p.y/1.5))-.5);b=vec3(.66,.64,.6)*(.86+.2*n(p*5.)+.1*n(p*17.));b*=mix(1.-.4*smoothstep(.485,.497,max(sl.x,sl.y)),1.12,k);b*=1.-.45*smoothstep(4.0,3.9,w.x);o*=smoothstep(3.84,3.88,w.x)*smoothstep(7.05,7.,w.x);} // kerb and pavement
        else if(q.z<4.5){b=mix(vec3(.60,.585,.55)*(.84+.2*n(p*4.)+.1*n(p*15.)),sea(p,d,vec3(.10,.17,.15)),smoothstep(4.9,4.95,w.x));o*=smoothstep(3.2,3.25,w.x);} // river
        else{float ed=5.2*max(smoothstep(q.y+44.,q.y+4.,w.z),smoothstep(q.x-24.,q.x-2.,w.z));b=a0;b=mix(b,vec3(.86,.85,.8),smoothstep(.07,.05,abs(w.x-3.9))*step(.6,fract(p.y/9.))*step(ed,2.)*.85);b=mix(b,vec3(.86,.85,.8),smoothstep(.07,.05,abs(w.x-7.7+ed))*.85);o*=smoothstep(2.1,2.2,w.x)*smoothstep(8.6-ed,8.5-ed,w.x);} // a second lane, which narrows away where it starts and ends
        g=mix(g,b,o);if(q.z>2.5)e*=1.-o;}
      vec3 c=mix(g,a,e);c*=vec3(1.07,1.02,.9)*(.9+.2*n(w.xz*vec2(.02,.02)+vec2(0.,-s*.02)));gl_FragColor=vec4(mix(c,hc,1.-exp(-d*.0045))*day,1.);}`});let A=new te(new Je(900,900),this.gm);A.rotation.x=-Math.PI/2,A.renderOrder=-800,this.g.add(A),this.plane=new Je(1,1),this.plane.translate(0,.5,0),this.tunM=Ny(),this.wireM=new Le({vertexShader:"varying float d;void main(){vec4 p=modelViewMatrix*vec4(position,1.);d=length(p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float d;void main(){gl_FragColor=vec4(mix(vec3(.13),vec3(.8,.84,.86),.12),.95);}",transparent:!0,depthWrite:!1,side:2});{let M=new Float32Array(1260);for(let w=0;w<420*3;w++)M[w]=Math.random();let y=new Ne;y.setAttribute("position",new he(M,3)),this.fall=new qr(y,new Le({transparent:!0,depthWrite:!1,uniforms:{now:Nl,s:{value:0},c:{value:new O(1,1,1)},a:{value:0},day:es},vertexShader:"uniform float now,s;varying float f;void main(){vec3 q=position;float k=.6+position.x;q.x=1.3+q.x*q.x*16.;q.y=mod(position.y*7.-now*.9*k,7.)-1.;q.z=mod(position.z*34.+s+sin(now+position.y*40.)*.4,34.)-27.;vec4 p=modelViewMatrix*vec4(q,1.);f=smoothstep(26.,14.,-p.z);gl_PointSize=clamp(46./-p.z,1.5,16.)*(.6+position.z*.7);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 c,day;uniform float a;varying float f;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c*day,a*f*smoothstep(.5,.2,r)*.85);}"})),this.fall.frustumCulled=!1,this.fall.renderOrder=3,this.fall.visible=!1,this.g.add(this.fall)}for(let u of["tree","left","big","pole","rail","ob","bill","sea","wire","car","row"])this.next[u]=-20;this.next.car=0,this.zones=[],this.streets=[],this.next.big=45,this.next.bill=260,this.road=[],this.bounds=[],this.tunnels=[],this.place=Ue[0],this.cur=null,this.mirror=!1,this.cb=0,this.onPlace=()=>{},this.horizon(Ue[0],!0)}ready(t){return(Ue[t].need||[]).every(e=>!this.late.has(e))}horizon(t,e){for(let[n,s]of[["far",this.far],["near",this.near]]){s.reverse();let r=s[1],a=s[0],l=t.dark&&n==="far"?"stars":t[n];if(r.name=l,r.o.renderOrder=(n==="far"?-900:-400)+1,a.o.renderOrder=r.o.renderOrder-1,l&&this.tex[l]){let c=this.tex[l],o=n==="far",h={mountain:[1,0,4],hills:[1,0,9],stars:[1.3,4.4,2],n_city:[.4,1,9],n_paris:[.36,1,9],n_japan:[.45,.75,14],n_snow:[.7,.9,10],n_sav:[.62,1,9],p_paris:[1,.75,4],p_pyr:[1,1.7,5],p_dutch:[1,1.2,7],p_mesa:[1,1.5,4],p_city:[1,1.1,5],p_canyon:[1,1,5],p_jungle:[1,.5,5]}[l]||[1,1,4],f=r.rad*h[0],d=h[1]&&l!=="stars"?2*Math.PI*f/h[2]/this.cuts[l].a*h[1]:r.h*(h[1]||1);c.wrapS=gs,r.m.uniforms.m.value=c,r.rep=h[2],r.m.uniforms.r.value[0]=h[2],r.o.scale.set(h[0],d/r.h,h[0]),r.o.position.y=(l==="mountain"||l==="stars"?r.y:o?-3:l==="hills"?r.y:-.4)+d/2,l==="p_canyon"&&(r.o.position.y=Ft.y-d/2),r.r1=r.rad*h[0]}r.on=!!l}if(this.mix=e?1:0,e)for(let n of[this.far,this.near])n[0].on=!1}lineX(t){return t?t.o.lane?8.2:t.line==="none"?6.3:up[t.line][1]:4.4}at(t){for(let e of this.road)if(t<e.b)return e;return this.road[this.road.length-1]}extend(){for(;!this.road.length||this.road[this.road.length-1].b<this.dist+300;){let t=this.road[this.road.length-1],e=t?t.pi:0,n=t?t.k+1:0,s=t?t.b:-60;if(n>=Ue[e].road.length){n=0;let d=(e+1)%Ue.length;if(this.ready(d)&&!(this.stay>0)){let p=Ue[d];e=d,this.bounds.push({s,pi:d}),p.tunnel&&this.tunnels.push({a:s-52,b:s+52,put:0})}}let[r,a,l,c={}]=Ue[e].road[n],o=s+a;n||(Ue[e].qi=0);let h={a:s,b:o,line:r,obs:l||[],o:c,pi:e,p:Ue[e],k:n,bag:[]};this.road.push(h);let f=c.lane?5:c.k;f&&this.zones.push({a:s,b:o,k:f})}for(;this.road[0].b<this.dist-90;)this.road.shift()}jump(t){this.road=[{a:this.dist-200,b:this.dist+1,line:"none",obs:[],o:{},pi:t,p:Ue[t],k:-1,bag:[]}],this.zones=[],this.bounds=[{s:this.dist,pi:t}],this.tunnels=[];for(let e of this.items)e.s=-1e5;for(let e in this.next)this.next[e]=this.dist-20;this.next.car=0,this.next.bill=this.dist+40,this.snap=!0}add(t,e,n,s={}){let r=this.cuts[t];if(!r)return null;let a=tn[t]||{},l=s.H||a.H*(s.sc||1),c=s.W||l*r.a,o=gr(this.tex[t]);o.uniforms.r.value=s.flip?[-1,1,1,0]:[1,1,0,0];let h=this.plane;if(r.d!==void 0){let m=this.cuts.depth?.n||8,v=o.uniforms;h=this.relief,v.dr.value=[.96/m,.96/m,(r.d%m+.02)/m,1-((r.d/m|0)+.98)/m],v.rel.value=Math.min(c,l)*(r.rel||.42),v.asp.value=r.a,a.k==="soft"&&(v.sway.value=.012)}let f=new te(h,o);f.scale.set(c,l,1),f.renderOrder=-Math.abs(e)*4+(s.top||0),this.g.add(f),s.tint&&o.uniforms.tint.value.set(...s.tint),s.text&&this.mirror&&(o.uniforms.r.value=[-1,1,1,0]);let d;Math.abs(e)<48&&(d=new te(this.flatG,s.line?this.shS:this.shM),d.scale.set(s.line?1:Math.max(c,l*.4)*(a.k==="soft"?.72:.5)+.3,1,c*(s.line?1:1.12)),d.renderOrder=-Math.abs(e)*4-.5,this.g.add(d));let p={name:t,X:e,s:n,H:l,W:c,y:s.y||0,D:a,mesh:f,m:o,flat:s.flat,sh:d,flip:s.flip,top:r.top,touched:0,n:a.n,vs:s.vs||0,age:0,text:s.text||t==="sign"};return t==="sign"&&this.mirror&&(o.uniforms.r.value=[-1,1,1,0]),f.position.set(e,p.y,-n),this.items.push(p),p}topAt(t,e){let n=(e-(t.z-t.W/2))/t.W;if(n<0||n>1)return null;t.flip&&(n=1-n);let s=n*31,r=s|0,a=t.top,l=a[r],c=a[Math.min(31,r+1)];return t.y+t.H*(l+(c-l)*(s-r))}wire(t,e,n,s,r=1,a=0){let c=new Float32Array(270),o=[],h=0;for(let p=0;p<3;p++)for(let m=0;m<=14;m++){let v=m/14,g=s-p*.02-r*4*v*(1-v)*(1+p*.12),_=(p-1)*(n<13?.12:.5);for(let T of[-.022,.022])c[h++]=_,c[h++]=g+T,c[h++]=-(v*e);if(m<14){let T=p*15*2+m*2;o.push(T,T+1,T+2,T+1,T+3,T+2)}}let f=new Ne;f.setAttribute("position",new he(c,3)),f.setAttribute("uv",new he(new Float32Array(c.length/3*2),2)),f.setIndex(o);let d=new te(f,this.wireM);d.frustumCulled=!1,d.renderOrder=-n*4+1,this.g.add(d),this.items.push({name:"wire",X:n,s:t,len:e,y:s,sag:r,near:a,mesh:d,D:{},W:e*2,H:1,own:1,vs:0,age:0})}nearWire(t,e){let n=dp[0],s=Ft.y+dp[1]*(n-Ft.x),r=15,a=3;for(let l=0;l<a;l++)this.wire(t+l*r,r,n,s,e?.05:.12,e?"ski lift":"power line");for(let l=0;l<=a;l++)this.add(e?"pylon":"pole",n+.1,t+l*r,{H:s+(e?.25:.3)});if(e)for(let l=0;l<5;l++)this.add(l===2?"gondola":"chair",n+.05,t+4+l*9,{y:s-2.15,vs:1.2});this.next.wire=t+r*a+30}board(t){if(this.tex["b:"+t])return"b:"+t;let[e,n=""]=t.split("|"),s=e==="CRACKER BARREL",r=_n(704,400,(a,l,c)=>{a.fillStyle="#5b5148";for(let p of[110,343,576])a.fillRect(p,200,18,200);a.fillStyle="#e8e2d2",a.fillRect(4,6,696,222),a.fillStyle=s?"#c98a24":Rn(["#1d4f8a","#a32420","#24603a","#e9e2c8","#5b2a78"]);let o=a.fillStyle==="#e9e2c8";if(a.fillRect(12,14,680,206),s){a.fillStyle="#7a4a16",a.beginPath(),a.ellipse(620,118,46,70,0,0,7),a.fill(),a.fillStyle="#3d230a";for(let p of[68,116,162])a.fillRect(574,p,92,7)}a.textAlign="center";let h=s?290:352,f=s?530:640,d=(p,m,v)=>{a.font=`900 ${v}px Georgia,serif`;let g=a.measureText(p).width;g>f&&(a.font=`900 ${v*f/g|0}px Georgia,serif`),a.fillText(p,h,m)};a.fillStyle=o?"#25201a":s?"#3d1f08":"#fff",d(e,118,74),a.fillStyle=o?"#a32420":s?"#fff6da":"#ffd95c",d(n,186,46),a.fillStyle="#b9b0a0",a.fillRect(0,236,l,5),a.fillStyle="#6d6457",a.fillRect(0,241,l,9),a.fillStyle="#3f382f";for(let p=8;p<l;p+=14)a.fillRect(p,243,5,5);for(let p of[60,235,460,640])a.fillRect(p,250,6,16),a.fillRect(p-14,262,34,5);a.globalCompositeOperation="source-atop",ts(a,l,c,2200,.12)});return this.tex["b:"+t]=Ul(r),this.cuts["b:"+t]={a:r.width/r.height,top:Array(32).fill(.985)},tn["b:"+t]=tn.bill,"b:"+t}car(t){let e=this.next,n=t.o.lane,s=n<0?-2.9:n>0?3.1:18,r;e.train>0?(r="bullet",e.train--):(t.bag.length||(t.bag=t.o.cars.slice()),r=t.bag.shift());let a=r==="baguettecar"?"deux":r;if(this.late.has(a))return;let l=tn[a].H*this.cuts[a].a,c=this.lastCar,o=c&&!c.gone&&c.mesh.parent?c.s:null,h=r==="bullet"&&e.train<3?-.05:K(5,9),f;if(n<0){let d=Math.max(this.dist+40+l/2,o===null?0:o+c.W/2+l/2+h);if(d>this.dist+95||d>t.b-50)return this.next.car=.5;f=this.add(a,Fi,d,{flat:1,vs:this.v+s})}else{let d=Math.min(this.dist-17-l/2,o===null?1e9:o-c.W/2-l/2-h);if(d<this.dist-60||d<t.a+12)return this.next.car=.5;f=this.add(a,Fi,d,{flat:1,vs:this.v+s})}if(f.rel=s,f.keep=1,f.end=t.b,this.lastCar=f,r==="baguettecar"&&!this.late.has("baguette")){let d=this.add("baguette",Fi-.02,f.s,{flat:1,vs:this.v+s,H:.55,y:1.5,top:1});d.rel=s,d.keep=1,d.end=t.b}this.next.car=r==="bullet"&&e.train?0:1.2}spawn(t){let e=this.dist,n=this.next,s=this.phase;for(this.extend();n.tree<e+150;){let a=this.at(n.tree),l=a.p,c=l.tree.filter(h=>!this.late.has(h)),o=this.tunnels.some(h=>n.tree>h.a-4&&n.tree<h.b+4);if(c.length&&!o&&!a.o.town&&a.o.k!==4){let h=Rn(c),f=h==="bush"||h==="rock"||h==="cactus",d=l.rim?K(6.7,7.4):l.id==="coast"?K(8.8,9.6):l.id==="end"?K(26,40):a.line==="corn"?K(22,36):f?K(10,16):K(13,38),p=K(.75,1.2);this.add(h,d,n.tree,{H:h==="rock"?K(.5,1.4):h==="cactus"?l.rim?K(1,1.7):K(2,4):l.rim?K(.5,.9):l.id==="coast"?K(8,11):tn[h].H*p,bg:1,flip:Math.random()<.5,tint:l.frost?[1.5,1.62,1.8]:l.grey?[.55,.55,.58]:h==="rock"&&l.tint?l.tint:void 0}).bg=1}n.tree+=K(6,16)*(l.id==="coast"?1.6:l.g===2||l.g===8||l.g===9?1.5:1.1)}for(;n.left<e+150;)t&&this.add(Rn(["oak","pine","oak2","birch"]),-K(11,40),n.left,{sc:K(.7,1.2)}),n.left+=K(5,13);for(;n.big<e+150;){let a=this.at(n.big),l=a.p,c=a.o.town,o=(c?this.streets.length?this.streets:this.streets=c.slice():l.big).filter(f=>!this.late.has(f));if(this.tunnels.some(f=>n.big>f.a-14&&n.big<f.b+14)||!o.length||a.o.k===4){n.big+=25;continue}let h=l.seq&&!c?o[(l.qi=(l.qi||0)+1)%o.length?(l.qi-1)%o.length:o.length-1]:Rn(o);if(c){this.streets=this.streets.filter(d=>d!==h);let f=tn[h].H*(this.cuts[h]?.a||1);this.add(h,14.5,n.big+f/2,{flat:1}),n.big+=f+K(1.5,7)}else{let f=tn[h].x?tn[h].x*K(1,1.12):K(30,44)+(h==="watertower"?25:0);this.add(h,f,n.big+(h==="rushmore"?95:0),{flip:Math.random()<.5&&h!=="cafe"&&h!=="rushmore",tint:l.grey&&h==="rock"?[.55,.55,.58]:void 0}),n.big+=h==="eiffel"?330:h==="rushmore"?25:h==="giza"||h==="maya"?62:l.id==="farm"?K(55,100):K(28,60),this.at(n.big).o.town&&!a.o.town&&(n.big=a.b+6)}}for(;n.row<e+150;){let a=this.at(n.row).p,l=a.row;if(!l||this.late.has(l)){n.row+=12;continue}let c=10.5,o=c*this.cuts[l].a;this.add(l,27,n.row+o/2,{H:c,W:o+.1,flat:1,flip:this.rowF=!this.rowF}).bg=1,n.row+=o}for(;n.sea<e+150;){let a=this.at(n.sea),l=(a.p.sea||[]).filter(c=>!this.late.has(c));if(l.length){let c=Rn(l);c==="light"&&(n.sea<(this.lit||0)?c="sail":this.lit=n.sea+700),this.add(c,c==="light"?80:c==="whale"?K(38,55):K(45,90),n.sea,{y:c==="whale"?-9:-.5}).sea=K(6)}n.sea+=K(28,60)}for(;n.bill<e+120;){let a=this.at(n.bill),l=a.p;if(!a.o.town&&a.o.k!==4&&!(l.id==="coast"&&!1)&&!this.tunnels.some(c=>n.bill>c.a-8&&n.bill<c.b+8)){l.bi=(l.bi||0)+1;let c=Math.random()<.1?Rn(Qh):l.bi%3===2||!l.bill.length?"CRACKER BARREL|"+l.cb:l.bill[(l.bi-(l.bi/3|0))%l.bill.length];this.add(this.board(c),l.rim?7.3:tn.bill.x,n.bill,{flat:1,text:1,H:l.rim?3.6:0})}n.bill+=K(65,100)*(l.id==="rushmore"?1.8:1)}for(;n.pole<e+150;){let a=this.at(n.pole).p,l=this.poleN=((this.poleN??-1)+1)%6;["farm","climb","rushmore","desert","mexico"].includes(a.id)&&l<3&&(this.add("pole",27,n.pole,{H:7.9}),l<2&&this.wire(n.pole,38,27,7.52,.8),l<2&&(this.items[this.items.length-1].near="power line")),n.pole+=38}for(let a of this.tunnels)if(!a.put&&a.a<e+150){a.put=1;let l=a.b-a.a,c=new te(this.plane,this.tunM);c.scale.set(l,9,1),c.rotation.y=-Math.PI/2,c.renderOrder=-7.5*4-1,c.frustumCulled=!1,this.g.add(c),this.items.push({name:"tunnel",X:7.5,s:(a.a+a.b)/2,W:l,H:9,mesh:c,D:{},own:1,vs:0,age:0,y0:0,keepGeo:1})}for(;n.rail<e+75;){let a=this.at(n.rail);if(a.line==="none"){n.rail=Math.max(n.rail+1,Math.min(a.b,e+75));continue}let[l,c,o,h,f]=up[a.line],d=a.o.lane?8.2:c;if(this.late.has(l)){n.rail+=h;continue}if(a.line==="corn"){for(let[p,m]of[[1.1,1.62],[2,1.72],[3.2,1.8],[5.2,1.9]]){let v=this.add("corn",4.4+p,n.rail+1.6+K(-.3,.3),{H:m*K(.95,1.05),W:3.5,flat:1,line:p<2?1:0,flip:Math.random()<.5});p<2&&(v.line="corn")}n.rail+=3.1;continue}this.add(l,d,n.rail+h/2,{H:o,W:h,flat:1,line:1,tint:a.p.tint}).line=f,n.rail+=h-.02}for(t&&(n.ob=e+80);n.ob<e+72;){let a=this.at(n.ob);if(a.o.w&&!a.done&&(a.done=1,this.scene(a)),a.o.w||!a.obs.length||this.tunnels.some(m=>n.ob>m.a&&n.ob<m.b)){n.ob+=6;continue}if(a.bag.length||(a.bag=a.obs.filter(m=>!this.late.has(m))),!a.bag.length){n.ob+=10;continue}let l=Math.random()*Math.min(3,a.bag.length)|0;if(this.lastHit){let m=a.bag.findIndex(v=>tn[v].k==="ride");m>=0&&(l=m)}let c=a.bag.splice(l,1)[0];this.lastHit=tn[c].k==="hit";let o=tn[c].k==="ride",h=this.lineX(a),f=this.cuts[c],d=tn[c].H*f.a/2,p=this.add(c,o?Math.max(h+(a.line==="none"?.3:1.2),5.9):a.line==="picket"?5.3:h+(a.line==="none"?0:.22),n.ob+d,{flat:o&&c!=="hay",y:0});p.ob=1,o&&n.ob>n.wire&&(a.o.wires||a.o.lift)&&Math.random()<.8&&n.ob+50<a.b&&this.nearWire(n.ob+d*.4,a.o.lift&&!this.late.has("chair")),n.ob+=p.W+(s<1?K(24,40):s<3?K(20,30):K(16,26))}if(s>=4&&!t&&e>(n.pw||=e+60)&&!this.busy){this.pwBag?.length||(this.pwBag=["soda","mixcd","stickyhand","soda","mixcd","goldstar"].sort(()=>Math.random()-.5));let a=this.pwBag.pop();this.late.has(a)||this.power(a),n.pw=e+K(190,300)}let r=this.at(e);!t&&r.o.cars&&!this.tunnels.some(a=>e>a.a-30&&e<a.b)&&e<r.b-60&&(n.car-=this.dtt,n.car<=0&&this.car(r))}power(t,e=80){let n=this.dist,s=this.items.filter(p=>p.name==="wire"&&p.near&&p.s>n+40&&p.s+p.len<n+145),r=s.length&&Math.random()<.75?Rn(s):null,a=r?r.X:5.1,l=r?r.s+r.len*.5:n+e,c=a-Ft.x,o=K(.2,.4),h=c*.21,f=r?r.y-r.sag-h*.12:Ft.y+o*c-h/2,d=this.add(t,a,l,{flat:1,H:h,y:f,top:3,vs:r?0:4.5});return d&&(d.y0=f,d.sh&&(this.g.remove(d.sh),d.sh=null)),d}ufo(){if(this.late.has("ufo"))return 0;let t=this.dist+62,e=this.v*.72,n=24;this.add("beam",n+.1,t,{H:9,W:5,vs:e,flat:1}),this.add("ufo",n,t,{y:8.4,vs:e,flat:1});let s=this.add("cow",n-.1,t,{vs:e,flat:1});for(let r of this.items.slice(-3))r.bg=1;return s.rise=1,1}pig(){if(!this.cuts.pig||this.late.has("pig"))return;let t=this.add("pig",20,this.dist+80,{y:8,vs:this.v*.5,flat:1});t.bg=1,t.sea=void 0,t.fly=1}scene(t){let e=(n,s,r={})=>this.late.has(n)?null:this.add(n,r.X||6.35,t.a+s,{flat:tn[n].k==="ride",...r});if(t.o.w==="wreck"){for(let s=0;s<4;s++)e("cone",14+s*3.5,{X:5.6+s*.2});e("police",34);let n=e("wreckcar",47);n&&(n.smoke=1);for(let s=0;s<16;s++)e("duck",53+s*1.7+K(-.4,.4),{X:6.3+K(-.25,.4),sc:K(.8,1.25),flip:s%2});e("tipped",73,{X:6.8});for(let s=0;s<12;s++)e("duck",80+s*1.6,{X:6.3+K(-.25,.4),sc:K(.8,1.3),flip:s%2});e("police",106),this.wreckAt=t.a+40}if(t.o.w==="pipes"&&this.onPipes?.(t.a+34),t.o.w==="set"&&(e("filmlight",32,{X:8.6}),e("moonset",38,{X:13}),e("astro",36.5,{X:10.5}),e("astro",39.5,{X:11,flip:1}),e("clapper",42.5,{X:7.6,text:1,flat:1}),e("filmcrew",46,{X:8.8}),e("dirchair",49,{X:8.6}),this.setAt=t.a+40),t.o.w==="end"){let n=e("store2",92,{X:17,H:6.5});this.add(this.board("CRACKER BARREL|YOU MADE IT"),12.5,t.a+72,{flat:1,text:1}),this.endAt=t.a+92}}update(t,e){this.dtt=t,this.dist+=this.v*t,Nl.value+=t,this.gm.uniforms.s.value=this.dist%4e3,this.zones=this.zones.filter(o=>o.b>this.dist-90),this.gm.uniforms.pa.value.forEach((o,h)=>{let f=this.zones[h];f?o.set(this.dist-f.a,this.dist-f.b,f.k):o.z=0}),this.spawn(e);let n=this.dist;for(;this.bounds.length&&this.bounds[0].s<=n;){let o=this.bounds.shift(),h=Ue[o.pi];this.old=this.place,this.place=h,this.lastS=o.s,this.horizon(h,h.tunnel||this.snap),this.onPlace(h,this.snap),this.snap&&(this.tiltNow=1),this.snap=!1}let s=this.bounds[0],r=this.gm.uniforms.gk.value;s&&s.s-n<170?r.set(n-s.s,this.place.g,Ue[s.pi].g):this.old&&n-this.lastS<60?r.set(n-this.lastS,this.old.g,this.place.g):r.set(-9e3,this.place.g,this.place.g),this.tunnels=this.tunnels.filter(o=>o.b>n-60),this.dark=this.tunnels.some(o=>n>o.a+8&&n<o.b-4),this.mix=Math.min(1,this.mix+t/6);for(let o of[this.far,this.near])o.forEach((h,f)=>{let d=f?this.mix:1;h.o.visible=h.on&&d>.01,h.m.uniforms.fade.value=f?d:o[1].on?1:1-this.mix,h.m.uniforms.r.value[2]=o===this.far?-n/9e3%2:-n*h.rep/(2*Math.PI*(h.r1||h.rad))%2,!f&&this.mix>=1&&(h.on=!1)});this.sky.m.uniforms.r.value[2]=n/6e4;let a=this.place.tilt||0;this.tilt=qt(this.tilt||0,a,1-Math.exp(-t*.5)),this.tiltNow&&(this.tilt=a,this.level=this.place.rim?1:0,this.tiltNow=0),this.level=qt(this.level||0,this.place.rim?1:0,1-Math.exp(-t*.9));let l=(o,h)=>{let f=Math.cos(h),d=Math.sin(h);o.rotation.x=h,o.position.set(0,Ft.y-(Ft.y*f-Ft.z*d),Ft.z-(Ft.z*f+Ft.y*d))};l(this.g,this.tilt),l(this.back,-this.tilt*this.level);{let o=this.fall.material.uniforms,h=this.place.fall&&!this.dark;o.a.value=qt(o.a.value,h?1:0,1-Math.exp(-t*1.2)),this.fall.visible=o.a.value>.02,o.s.value=n,h&&o.c.value.set(...this.place.fall==="petal"?[1,.72,.82]:[1.05,1.07,1.1])}let c=this.v*.011;this.items=this.items.filter(o=>{if(o.end){let p=o.end-o.s;p<46&&(o.vs+=((o.s-this.dist>5?this.v+10:this.v-8)-o.vs)*Math.min(1,t*2.5),o.X=Fi-5.2*(1-Et((p-4)/40)))}o.s+=o.vs*t,o.age+=t,o.z=this.dist-o.s;let h=o.mesh,f=h.position;if(o.sea!==void 0&&(o.y=o.name==="whale"?-9+8.5*Math.max(0,Math.sin(o.age*.55+o.sea)):-.5+Math.sin(o.age+o.sea)*.15),o.D.pw&&(o.y=o.y0+Math.sin(o.age*2.6)*o.H*.05,h.rotation.z=Math.sin(o.age*1.9)*.16),o.rise&&(o.y=1+o.age*1.1%6,h.rotation.z=Math.sin(o.age*2)*.5),o.fly&&(o.y=8+Math.sin(o.age*2.2)*.7,h.rotation.z=Math.sin(o.age*2.2+1)*.12),o.D.wig&&!o.br&&(h.rotation.z=Math.sin(o.age*7)*.22),o.smoke&&Math.random()<t*7&&this.puff(o.X,o.H,o.z+K(-.8,.4)),o.br){let p=o.br;p.t+=t,p.vy-=9*t,p.x+=p.vx*t,p.y=Math.max(p.y+p.vy*t,p.lie?0:-3),p.r+=p.vr*t,p.lie&&Math.abs(p.r)>1.5&&(p.r=Math.sign(p.r)*1.5,p.vr*=-.25),f.set(o.X+p.t*.5,o.y+p.y,o.z+p.x),h.rotation.z=p.r}else f.set(o.X,o.y,o.z);if(o.own)f.y=0,o.name==="tunnel"&&f.set(o.X,0,o.z);else{{let p=Math.atan2(Ft.x-o.X,Ft.z-o.z);h.rotation.y=o.flat?-Math.PI/2:o.X<0?p:-Math.PI/2+Et(p+Math.PI/2,-1.2,1.2)*(o.m.uniforms.rel.value?.55:1)}o.sh&&(o.sh.position.set(o.X-(o.flat?.25:o.H*.06),.015,o.z),o.sh.visible=!o.br),o.shake>0&&(o.shake-=t,h.rotation.z=Math.sin(o.shake*60)*o.shake*.25),o.m.uniforms.b.value=!o.D.pw&&o.X<12&&o.z>-14&&!o.text?(o.keep?Math.abs(o.rel)*.011:c)/o.W*(o.X<8?1:.5):0,o.m.uniforms.fade.value=o.keep?Et(o.age*1.4):Et((o.X>120?270+o.z:o.X<0||o.X>9?148+o.z:72+o.z)/12)}let d=o.z-o.W/2>26+Math.abs(o.X)*.5||o.br?.t>3;return d&&(this.g.remove(h),o.sh&&this.g.remove(o.sh),o.gone=1,o.own?o.keepGeo||h.geometry.dispose():o.m.dispose()),!d}),this.fx=this.fx.filter(o=>{o.t+=t,o.vy-=o.gv*t;let h=o.o.position;return h.x+=o.vx*t,h.y+=o.vy*t,h.z+=(o.vz+this.v)*t,o.o.rotation.z+=o.vr*t,o.m.uniforms.fade.value=Et((o.life-o.t)*3),o.t>o.life?(this.g.remove(o.o),!1):!0})}puff(t,e,n,s="smoke",r=.9,a={}){let l=gr(this.tex[s]);l.uniforms.crisp.value=s==="smoke"||s==="dust"||s==="spark"?0:1,a.tint&&l.uniforms.tint.value.set(...a.tint);let c=new te(this.plane,l);c.scale.set(r,r,1),c.rotation.y=-Math.PI/2,c.position.set(t,e,n),c.renderOrder=a.ro??4,this.g.add(c);let o={o:c,m:l,t:0,life:a.life||1.6,vx:a.vx||0,vy:a.vy??1.1,vz:a.vz??K(-.3,.3),vr:a.vr??K(-1,1),gv:a.gv||0};return this.fx.push(o),o}tip(t,e=1){t.br={t:0,x:0,y:0,vx:-this.v*.55*e,vy:2.4*e,r:0,vr:3.2+e*2,lie:t.X>0},t.dead=1}shatter(t){let e=t.W>3?4:3,n=t.m;t.dead=1,t.br={t:9,x:0,y:0,vx:0,vy:0,r:0,vr:0};for(let s=0;s<e;s++)for(let r=0;r<e+1;r++){let a=gr(n.uniforms.m.value),l=n.uniforms.r.value;a.uniforms.r.value=[l[0]/e,1/(e+1),l[2]+l[0]*s/e,r/(e+1)];let c=new te(this.plane,a);c.scale.set(t.W/e,t.H/(e+1),1),c.rotation.y=-Math.PI/2,c.position.set(t.X-K(.3),t.y+t.H*r/(e+1),t.z-t.W/2+t.W*(s+.5)/e),c.renderOrder=5,this.g.add(c),this.fx.push({o:c,m:a,t:0,life:1.1,vx:K(-1,2),vy:K(1,6),vz:K(-7,2)+(s-e/2),vr:K(-9,9),gv:11})}}leaves(t,e,n,s=2,r="bush"){for(let a=0;a<s;a++){let l=gr(this.tex[r]);l.uniforms.r.value=[.07,.07,K(.35,.6),K(.4,.6)];let c=new te(this.plane,l),o=t*K(.012,.03);c.scale.set(o,o,1),c.rotation.y=-Math.PI/2,c.position.set(t,e+K(-.03,.03)*t,n),c.renderOrder=4,this.g.add(c),this.fx.push({o:c,m:l,t:0,life:K(.4,.9),vx:K(-1,1),vy:K(-.5,1.6),vz:K(-9,-3),vr:K(-9,9),gv:4})}}flipText(){for(let t of this.items)t.text&&(t.m.uniforms.r.value=this.mirror?[-1,1,1,0]:[1,1,0,0])}clearLeft(){for(let t of this.items)t.X<0&&(this.g.remove(t.mesh),t.sh&&this.g.remove(t.sh),t.X=-1e3,t.s=-1e5)}},_p=3.54,Ny=()=>new Le({side:2,uniforms:{f:{value:{x:0,y:0}}},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;u.x=position.x*104.;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"uniform vec2 f;varying vec2 u;varying vec3 w;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float y=u.y*9.;vec2 t=vec2(u.x*2.5,y*5.);float g=max(smoothstep(.46,.5,abs(fract(t.x+.5*mod(floor(t.y),2.))-.5)),smoothstep(.42,.5,abs(fract(t.y)-.5)));vec3 c=mix(vec3(.42,.40,.34)*(.85+.25*h(floor(vec2(t.x+.5*mod(floor(t.y),2.),t.y)))),vec3(.16),g*.7);if(y<1.)c=vec3(.2,.19,.17);float l=abs(fract(u.x/7.)-.5)*7.;float lamp=smoothstep(.9,.8,l)*smoothstep(.09,.06,abs(y-3.4));float k=1.+f.y*1.1*exp(-(w.z-f.x)*(w.z-f.x)*.12);c*=.28+1.5*k*exp(-l*l*.28)*exp(-abs(y-3.)*.35);c=mix(c*vec3(1.1,.82,.5),vec3(1.5,1.3,.9)*k,lamp);float r=(y-3.5)/.05,j=smoothstep(.12,.09,abs(l-.6))*step(abs(y-3.5),.075);c=mix(c,vec3(.62,.58,.5)*(.35+.75*exp(-l*l*.2))*(.45+.75*smoothstep(-1.,.7,r)),max(j,step(abs(r),1.)));gl_FragColor=vec4(c,1.);}"});function xp(i){let t=_n(1024,900,(s,r)=>{let a=(c,o,h,f)=>{let d=s.createLinearGradient(c,0,c+h,0);d.addColorStop(0,"#7d8285"),d.addColorStop(.4,"#a5aaac"),d.addColorStop(1,"#494e51"),s.fillStyle=d,s.fillRect(c,o,h,f)};for(let c of[190,500,806])a(c,470,26,430);s.fillStyle="#e9e6dc",s.fillRect(12,10,1e3,486),s.drawImage(i,20,18,984,470);let l=s.createLinearGradient(0,0,640,0);l.addColorStop(0,"rgba(196,128,28,.98)"),l.addColorStop(.72,"rgba(196,128,28,.92)"),l.addColorStop(1,"rgba(196,128,28,0)"),s.fillStyle=l,s.fillRect(20,18,640,470),s.fillStyle="#3b1c06",s.font="900 104px Georgia,serif",s.fillText("Cracker",56,148),s.fillText("Barrel",56,254),s.font="italic 700 50px Georgia,serif",s.fillStyle="#fff4d2",s.fillText("Biscuits the size",58,332),s.fillText("of your head",58,386),s.fillStyle="#3b1c06",s.font="700 42px Arial,sans-serif",s.fillText("EXIT 42  \u2022  2 MILES",58,452),s.fillStyle="rgba(255,255,255,.06)";for(let c=1;c<7;c++)s.fillRect(20+c*141,18,2,470);ts(s,r,500,2500,.12),s.fillStyle="rgba(35,24,20,.85)";for(let[c,o,h]of[[882,92,13],[905,118,7],[770,70,6]])s.beginPath(),s.arc(c,o,h,0,7),s.fill();s.fillStyle="#6d7275",s.fillRect(0,548,1024,13),s.fillStyle="#3b4043",s.fillRect(0,561,1024,9);for(let c=0;c<26;c++)s.fillStyle="#5b6063",s.fillRect(4+c*40.4,500,4,50);s.fillStyle="#777c7f",s.fillRect(0,516,1024,4);for(let c of[160,400,640,880])s.fillStyle="#4b5053",s.fillRect(c,470,5,82),s.beginPath(),s.roundRect(c-20,462,46,14,5),s.fill()}),e=Ul(t),n=new te(new Je(1,900/1024).translate(0,900/2048,0),gr(e,{hz:.0015}));return n.renderOrder=-120,n}var vp={L:[-88,-9,90],R:[80,-6,112],F:[-12,-9,90]},Uy=1344/768,tu=Math.PI/180;function eu(i,t){i*=tu,t*=tu;let e=new O(Math.sin(i)*Math.cos(t),Math.sin(t),-Math.cos(i)*Math.cos(t)),n=new O(Math.cos(i),0,Math.sin(i));return[n,n.clone().cross(e),e]}async function Fy(i){return new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function yp(i,t){let e=await Fy(i),[n,s]=new Uint32Array(e,0,2),r=new Int16Array(e,8,n*3),a=new Float32Array(n*3),l=new Uint16Array(e.slice(8+n*6,8+n*6+s*2));for(let m=0;m<3;m++)for(let v=0,g=0;v<n;v++)g+=r[m*n+v],a[v*3+m]=g/8e3;for(let m=1;m<s;m++)l[m]+=l[m-1];let c=new Ne;c.setAttribute("position",new he(a,3)),c.setIndex(new he(l,1));let o={eye:{value:Ft},lit:{value:1},day:es},h="",f="";for(let m in vp){let[v,g,_]=vp[m],[T,I,E]=eu(v,g),R=Math.tan(_*tu/2);o["t"+m]={value:t[m]},o["r"+m]={value:T.multiplyScalar(1/R)},o["u"+m]={value:I.multiplyScalar(Uy/R)},o["d"+m]={value:E},h+=`uniform sampler2D t${m};uniform vec3 r${m},u${m},d${m};`,f+=`{float z=dot(v,d${m});vec2 q=vec2(dot(v,r${m}),dot(v,u${m}))/max(z,.001);float w=z<.02?0.:smoothstep(1.,${m==="F"?".86":".97"},abs(q.x))*smoothstep(1.,.8,abs(q.y));c=h+w>0.?mix(c,texture2D(t${m},q*.5+.5).rgb,w/max(w+h*(1.-w),.001)):c;float o=z<.02?9.:max(max(abs(q.x),abs(q.y))-.93,0.);o=exp(-5.*o)+.0001;g+=vec4(textureLod(t${m},clamp(q,-.93,.93)*.5+.5,5.5).rgb*o,o);h=max(h,w);}`}let d=new Le({side:2,uniforms:o,vertexShader:"uniform vec3 eye;varying vec3 v;void main(){vec4 w=modelMatrix*vec4(position,1.);v=w.xyz-eye;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 v;uniform float lit;uniform vec3 day;${h}void main(){vec3 c=vec3(0.);vec4 g=vec4(0.);float h=0.;${f}c=mix(g.rgb/g.a*.92,c,h);gl_FragColor=vec4(c*lit*mix(vec3(1.),day,.8),1.);}`}),p=new te(c,d);return p.frustumCulled=!1,p.renderOrder=-1,{car:p,lit:o.lit}}var Oy=`varying vec2 u;uniform float t,ph,lean;uniform vec3 up,rt,bk;
void main(){u=uv;vec3 q=position;float b=sin(t*1.45+ph)*.5+.5,k=smoothstep(.35,.95,uv.y);q+=up*(b*.0022*smoothstep(0.,.5,uv.y)+.0012*sin(t*8.7+ph)*k);q+=rt*k*(sin(t*.43+ph)*.004+sin(t*2.3+ph)*.0008+lean);q-=bk*b*.003*(1.-k);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,ky=`varying vec2 u;uniform sampler2D m,f;uniform vec4 box;uniform vec2 ex;uniform float a,lit,hem;
void main(){vec4 c=texture2D(m,u);
if(hem>0.){float t=1.-u.y;if(t>hem&&t<hem+.16&&u.x>.42){vec4 h=texture2D(m,vec2(u.x,1.-hem+(t-hem)*.45));float w=max(c.a*(1.-smoothstep(hem,hem+.008,t)),1.-h.a);c=vec4(mix(h.rgb*(1.-(t-hem)*2.),c.rgb,w),max(c.a,h.a));}else if(t>.4&&t<.56&&u.x<.42)c.a=smoothstep(.75,.95,c.a);}
vec2 p=(u-box.xy)/box.zw;if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.){vec2 e=smoothstep(vec2(0.),vec2(.15),p)*smoothstep(vec2(1.),vec2(.85),p);float w=e.x*e.y;
c.rgb=mix(c.rgb,texture2D(f,vec2(p.x*.5,p.y)).rgb,w*ex.x);c.rgb=mix(c.rgb,texture2D(f,vec2(p.x*.5+.5,p.y)).rgb,w*ex.y);}float al=c.a*a;if(al<.01)discard;gl_FragColor=vec4(c.rgb*lit,al);}`,kl=class{constructor(t,e,n,s,r,a=0){let[l,c,o]=eu(t.view[0],t.view[1]),h=Math.tan(t.view[2]*Math.PI/360),f=t.n,d=Uint8Array.from(atob(t.z),_=>_.charCodeAt(0)),p=new Float32Array(f*f*3),m=new Float32Array(f*f*2),v=[];for(let _=0;_<f;_++)for(let T=0;T<f;T++){let I=_*f+T,E=T/(f-1),R=_/(f-1),A=t.z0+(t.z1-t.z0)*d[I]/255,u=(t.rect[0]+E*(t.rect[2]-t.rect[0]))*h*A,M=(t.rect[1]+R*(t.rect[3]-t.rect[1]))*h*A;for(let y=0;y<3;y++)p[I*3+y]=Ft.getComponent(y)+l.getComponent(y)*u+c.getComponent(y)*M+o.getComponent(y)*A;m[I*2]=E,m[I*2+1]=1-R,T<f-1&&_<f-1&&v.push(I,I+f,I+1,I+1,I+f,I+f+1)}let g=new Ne;g.setAttribute("position",new he(p,3)),g.setAttribute("uv",new he(m,2)),g.setIndex(v),this.u={m:{value:e},f:{value:n||e},t:{value:0},ph:{value:r},lean:{value:0},up:{value:c},rt:{value:l},bk:{value:o},a:{value:1},lit:s,hem:{value:a},ex:{value:[0,0]},box:{value:t.face||[2,2,1,1]}},this.o=new te(g,new Le({vertexShader:Oy,fragmentShader:ky,uniforms:this.u,transparent:!0,depthWrite:!1,side:2})),this.o.frustumCulled=!1,this.o.renderOrder=3,this.ph=r}update(t,e,n,s=0){this.o.visible=e>.004,this.u.a.value=e,this.u.t.value=t,this.u.lean.value=s;let r=(t+this.ph)%4.7;this.u.ex.value=[Math.min(1,n*2.4),r<.18?Math.sin(r/.18*Math.PI):0]}};var _a=170,Bl=330,mi=205,nu=.72,By=262,zy=Bl/2,Mp="226,218,202",ns=(i,t)=>[By-Math.cos(i*nu)*t,zy-Math.sin(i*nu)*t],Hy=i=>{let t=[86,214,70],e=[232,176,52],n=[214,48,32],s=i<.55?Et((i-.28)/.27):Et((i-.55)/.25),[r,a]=i<.55?[t,e]:[e,n];return r.map((l,c)=>qt(l,a[c],s)|0).join(",")},zl=class{constructor(t){let e=this.el=document.createElement("canvas"),n=this.k=Math.min(2,devicePixelRatio||1)*1.25;e.id="dial",e.width=_a*n,e.height=Bl*n,e.style.cssText=`position:absolute;inset:auto;top:46%;left:58%;height:min(330px,46vmin);width:auto;aspect-ratio:${_a}/${Bl};transform:translate(-50%,-50%);opacity:0;transition:opacity .15s;pointer-events:none`,t.before(e),this.x=e.getContext("2d"),this.on=!1,this.trail=[],this.n=0}set(t,e=0,n=!1){if(t!==this.on&&(this.on=t,this.el.style.opacity=t?1:0,this.trail=[]),!t)return;n!==this.mirror&&(this.mirror=n,this.el.style.left=n?"42%":"58%"),e=Et(e,-1,1);let{x:s,k:r}=this,a=Hy(Math.abs(e)),l=n?-1:1;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,_a*r,Bl*r),s.setTransform(r*l,0,0,r,n?_a*r:0,0),s.lineCap=s.lineJoin="round";let c=(m,v,g,_)=>{s.beginPath();for(let T=0;T<=24;T++)s.lineTo(...ns(qt(m,v,T/24),g));for(let T=24;T>=0;T--)s.lineTo(...ns(qt(m,v,T/24),_));s.closePath()},o=(m,v,g)=>{let _=s.createLinearGradient(0,ns(1,mi)[1],0,ns(-1,mi)[1]);return _.addColorStop(0,`rgba(${m},${v})`),_.addColorStop(.5,`rgba(${m},${g})`),_.addColorStop(1,`rgba(${m},${v})`),_};c(-1,1,mi-7,mi+7),s.fillStyle="rgba(14,13,16,.42)",s.fill(),s.strokeStyle="rgba(0,0,0,.35)",s.lineWidth=5,s.stroke(),s.strokeStyle=o(Mp,.95,.3),s.lineWidth=2,s.stroke();let[,h]=ns(0,mi),[,f]=ns(e,mi),d=s.createLinearGradient(0,h,0,Math.abs(f-h)<1?h+1:f);d.addColorStop(0,`rgba(${a},.1)`),d.addColorStop(1,`rgba(${a},.95)`),c(0,e,mi-5,mi+5),s.fillStyle=d,s.shadowColor=`rgb(${a})`,s.shadowBlur=12*r,s.fill(),s.shadowBlur=0,this.n++%2===0&&(this.trail.unshift(e),this.trail.length=Math.min(this.trail.length,9));let p=(m,v,g,_,T)=>{let[I,E]=ns(m,mi+12);s.save(),s.translate(I,E),s.rotate(m*nu),s.beginPath(),s.moveTo(0,0),s.lineTo(-16,-13),s.lineTo(-14.5,-5.5),s.lineTo(-23,-5.5),s.lineTo(-23,5.5),s.lineTo(-14.5,5.5),s.lineTo(-16,13),s.closePath(),T&&(s.fillStyle=`rgba(16,14,14,${v*.75})`,s.fill()),s.strokeStyle=`rgba(${g},${v})`,s.lineWidth=_,s.stroke(),s.restore()};for(let m=this.trail.length;m-- >1;)Math.abs(this.trail[m]-e)>.015&&p(this.trail[m],.5*(1-m/9),"205,176,128",1.4);p(e,1,a,2.8,1),s.setTransform(r,0,0,r,0,0),s.font='700 21px Impact,"Arial Narrow",sans-serif',s.textAlign="center",s.textBaseline="middle";for(let[m,v,g]of[["W",1,e<-.3],["S",-1,e>.3]]){let[_,T]=ns(v,mi),I=n?_a-_-1:_;s.lineWidth=4,s.strokeStyle="rgba(10,9,9,.7)",s.fillStyle=g?"#fff":`rgba(${Mp},.6)`,s.strokeText(m,I+5*l,T-v*17),s.fillText(m,I+5*l,T-v*17)}}};var Nt,xa,gi,wp,Tp;var bp=0,iu,Ap,su,Ep,Hl,ru={},Gl=0;function Rp(i){i!==Gl&&(Gl=i,Nt&&gi.gain.setTargetAtTime(i,Nt.currentTime,.6))}function lu(){if(Nt){Nt.resume();return}Nt=new(window.AudioContext||window.webkitAudioContext),Nt.resume(),xa=Nt.createDynamicsCompressor();let i=Nt.createGain();i.gain.value=.9,xa.connect(i).connect(Nt.destination),gi=Nt.createGain(),gi.gain.value=Gl,gi.connect(xa),Hl=Nt.createBuffer(1,Nt.sampleRate*2,Nt.sampleRate);let t=Hl.getChannelData(0),e=0;for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;let n=(s,r,a)=>{let l=Nt.createBufferSource();l.buffer=Hl,l.loop=!0;let c=Nt.createBiquadFilter();c.type=s,c.frequency.value=r,c.Q.value=a;let o=Nt.createGain();return o.gain.value=0,l.connect(c).connect(o).connect(xa),l.start(0,Math.random()),[o,c]};[iu]=n("lowpass",170,.4),[Ep]=n("bandpass",620,.5),[Ap,su]=n("bandpass",2500,1.2),[Tp,wp]=n("lowpass",500,.3),iu.gain.setTargetAtTime(.5,Nt.currentTime,1)}var cu=()=>[Nt,gi],Cp=i=>Nt.decodeAudioData(i),Ip=i=>Nt&&(i?Nt.suspend():Nt.resume());async function Pp(i,t){ru[i]=t}var au=null,ou=0;function hu(){ou++;try{au?.stop()}catch{}au=null}function Lp(i,t){hu();let e=ou;!Nt||!ru[i]||Nt.decodeAudioData(ru[i].slice(0)).then(n=>{if(e!==ou)return;let s=au=Nt.createBufferSource();s.buffer=n;let r=Nt.createGain();r.gain.value=1.25,s.connect(r).connect(xa),s.start(),t?.(n.duration)}).catch(()=>{})}function Dp(i,t,e){Nt&&(bp+=.016/(e||9),wp.frequency.setTargetAtTime(i,Nt.currentTime,1),Tp.gain.setTargetAtTime(t*(e?.35+.65*Math.pow(.5+.5*Math.sin(bp*6.283),2):1),Nt.currentTime,.4))}function Np(i,t){Nt&&(iu.gain.setTargetAtTime(.5*i,Nt.currentTime,.3),Ep.gain.setTargetAtTime(.05*t,Nt.currentTime,.3))}var Sp={metal:[2900,5],wood:[900,1.5],leaf:[4200,.5],wire:[5200,14],plastic:[1300,3],roof:[1500,2],cloth:[500,.8],far:[700,.6],moo:[500,1],snow:[1250,.45],sand:[2600,.35],zap:[3400,7],stone:[1900,.9],moon:[700,.5]};function Ts(i,t){if(!Nt)return;let[e,n]=Sp[i]||Sp.wood,s=Nt.currentTime;t>0&&(su.frequency.setTargetAtTime(e*(i==="snow"?.75+.5*Math.sin(s*2.4)**2:.95+Math.random()*.1),s,i==="snow"?.1:.02),su.Q.value=n),Ap.gain.setTargetAtTime(t*Gl*(i==="snow"?.5+.25*Math.sin(s*2.4):.3),s,t?.02:.05)}function Up(i,t=.5){if(!Nt)return;let e=[0,3,5,7,10],n=Math.min(i,17),s=196*2**((e[n%5]+12*(n/5|0))/12),r=Nt.currentTime;for(let[a,l,c]of[[1,.3,.3],[2,.1,.16],[3.01,.045,.09]]){let o=Nt.createOscillator(),h=Nt.createGain();o.type="triangle",o.frequency.value=s*a,h.gain.setValueAtTime(l*t,r),h.gain.exponentialRampToValueAtTime(.001,r+c),o.connect(h).connect(gi),o.start(r),o.stop(r+c)}}function Zt(i="thunk",t=1){if(!Nt)return;let e=Nt.currentTime,n=(a,l,c,o,h="bandpass")=>{let f=Nt.createBufferSource();f.buffer=Hl;let d=Nt.createBiquadFilter();d.type=h,d.frequency.value=a,d.Q.value=l;let p=Nt.createGain();p.gain.setValueAtTime(o*t,e),p.gain.exponentialRampToValueAtTime(.001,e+c),f.connect(d).connect(p).connect(gi),f.start(e,Math.random()),f.stop(e+c)},s=(a,l,c,o,h="sine")=>{let f=Nt.createOscillator();f.type=h,f.frequency.setValueAtTime(a,e),f.frequency.exponentialRampToValueAtTime(l,e+c);let d=Nt.createGain();d.gain.setValueAtTime(o*t,e),d.gain.exponentialRampToValueAtTime(.001,e+c),f.connect(d).connect(gi),f.start(e),f.stop(e+c)},r=(a,l,c,o,h=0,f=0,d="sawtooth",p=0,m=1200)=>{let v=Nt.createOscillator(),g=Nt.createOscillator(),_=Nt.createGain(),T=Nt.createBiquadFilter(),I=Nt.createGain(),E=e+p;v.type=d,v.frequency.setValueAtTime(a,E),v.frequency.exponentialRampToValueAtTime(l,E+c),g.frequency.value=f||1,_.gain.value=h,g.connect(_).connect(v.frequency),T.type="lowpass",T.frequency.value=m,I.gain.setValueAtTime(0,E),I.gain.linearRampToValueAtTime(o*t,E+.02),I.gain.setValueAtTime(o*t,E+c*.7),I.gain.linearRampToValueAtTime(0,E+c),v.connect(T).connect(I).connect(gi),v.start(E),g.start(E),v.stop(E+c+.05),g.stop(E+c+.05)};if(i!=="none"){if(i==="fart"){let a=.8+Math.random()*.5;r(95*a,58*a,.42,.9,26,31,"sawtooth",0,620),r(70*a,120*a,.2,.7,30,38,"sawtooth",.46,700)}else if(i==="splat")n(700,.6,.16,1.6,"lowpass"),n(2400,.8,.07,.7),s(210,60,.13,.7);else if(i==="duck")r(900,1500,.09,.5,0,0,"square",0,4e3),r(1400,700,.13,.45,0,0,"square",.1,4e3);else if(i==="horn")for(let a of[466,587,698])for(let l of[0,.16,.3])r(a,a*.985,l===.3?.75:.11,.16,5,24,"sawtooth",l,3800);else if(i==="sad")[[311,0],[294,.28],[277,.56],[262,.84]].forEach(([a,l],c)=>r(a,a*(c>2?.93:.99),c>2?.8:.25,.3,c>2?9:2,6,"sawtooth",l,1300));else if(i==="ding")s(1318,1312,.5,.3,"triangle"),setTimeout(()=>s(1760,1755,.6,.3,"triangle"),90);else if(i==="zap")r(110,95,.3,.5,60,73,"square",0,5e3),n(5200,3,.2,.6);else if(i==="beep")for(let a of[0,.24])for(let l of[392,494])r(l,l,.17,.22,0,0,"square",a,2400);else if(i==="ouch")n(3e3,.6,.12,.5),r(520,900,.16,.3,0,0,"triangle",0,3e3);else if(i==="yeti")r(150,82,.8,.8,24,17,"sawtooth",0,900);else if(i==="elephant")r(330,720,.3,.4,40,27,"sawtooth",0,2600),r(720,380,.55,.42,60,31,"sawtooth",.28,2600);else if(i==="gull")for(let a of[0,.2,.4])r(1500,950,.16,.2,0,0,"triangle",a,5e3);else if(i==="dog")for(let a of[0,.19])r(820,480,.1,.4,0,0,"sawtooth",a,2600);else if(i==="cat")r(620,900,.22,.3,12,8,"triangle",0,3500),r(900,520,.4,.3,12,8,"triangle",.2,3500);else if(i==="hydrant")n(2600,.3,1.2,.9),s(300,90,.15,.8);else if(i==="snow")n(900,.4,.22,1.1,"lowpass"),n(3200,.4,.1,.3);else if(i==="power")[523,659,784,1047,1319].forEach((a,l)=>r(a,a,.12,.16,0,0,"square",l*.055,3200)),n(6e3,1,.3,.2);else if(i==="phone")for(let a of[0,.07,.14,.21,.28,.5,.57,.64,.71])r(a%.14<.07?1750:1420,1500,.06,.2,0,0,"triangle",a,5e3);else if(i==="burro")r(520,760,.3,.35,30,22,"sawtooth",0,2200),r(300,210,.5,.45,25,19,"sawtooth",.32,1500),r(560,720,.22,.3,30,22,"sawtooth",.85,2200);else if(i==="ufo")r(600,900,1.3,.16,130,7,"sine",0,5e3);else if(i==="tick")n(1800,1,.05,.5);else if(i==="pop")n(1200,.8,.07,.8),s(190,90,.09,.5);else if(i==="thunk")s(130,45,.2,1),n(500,.7,.12,.8);else if(i==="metal"){s(130,60,.15,.8);for(let a of[523,1187,1911,2797])s(a,a*.99,.5,.13,"triangle");n(2500,1,.1,.6)}else if(i==="crash")n(900,.4,.5,1.3),n(3500,.6,.35,.7),s(110,35,.3,1);else if(i==="leaf")n(3800,.5,.16,.4);else if(i==="bang")n(700,.3,.3,2,"lowpass"),n(2500,.4,.12,1),s(160,40,.22,1);else if(i==="moo"){let a=Nt.createOscillator(),l=Nt.createBiquadFilter(),c=Nt.createGain();a.type="sawtooth",a.frequency.setValueAtTime(130,e),a.frequency.linearRampToValueAtTime(175,e+.4),a.frequency.linearRampToValueAtTime(115,e+1.2),l.type="bandpass",l.frequency.value=480,l.Q.value=2,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(.5,e+.15),c.gain.linearRampToValueAtTime(0,e+1.25),a.connect(l).connect(c).connect(gi),a.start(e),a.stop(e+1.3)}}}var Wt={hold:!1,kind:"touch",remote:null,turned:!1,push:0,pad:0,held:new Set},Bp=[],zp=[],Hp=[],Gp=[],Vp=i=>Bp.push(i),Wp=i=>zp.push(i),Xp=i=>Hp.push(i),qp=i=>Gp.push(i),xr=()=>Bp.forEach(i=>i()),As=()=>zp.forEach(i=>i()),vr=i=>Hp.forEach(t=>t(i)),Oi=i=>Gp.forEach(t=>t(i)),Fp=(i,t)=>(Math.round(Math.atan2(-t,i)/(Math.PI/4))+8)%8;function du(i,t,e,n=()=>!1){let s=new Map,r=!1,a=!1,l;i.addEventListener("pointerdown",o=>{if(t()){if(o.preventDefault(),s.set(o.pointerId,{x:o.clientX,y:o.clientY,t:0}),s.size===1)r=!1,e.down(o);else if(s.size===2){r=!0;for(let h of s.values())h.t=0;clearTimeout(l),l=setTimeout(()=>{a=!0,e.grab(1)},150)}}}),addEventListener("pointermove",o=>{let h=s.get(o.pointerId);if(!h||!t())return;let f=o.clientX-h.x,d=o.clientY-h.y;if(n()&&([f,d]=[d,-f]),!(Math.hypot(f,d)<(h.t?60:26)||o.timeStamp-h.t<120))if(h.x=o.clientX,h.y=o.clientY,h.t=o.timeStamp,r)clearTimeout(l),a=!0,e.grab(2+Fp(f,d));else{let p=Fp(f,d);Wt.held.size>1&&Wt.held.clear(),Wt.held.add(p),e.trick(p)}});let c=o=>{s.delete(o.pointerId)&&(r&&s.size===1&&(clearTimeout(l),a?e.grab(0):o.type==="pointerup"&&e.gun(),a=!1),s.size||(Wt.held.clear(),e.up()))};addEventListener("pointerup",c),addEventListener("pointercancel",c)}function Yp(i,t){du(i,t,{down:e=>{Wt.kind=e.pointerType==="mouse"?"mouse":"touch",Wt.hold=!0,xr()},up:()=>{Wt.hold=!1},trick:vr,grab:Oi,gun:As},()=>Wt.turned),addEventListener("keydown",e=>{if(!t()||e.repeat)return;e.code==="Space"&&(e.preventDefault(),Wt.hold=!0,xr()),(e.code==="KeyF"||e.code==="KeyX")&&As(),(e.code==="KeyW"||e.code==="ArrowUp")&&(Wt.push=1),(e.code==="KeyS"||e.code==="ArrowDown")&&(Wt.push=-1);let n=Op[e.code];(e.code==="ShiftLeft"||e.code==="ShiftRight"||e.code==="KeyG")&&(uu=!0,Oi(1)),n!==void 0&&(uu?Oi(2+n):(Wt.held.add(n),vr(n)))}),addEventListener("keyup",e=>{Wt.held.delete(Op[e.code]),e.code==="Space"&&(Wt.hold=!1),(Wt.push>0&&(e.code==="KeyW"||e.code==="ArrowUp")||Wt.push<0&&(e.code==="KeyS"||e.code==="ArrowDown"))&&(Wt.push=0),(e.code==="ShiftLeft"||e.code==="ShiftRight"||e.code==="KeyG")&&(uu=!1,Oi(0))});for(let e of["touchmove","gesturestart","contextmenu","dblclick","selectstart"])document.addEventListener(e,n=>{n.cancelable&&!n.target.closest?.("a,button")&&n.preventDefault()},{passive:!1})}var Op={ArrowRight:0,KeyD:0,KeyE:1,ArrowUp:2,KeyW:2,KeyQ:3,ArrowLeft:4,KeyA:4,KeyZ:5,ArrowDown:6,KeyS:6,KeyC:7},uu=!1,va={};function Zp(){for(let i of navigator.getGamepads?.()||[])i&&([[0,()=>{Wt.kind="pad",Wt.hold=!0,xr()},()=>{Wt.hold=!1}],...[[12,2],[13,6],[14,4],[15,0],[4,3],[5,1],[3,5],[1,7]].map(([t,e])=>[t,()=>{Wt.held.add(e),vr(e)},()=>Wt.held.delete(e)]),[6,()=>Oi(1),()=>Oi(0)],[2,As],[7,As]].forEach(([t,e,n])=>{let s=!!i.buttons[t]?.pressed;s&&!va[t]&&e(),!s&&va[t]&&n?.(),va[t]=s}),Wt.pad=va[12]?1:va[13]?-1:0)}var kp=0,_r;function ye(i,t=40){let e=performance.now();e<kp&&i<.7||(kp=e+t*.8,Vl(i,t),Wt.remote?.({r:[i,t]}))}function Vl(i,t){if(navigator.vibrate){let e=Math.max(8,20*i)|0,n=Math.max(1,20-e),s=[];for(let r=0;r<t;r+=20)s.push(e,n);try{navigator.vibrate(i>.8?t:s)}catch{}}else/iP(hone|ad)/.test(navigator.userAgent)&&(_r||(_r=document.createElement("label"),_r.style.cssText="position:fixed;opacity:0;pointer-events:none;left:-99px",_r.innerHTML='<input type="checkbox" switch>',document.body.append(_r)),_r.click());for(let e of navigator.getGamepads?.()||[])e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:Et(i),weakMagnitude:Et(i*.7)}).catch?.(()=>{})}var $p;async function fu(){let i=document.documentElement;try{await(i.requestFullscreen?.({navigationUI:"hide"})||i.webkitRequestFullscreen?.())}catch{}try{await screen.orientation.lock("landscape")}catch{}try{$p=await navigator.wakeLock?.request("screen")}catch{}}function Jp(i){try{history.pushState({car:1},""),addEventListener("popstate",()=>{i()&&history.pushState({car:1},"")})}catch{}addEventListener("beforeunload",t=>{i()&&(t.preventDefault(),t.returnValue="")}),document.addEventListener("visibilitychange",async()=>{if(!document.hidden&&i())try{$p=await navigator.wakeLock?.request("screen")}catch{}})}var jp=["drums","bass","guitar","voice","crowd"],Kp=[2,4,6,8,14],Qp=15360/180,Gy=[.85,.85,.7],en={bufs:null,on:null,x:0,laps:0,mute:!1},In=en;function Vy(i,t){let e=i.createBiquadFilter(),n=i.createGain(),s=i.currentTime+.03;e.type="lowpass",e.frequency.value=15e3,n.gain.value=1.15,e.connect(n).connect(t);let r=en.bufs.map(a=>{let l=i.createBufferSource(),c=i.createGain();return l.buffer=a,l.loop=!0,l.loopEnd=Qp,c.gain.value=0,l.connect(c).connect(e),l.start(s),{q:l,a:c}});en.on={ac:i,f:e,g:n,s:r,t:s},en.laps=0}var Wl=()=>en.on?Math.max(0,en.on.ac.currentTime-en.on.t)/Qp:0;function tm(i,t,e,n,s){if(!i||!en.bufs||en.mute)return en.on&&ya(0),!1;if(e<1&&en.on&&ya(1),e<2)return!1;en.on||Vy(i,t);let{f:r,g:a,s:l}=en.on,c=i.currentTime;Kp.forEach((h,f)=>{let d=e>=h?e>=Kp[3]&&f<3?Gy[f]:1:0;l[f].v!==d&&(l[f].v=d,l[f].a.gain.setTargetAtTime(d,c,.04))}),r.frequency.setTargetAtTime(n<.3?350+14e3*(Math.max(0,n)/.3)**2:15e3,c,.06),a.gain.setTargetAtTime(s?.5:1.15,c,.15);let o=Math.floor(Wl());return o>en.laps?(en.laps=o,!0):!1}function ya(i){let t=en.on;if(!t)return;en.on=null;let e=t.ac.currentTime;t.g.gain.cancelScheduledValues(e),i?t.g.gain.setTargetAtTime(0,e,.22):(t.g.gain.setTargetAtTime(0,e+.28,.08),t.s.forEach(({q:n})=>n.playbackRate.linearRampToValueAtTime(.12,e+.45))),t.s.forEach(({q:n})=>n.stop(e+(i?1.6:.8))),setTimeout(()=>t.g.disconnect(),2500)}var Xl=.135,Wy=2.5,Xy=.57,em=.03,is=Fi-.03,pu=1.08,nm=4.18,mu=4.04,ql=.24,im=.175,sm=.335,yr=18.6,rm=2.95,hm=is,Yl=5,Ma=12,Zl=class{constructor(t){this.out=t,this.on=0,this.n=0,this.e=.2,this.v=0,this.flown=0,this.L=[],this.k=0,this.wing=0,this.wv=0}arrive(t){let e=this.out,n=(a,l,c,o,h,f,d=0)=>{let p=e.add(a,c,l,{flat:1,H:h,W:f,y:o,top:d});return p&&(p.z=e.dist-l,p.keep=1,p.rel=0,p.bg=1,this.L.push(p),is===c&&p.sh&&(e.g.remove(p.sh),p.sh=null)),p};this.L=[],this.pipes=[],this.n=0,this.on=0,this.flown=0,this.done=0,this.t=0,this.drop=6.5,this.w=0,this.hits=0,this.e=.2,this.v=0,this.said=0;let s=t+yr+1.1;n("pipetruck1",t+yr/2,Fi,0,nm,yr),n("pipetruck2",s+yr/2,Fi,0,nm,yr),n("pipecab",s+yr+2.7,Fi,0,3.95,5.9);let r=.2;for(let a=0;a<Ma;a++){let l=a<Yl?t+3+a*rm:s+.9+(a-Yl)*(rm-.25);r=Et(r+(a?K(.07,.15)*(r>sm-.06?-1:r<im+.06?1:Math.random()<.5?-1:1):0),im,sm);let c=Ft.y+(r-Xl)*(is-Ft.x),o=Ft.y+(r+Xl)*(is-Ft.x),h=.74,f=[];for(let[d,p,m]of[[pu,c,c-ql],[o,mu,o]]){f.push(n("pipe",l,is,d,p-d,h*1.4));let v=m===o?o+ql:pu,g=m===o?mu:m,_=g-v>1.5?2:g-v>.5?1:0;for(let T=0;T<_;T++)n("pipestrap",l,is,v+(g-v)*(T+1)/(_+1)-.1,.21,h*1.18*320/264,.05);n("pipefoot",l,is,m===o?mu-.16:pu-.11,.25,h*1.3*340/288,.08),n("pipelip",l,is,m-ql*28/96,ql*130/96,h*1.24*340/256,.1)}this.pipes.push({at:f[0],mid:r,li:f})}}get here(){return this.L.length>0&&!this.L[0].gone||this.L.some(t=>!t.gone)}flap(){if(!(!this.on||this.on>1))return this.v=Xy,this.flown=1,this.wv=-16,!0}update(t,e,n,s){if(!this.L.length)return null;if(!this.here)return this.L=[],this.on?(this.on=0,"end"):null;this.t+=t;let r=null,a=this.pipes[0].li[0].z,l=e-a;!this.on&&!this.done&&(!s&&l<26?this.done=2:l<11&&(this.on=1,r="start"));let c=this.done?9:this.on?!this.flown&&l<5?0:this.n<Yl?1.95:this.n<Ma?2.35:5:Et((l-5)*.6,2.6,7);this.drop=xe(this.drop,c,this.on?2.2:1.2,t);for(let f of this.L)f.vs=n-this.drop,f.rel=this.drop*.3;if(this.on!==1)return r;!this.flown&&(this.w+=t)>7&&(this.flown=1),this.flown?(this.v=Math.max(-1,this.v-Wy*t),this.e+=this.v*t):this.e=.2+Math.sin(this.t*4)*.012,this.e>.5&&(this.e=.5,this.v=Math.min(0,this.v)),this.e<-.06&&(this.e=-.06,this.v=0);let o=this.pipes[this.n];if(!o)return this.on=2,this.done=1,"done";let h=o.li[0].z-e;return Math.abs(h)<.42&&!o.hit&&(this.e-em<o.mid-Xl||this.e+em>o.mid+Xl)?(o.hit=1,"bonk"):h>.46?(this.n++,this.n===Yl?"half":"pipe"):r}bounce(){let t=this.pipes[this.n];this.e=t.mid,this.v=.2}crash(){this.on=0,this.done=2}},am=new Qt,Es=new we,Rs=new we,Mr=new O,br=new O,om=new O(0,0,1),lm=new O(1,0,0),cm=new O(0,1,0),qy=new we().setFromRotationMatrix(new Qt().makeBasis(new O(0,1,0),new O(1,0,0),new O(0,0,-1))),$l=class{constructor(t,e){this.hand=t;let n=this.g=new xn;n.matrixAutoUpdate=!1,n.visible=!1;let s=t.skin.clone(!1);s.bind(t.skin.skeleton,t.skin.bindMatrix),s.frustumCulled=!1,s.castShadow=!1;let r=new te(t.sleeve.geometry,t.sleeve.material);r.position.copy(t.sleeve.position),r.rotation.copy(t.sleeve.rotation),r.scale.copy(t.sleeve.scale),r.frustumCulled=!1,n.add(s,r),e.add(n),this.v=r,r.position.z+=1.3,r.scale.y*=1.72,this.sl=[t.sleeve.position.z,t.sleeve.scale.y]}pose(t,e,n,s,r,a){let l=this.hand,c=l.rig,o=Et(s,-1,1.1),h=.5+o*.5;l.g.visible=this.g.visible=!0,l.sleeve.position.z=this.v.position.z,l.sleeve.scale.y=this.v.scale.y,[[2,-.15],[3,-.04],[4,.07],[5,.18]].forEach(([v,g],_)=>c.finger(v,qt(.62,-.06,h)+_*.05+Math.sin(r*5+_)*.015,qt(.42,.1,h)+_*.03,g)),c.finger(1,-.45,.15,-.8,.4),c.move(t),l.rot("wrist.L",qt(-.05,.2,h),.62-o*.2,0),Es.setFromAxisAngle(cm,n).multiply(Rs.setFromAxisAngle(om,-.42)),Rs.setFromAxisAngle(lm,-(.95+o*.16)),l.g.quaternion.copy(Es).multiply(Rs).multiply(qy),l.g.position.set(0,0,0),l.g.updateMatrixWorld(!0),l.b["finger1-2.L"].getWorldPosition(Mr),l.g.position.copy(e).sub(Mr),Es.setFromAxisAngle(cm,n),br.set(-.012,0,.02).applyQuaternion(Es),l.g.position.add(br),Rs.setFromAxisAngle(br.copy(lm).applyQuaternion(Es),a),l.g.position.sub(e).applyQuaternion(Rs).add(e),l.g.quaternion.premultiply(Rs),l.g.updateMatrixWorld(!0),c.skin(),br.copy(om).applyQuaternion(Es).applyQuaternion(Rs);let{x:f,y:d,z:p}=br,m=br.dot(e)*2;am.set(1-2*f*f,-2*f*d,-2*f*p,m*f,-2*f*d,1-2*d*d,-2*d*p,m*d,-2*f*p,-2*d*p,1-2*p*p,m*p,0,0,0,1),Mr.set(.024,0,0).applyQuaternion(Es),this.g.matrix.makeTranslation(Mr.x,Mr.y,Mr.z).multiply(am).multiply(l.g.matrix),this.g.matrixWorldNeedsUpdate=!0}hide(){this.g.visible=!1;let t=this.hand.sleeve;t.position.z=this.sl[0],t.scale.y=this.sl[1]}};var Yy=i=>new Promise(t=>setTimeout(t,i));async function Jl(i,t=0,e=()=>{},n=2e4){let s=[],r=0,a=0,l=0;for(;;){let c=new AbortController,o,h=()=>{clearTimeout(o),o=setTimeout(()=>c.abort(),n)};h();let f=r,d=()=>{e(-r),s=[],r=0};try{r&&!t&&d();let p=await fetch(i,r?{signal:c.signal,cache:"no-store",headers:{Range:`bytes=${r}-`}}:{signal:c.signal});if(p.status===404)throw a=99,Error(i);if(!p.ok)throw Error(i);r&&p.status!==206&&d();let m=p.body.getReader();for(;;){let{done:g,value:_}=await m.read();if(g)break;h(),a=0,s.push(_),r+=_.length,e(_.length)}if(t&&r!==t)throw r>t&&d(),Error(i);let v=await new Blob(s).arrayBuffer();if(t&&!await Zy(i,v))throw a=Math.max(a,1),d(),Error(i);return v}catch(p){if(f&&r===f&&++l>3&&(l=0,d()),++a>(t?60:8))throw p;await Yy(Math.min(5e3,500*a))}finally{clearTimeout(o)}}}async function Zy(i,t){let e=i.match(/-([0-9a-f]{8})\./)?.[1];return!e||!globalThis.crypto?.subtle?!0:[...new Uint8Array(await crypto.subtle.digest("SHA-1",t)).slice(0,4)].map(s=>s.toString(16).padStart(2,"0")).join("")===e}var $y="window-surfer";async function gu([i,t],e){let n,s;try{n=await caches.open($y);let c=await n.match(i);c&&(s=await c.arrayBuffer(),s.byteLength!==t?s=0:e(t))}catch{}if(!s){s=await Jl(i,t,e);try{await n?.put(i,new Response(s.slice(0)))}catch{}}let r=new DataView(s).getUint32(0,!0),a=4+r,l={};for(let[c,o]of JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r))))l[c]=s.slice(a,a+o),a+=o;return l}var um=()=>new Promise((i,t)=>{if(window.Peer)return i();let e=document.createElement("script");e.src=(window.WS_BASE||"a/")+"link.js",e.onload=i,e.onerror=t,document.head.append(e)}),dm=()=>{let i=new URLSearchParams(location.search).get("peer");return i?{host:i.split(":")[0],port:+i.split(":")[1],path:"/",secure:!1}:{}},fm="window-surfer-";async function pm(i,t,e){i.hidden=!1,i.textContent="one sec...";try{await um();let n=Array.from(crypto.getRandomValues(new Uint8Array(6)),r=>"abcdefghjkmnpqrstuvwxyz23456789"[r%31]).join(""),s=new window.Peer(fm+n,dm());window.WSPEER=s,s.on("open",()=>{let r=new URL(location.href);r.searchParams.set("c",n),r.hash="";let a=window.qrcode(0,"M");a.addData(r.href),a.make(),i.innerHTML=a.createSvgTag({cellSize:4,margin:3,scalable:!0})+"<p>Point your phone camera here. Your phone becomes your hand.</p>",i.dataset.url=r.href}),s.on("error",()=>{i.textContent="Could not reach the link server. Check the internet connection and try again."}),s.on("connection",r=>{r.on("open",()=>{e(a=>r.open&&r.send(a)),i.innerHTML="<p>Phone linked. Tap the phone to go.</p>",setTimeout(()=>{i.hidden=!0},2500)}),r.on("data",a=>a&&typeof a=="object"&&t(a)),r.on("close",()=>e(null))})}catch{i.textContent="Could not load the phone link."}}async function mm(i){document.body.classList.add("pad");let t=document.getElementById("pad"),e=t.querySelector("p");t.hidden=!1;let n,s=r=>n?.open&&n.send(r);t.addEventListener("click",async function r(){t.removeEventListener("click",r),e.textContent="linking...";try{await document.documentElement.requestFullscreen?.(),await screen.orientation.lock("portrait")}catch{}try{await navigator.wakeLock?.request("screen")}catch{}try{await um()}catch{e.textContent="Could not load. Reload to try again.";return}let a=new window.Peer(dm());a.on("error",()=>{e.textContent="Lost the TV. Reload to try again."}),a.on("open",()=>{n=a.connect(fm+i,{reliable:!0}),n.on("open",()=>{e.textContent="tap to jump  \xB7  hold to go higher  \xB7  swipe for tricks  \xB7  two fingers to grab",Vl(.6,60)}),n.on("data",l=>{l.r&&Vl(+l.r[0]||0,Math.min(400,+l.r[1]||0))}),n.on("close",()=>{e.textContent="The TV hung up."})}),du(t,()=>!0,{down:()=>s({j:1}),up:()=>s({u:1}),trick:l=>s({s:l}),grab:l=>s({b:l}),gun:()=>s({g:1})})})}var Me=i=>document.getElementById(i),rs=new URLSearchParams(location.search),gm=window.WS_BASE||"a/",Cu=Me("c"),bu=Me("cap"),Em=["mom0","mom1","mom2","dad","dad1","sis"],_m=["sis1","honey","cracker"],Jy=["poop","dadpoop","nobody","occupied","cut"],ze,cc,Ot,Iu,Mn,hn,fe,at,rc,_i={},qe,un,zi,Fe,oe="title",xi=0,Su=0;var Tr={elapsedTime:0,last:performance.now(),getDelta(){let i=performance.now(),t=(i-this.last)/1e3;return this.last=i,t}},ac=null;function Rm(){!ac||!cu()[0]||In.bufs||In.busy||(In.busy=1,Promise.all(ac.map(Cp)).then(i=>{In.bufs=i,ac=null}).catch(()=>{}))}async function Ky(){let i=window.WS_PACK,t=i?".avif":".webp",e={},n=new Set(Ue.flatMap(F=>F.need||[])),s=0,r=1,a=0,l=F=>{Me("bar").style.width=F*100+"%"},c=F=>F.then(G=>(s++,i||l(s/r),G)),o=0,h=[],f=async F=>{o>=6&&await new Promise(G=>h.push(G)),o++;try{return await F()}finally{o--,h.shift()?.()}};if(i){let F=i.first.reduce((Z,q)=>Z+q[1],0),G=Me("kb"),H=Z=>{a+=Z,l(a/F),G&&(G.textContent=`${Math.round(a/1024)} of ${Math.round(F/1024)} KB`)};H(0);for(let Z of i.first)Object.assign(e,await gu(Z,H));G&&(G.textContent="")}let d=async F=>{if(i&&!e[F])throw Error(F);return new Response(e[F]||await f(()=>Jl(gm+F)))},p=async F=>{let G=await d(F).then(Z=>Z.arrayBuffer()),H=new Uint8Array(G);return H[0]===31&&H[1]===139?new Response(new Blob([G]).stream().pipeThrough(new DecompressionStream("gzip"))).json():new Response(G).json()},m=await p("cut.json"),v=async F=>{let G=await d(F+t).then(Z=>Z.arrayBuffer()),H=new Image;return H.src=URL.createObjectURL(new Blob([G],{type:"image/"+t.slice(1)})),await H.decode(),URL.revokeObjectURL(H.src),H},g=F=>{if(n.has(F)){let G=new $e;return G.anisotropy=4,Promise.resolve(G)}return c(v(F)).then(G=>{let H=new $e(G);return H.needsUpdate=!0,H.anisotropy=4,H})},_=F=>g(F).then(G=>(G.colorSpace=De,G.flipY=!0,G)),T=Object.keys(m),I=[];for(let F of[...n])m[F]||n.delete(F);let E=["car_F","car_L","car_R",...Em,"mom1_f","mom2_f","sis_f"];I.push("hand_skin","sleeve"),r=T.length-n.size+I.length+E.length+5;let[R,A,u,M,y,w,P]=await Promise.all([Promise.all(T.map(g)),Promise.all(I.map(_)),Promise.all(E.map(g)),c(d("car.dat").then(F=>F.arrayBuffer())),c(p("folk.json")),c(d("hand.dat").then(F=>F.arrayBuffer()).then(Qf)),c(v("billboard")),document.fonts.load("40px Fog","0123 abc").catch(()=>{})]),D=F=>F.filter(G=>!cp.has(G)).forEach(G=>d("v/"+G+".mp3").then(H=>H.arrayBuffer()).then(H=>Pp(G,H)).catch(()=>{}));i||D(_m);let N=Object.fromEntries(T.map((F,G)=>[F,R[G]])),B=Object.fromEntries(I.map((F,G)=>[F,A[G]]));E.forEach((F,G)=>{B[F]=u[G]}),await jy(N,m,B,w,P,M,y,n),i&&D(_m),(async()=>{let F=Ue.map((q,tt)=>tt),G=Ue.findIndex(q=>q.id===rs.get("at"));G>0&&F.push(...F.splice(0,G));for(let q of F){let tt=Ue[q];for(let gt=0;;gt++)try{i?.rest[q]&&Object.assign(e,await gu(i.rest[q],()=>{}));for(let xt of tt.need||[])if(n.has(xt)){let Gt=await v(xt);N[xt].image=Gt,N[xt].needsUpdate=!0,n.delete(xt)}D(tt.say.map(xt=>xt[1]).concat({farm:Jy,coast:["swap","swap2"],end:["mom4","closed"]}[tt.id]||[]));break}catch{if(gt>8)break;await new Promise(Gt=>setTimeout(Gt,3e3))}}if(!i){ac=await Promise.all(jp.map(q=>Jl(gm+"song/"+q+".mp3").then(tt=>new Response(tt).arrayBuffer()))),Rm();return}let H=new Set([...i.first,...i.rest].filter(Boolean).map(q=>new URL(q[0],location.href).href)),Z=await caches.open("window-surfer");for(let q of await Z.keys())/\/a\/[pr]\d/.test(q.url)&&!H.has(q.url)&&Z.delete(q);navigator.serviceWorker?.register("sw.js").catch(()=>{})})().catch(()=>{})}var Te={stop:0,kick:0,kv:0,roll:0,pop:0};async function jy(i,t,e,n,s,r,a,l){Mn=new Al({canvas:Cu,antialias:!0,powerPreference:"high-performance"}),Mn.toneMapping=ia,Mn.toneMappingExposure=1.12,Mn.sortObjects=!0,hn=new Br,fe=new pn(55,1,.04,2e3),hn.add(fe),at=new Fl(i,t,l),hn.add(at.g),rc=await yp(r,{F:e.car_F,L:e.car_L,R:e.car_R}),hn.add(rc.car),hn.add(new Kr(13624053,9075298,1.15)),hn.add(new ea(16773600,.25)),zi=new ta(16770749,3.3),zi.position.set(3.4,3,-1.6),zi.target.position.set(0,.8,0),hn.add(zi,zi.target),Em.forEach((h,f)=>{_i[h]=new kl(a[h],e[h],e[h+"_f"],rc.lit,f>4?8.4:f>2?6.3:0,h==="mom0"?.17:0),hn.add(_i[h].o)}),_i.sis.o.material.depthTest=!1,ep(n.hand.parts.skin.geo),qe=new Il(n.hand,{skin:e.hand_skin},.088),qe.rig=new Ll(qe),qe.g.visible=!1,hn.add(qe.g),qe.skin.material.roughness=.62,qe.skin.material.color.set(16773350);let c=new te(tp(),new _s({map:e.sleeve,roughness:1,side:2}));c.rotation.x=-Math.PI/2,c.position.set(.155,-.075,2.98),c.scale.setScalar(10),qe.g.add(c),qe.sleeve=c,un=xp(s),un.renderOrder=-398,un.material.depthWrite=!0,hn.add(un);{let h=document.createElement("canvas");h.id="gfx",h.style.pointerEvents="none",Me("fade").before(h),Ot=new Dl(Mn,hn,fe,qe,h),Ot.scheme(+(Wn("ink")??0)),Iu=new zl(Me("fade")),await Ot.warm([...Lu.map(f=>[f.n]),...Um.map(f=>[f[1]+"!","stencil"]),...Au.map(f=>[f,"scrawl"]),...["power line!","x10","x15","x20"].map(f=>[f,"stencil",f[0]==="x"?"main":"bone"]),...["slipped!","ow!","sketchy!","bonk!"].map(f=>[f,"paper","main"]),...["flap!","pipe dream!","the whole song!","saved!",...Object.values(Lm).map(f=>f[2])].map(f=>[f,"stencil","bone"]),["manual"],["nose manual"]])}ze=new Zl(at),cc=new $l(qe,hn),at.onPipes=h=>ze.arrive(h),Qy(),xm(),addEventListener("resize",xm),at.dist=200,at.onPlace=h1;for(let h in at.next)at.next[h]=180;if(at.next.rail=190,at.next.big=240,at.next.bill=420,at.next.car=at.next.wire=0,rs.has("at")&&at.jump(Math.max(0,Ue.findIndex(h=>h.id===rs.get("at")))),!window.WS_PACK){let h=0;for(let f of Ue)for(let d of[...f.bill,"CRACKER BARREL|"+f.cb,...f.id==="farm"?Qh:[]])Mn.initTexture(at.tex[at.board(d)]),++h%5===0&&await new Promise(p=>setTimeout(p))}let o=[new te(new Je(.01,.01),km()),new te(at.plane,at.tunM)];o.forEach(h=>{h.visible=h.frustumCulled=!1,h.position.z=-1,fe.add(h)});{let h=[...o,Fe.pie,...Ot.hull,Ot.quad,qe.g,cc.g],f=h.map(d=>d.visible);h.forEach(d=>{d.visible=!0}),Ru(0),Mn.render(hn,fe),h.forEach((d,p)=>{d.visible=f[p]})}+Wn("best")&&(Me("hi").textContent="high score "+yi(+Wn("best"))+"   best combo "+yi(+Wn("combo")||0),Me("hi").hidden=!1),Me("load").hidden=!0,Me("title").classList.add("ready"),Ru(0),requestAnimationFrame(Xm),rs.has("t")&&(xi=+rs.get("t"),pc(!0))}function xm(){let i=innerWidth,t=innerHeight,e=t>i&&matchMedia("(pointer:coarse)").matches;Wt.turned=e,e&&([i,t]=[t,i]),Object.assign(Me("stage").style,{width:i+"px",height:t+"px",transform:e?`translateX(${t}px) rotate(90deg)`:""}),Mn.setPixelRatio(Math.min(devicePixelRatio,i*t>9e5||window.WS_PACK?1.5:2)*.78**Su),Mn.setSize(i,t,!1),fe.aspect=i/t}var ss=8;function Qy(){let i=document.createElement("canvas");i.width=768,i.height=320;let t=new Bn(i);t.colorSpace=De;let e=new te(new Je(.42,.175),new ti({map:t,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}));e.renderOrder=50,fe.add(e);let n=ss+1,s=160,r=document.createElement("canvas");r.width=s*n,r.height=s;let a=r.getContext("2d"),l="rgba(28,42,52,";a.lineJoin=a.lineCap="round";for(let h=0;h<n;h++)for(let f=0;f<ss;f++){let d=f>=ss-h,p=f/ss*6.2832-1.5708,m=p+6.2832/ss,v=(p+m)/2,g=I=>Math.sin(f*7.3+I*4.1)*1.8,_=s*(h+.5)+Math.cos(v)*7,T=s/2+Math.sin(v)*7;a.beginPath(),a.moveTo(_,T);for(let I=0;I<=6;I++){let E=p+(m-p)*I/6,R=60+g(I);a.lineTo(_+Math.cos(E)*R,T+Math.sin(E)*R)}a.closePath(),d?(a.fillStyle=a.strokeStyle=l+".84)",a.lineWidth=3,a.fill()):(a.strokeStyle=l+".3)",a.lineWidth=2.5,a.stroke())}let c=new Bn(r);c.colorSpace=De,c.generateMipmaps=!1,c.minFilter=1006,c.repeat.x=1/n;let o=new te(new Je(.0875,.0875),new ti({map:c,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}));o.renderOrder=51,o.frustumCulled=!1,o.visible=!1,o.position.set((104/768-.5)*.42,(.5-160/320)*.175,5e-4),e.add(o),Fe={c:i,x:i.getContext("2d"),t,m:e,pie:o,big:"",small:"",key:"",want:0}}function Cs(i,t,e,n=1,s=""){let r=e!==void 0,a=r?120:0,l=620-a;if(Fe.pie.visible=r,r){let v=Et(Math.ceil(e*ss-.01),0,ss);Fe.pie.material.map.offset.x=v/(ss+1),Fe.pie.scale.setScalar(v<=3?1.06+.08*Math.sin(xi*22):1)}Fe.want=n;let c=i+"|"+t+"|"+a+s;if(c===Fe.key)return;Fe.key=c;let{x:o,c:h}=Fe,f=h.width,d=h.height;o.globalCompositeOperation="source-over",o.clearRect(0,0,f,d);for(let[v,g,_,T]of[[230,160,158,.85],[420,165,150,.75],[130,175,120,.5],[590,165,140,.55],...s?[[190,212,107,.85],[330,212,107,.8],[450,212,107,.6]]:[]]){let I=o.createRadialGradient(v,g,0,v,g,_);I.addColorStop(0,`rgba(232,240,244,${T})`),I.addColorStop(.6,`rgba(232,240,244,${T*.75})`),I.addColorStop(1,"rgba(232,240,244,0)"),o.fillStyle=I,o.fillRect(0,0,f,d)}o.globalCompositeOperation="destination-out",o.textBaseline="middle",o.lineJoin="round",o.fillStyle=o.strokeStyle="rgba(0,0,0,.93)";let[p,m]=r?i.split("  "):[i];if(s||m){let v=s?[[i,124,70,74],[t,70,82,160],...s.split("|").map((g,_)=>[g,56,82,224+_*52])]:[[p,132,190,125],[t,84,202,238]];m&&(o.font="132px Fog,cursive",v.push([m,150+Math.min(70,+m.slice(1)*4),190+Math.min(300,o.measureText(p).width)+34,118]));for(let[g,_,T,I]of v){let E=Math.max(120,736-T);o.font=_+"px Fog,cursive",o.lineWidth=_/20,o.globalCompositeOperation="destination-out",o.fillStyle=o.strokeStyle="rgba(0,0,0,.93)",o.strokeText(g,T,I,E),o.fillText(g,T,I,E),o.globalCompositeOperation="source-over",o.fillStyle="rgba(28,42,52,.74)",o.fillText(g,T,I,E)}Fe.t.needsUpdate=!0;return}o.font="150px Fog,cursive",o.lineWidth=7,o.strokeText(i,70+a,125,l),o.fillText(i,70+a,125,l),o.font="92px Fog,cursive",o.lineWidth=5,o.strokeText(t,82+a,235,l-20),o.fillText(t,82+a,235,l-20),o.globalCompositeOperation="source-over",o.fillStyle="rgba(28,42,52,.72)",o.font="150px Fog,cursive",o.fillText(i,70+a,125,l),o.font="92px Fog,cursive",o.fillText(t,82+a,235,l-20),o.globalCompositeOperation="destination-out",o.lineWidth=5;for(let[v,g]of[[118,34],[300,58]])o.beginPath(),o.moveTo(v+a,178),o.lineTo(v+a+1,178+g),o.stroke();Fe.t.needsUpdate=!0}var Ye=(i,t,e)=>new O(i,t,e),Is=0;function nn(i){let t=lp[i];Lp(i,e=>{Is=Math.max(Is,e+.35),dn.t=Math.max(dn.t,e-.05)}),bu.textContent=t,bu.classList.add("on"),Is=1.4+t.length*.062,dn={who:hp(i),t:Is-.9}}var dn={who:"",t:0},Kl=0,Ta=0,jl=0,Ea=0,Ql=0,Pu=0;function t1(i,t){Is-=i,Is<0&&bu.classList.remove("on"),dn.t-=i,Kl=Et(Kl+(Ta>.5||Ea?i:-i)*4),jl=Et(jl+(Ea?i:-i)*5);let e=a=>dn.who===a&&dn.t>0?Et(.05+.5*Math.abs(Math.sin(t*9.5)*Math.sin(t*4.3+1))):0,n=oe!=="ride"||x.t<2,s=Xe(0,1,Kl),r=Xe(0,1,jl);_i.mom0.update(t,n?1-Xe(.5,1,Kl):0,0),_i.mom1.update(t,n?s*(1-Xe(.5,1,jl)):0,e("mom")),_i.mom2.update(t,n?s*r:0,e("mom")),Ql=Et(Ql+(Pu?i:-i)*5),_i.dad.update(t,n?1-Xe(.5,1,Ql):0,0),_i.dad1.update(t,n?Xe(0,1,Ql):0,0),_i.sis.update(t,n?1:0,e("sis"))}var _u=new O(1,.79,.51),e1={snow:[.88,.92,.97],desert:[.95,.82,.68],egypt:[.96,.87,.7],safari:[.98,.82,.6],city:[.7,.7,.76],paris:[.86,.8,.84],japan:[.9,.87,.9],moon:[.02,.02,.03]},n1={snow:[900,.1,7],coast:[620,.5,6],desert:[380,.12,9],egypt:[420,.13,8],city:[260,.2,0],paris:[260,.12,0],climb:[500,.08,10]},xu=new O,vu=new O,wu=!0;function i1(i){let t=at.place,e=es.value,n=at.dark?.34+.12*Math.sin(Tr.elapsedTime*8):1,s=wu?1:1-Math.exp(-i*(at.dark||tc?6:.7));at.dark?tc=1.2:tc=Math.max(0,tc-i),xu.set(...t.day).multiplyScalar(n),at.dark&&xu.multiply(vu.set(1.15,.85,.55)),e.lerp(xu,s),Ol.value.lerp(vu.set(...e1[t.id]||[.8,.84,.86]),s),at.sky.m.uniforms.tint.value.lerp(vu.setScalar(t.dark?0:1),s),wu=!1,zi.color.setRGB(_u.x*e.x,_u.y*e.y,_u.z*e.z);let r=l=>Math.pow(Et(l,0,1.08),1.1);qe.skin.material.color.setRGB(r(e.x),.87*r(e.y),.79*r(e.z)),qe.sleeve.material.color.setRGB(r(e.x),r(e.y),r(e.z)),Fe.m.material.color.setRGB(Math.min(1,.3+.7*e.x),Math.min(1,.3+.7*e.y),Math.min(1,.3+.7*e.z));let a=n1[t.id]||[400,0,0];oe==="ride"&&Dp(a[0],at.dark?.3:a[1]*(ii()?1:.5),at.dark?0:a[2])}var tc=0,z={p:Ye(0,1.1,0),q:new we,tuck:0,tr:null,u:0,gb:0,gt:1,gr:0,bal:0,gun:0,bob:0,spread:1,vis:0,shake:0,lean:0,dip:0,vy:0,sq:0,sv:0,pop:0,down:0,wr:[0,0,0],wv:[0,0,0]},vm=new Qn,oc=Ye(),ec=Ye(),ym=new we,s1=Ye(0,0,1),nc=Ye(),Sr=new we,Lu=[{n:"360",p:40,d:.4,fl:1},{n:"heelflip",p:50,d:.36,kick:-1},{n:"kickflip",p:40,d:.36,kick:1},{n:"360 flip",p:90,d:.46,kick:1,tw:-1},{n:"backside 360",p:40,d:.4,fl:-1},{n:"shove-it",p:45,d:.36,sh:1},{n:"backflip",p:100,d:.52,roll:-1},{n:"frontflip",p:100,d:.52,roll:1}],Ls=i=>!!(i.fl||i.sh),Aa=[null,{n:"indy",on:"5-0 grind",a:[1.2,1.35,-.02],b:[1,.3,.06],t:[.25,.5,.35],w:-.2,r:.35,p:-.5},{n:"nosegrab",on:"nosegrind",a:[-.12,.06,-.1],b:[1.3,.8,.05],w:-.05,r:0,p:-.5},{n:"tailgrab",on:"tailslide",a:[1.25,.45,-.1],b:[-.1,.06,.1],w:.1,r:-.3,p:.5},{n:"method",on:"boardslide",a:[1.1,.95,-.3],b:[1.15,1.05,.28],t:[0,.4,.3],w:.4,r:-1.5,p:0},{n:"christ air",on:"crooked grind",a:[.12,.06,-.42],b:[.18,.06,.42],t:[-.3,.05,-.1],w:.6,r:.5,p:-.5}],r1=[2,5,5,5,3,4,4,4],Mm=[.2,.8,.9,.1],a1=(i,t,e,n,s,r,a,l)=>{let c=Math.max(1,Math.ceil(l*240)),o=l/c;for(let h=0;h<c;h++)i[e][n]+=(r*(s-i[t][n])-2*a*Math.sqrt(r)*i[e][n])*o,i[t][n]+=i[e][n]*o;return i[t][n]};function Cm(i,t,e,n,s,r=-.75){qe.g.visible=z.vis>.01;let a=qe,l=a.rig,c=z.gun,o=z.tuck,h=Math.sin(t*17)*.03*s+z.shake*Math.sin(t*70)*.2,f=Math.sin(t*2.3)*.07*s;s&&!z.down&&(z.sv+=Et(-(z.fall||0)*5+2.6,2.6,7)),!s&&z.down&&(z.pop=1),z.down=s,s||(z.fall=z.vy),z.pop=xe(z.pop,0,9,i);{let lt=Math.max(1,Math.ceil(i*240)),rt=i/lt;for(let Pt=0;Pt<lt;Pt++)z.sv+=(-280*z.sq-17*z.sv)*rt,z.sq+=z.sv*rt}let d=z.sq,p=s?0:Et(-z.vy*1.2),m=z.tr&&{m:z.tr,u:z.u,rep:z.rep},v=[m,z.mx].find(lt=>lt&&!Ls(lt.m)),g=[m,z.mx].find(lt=>lt&&Ls(lt.m)),_=lt=>lt?(lt.rep?lt.u:lt.u*lt.u*(3-2*lt.u))*Math.PI*2:0,T=v?.m,I=v?.u||0,E=_(v),R=Math.max(Math.sin(I*Math.PI),Math.sin((g?.u||0)*Math.PI)),A=Math.sin(E),u=T?.tw?A*T.tw:0,M=T?.tw?Math.cos(E):1,y=g?.m.sh?Math.sin(_(g))*g.m.sh:0,w=Math.sign(T?.kick||0),P=w?Xe(0,.16,I)*(1-Xe(.2,.36,I)):0,D=w?Xe(.2,.4,I)*(1-Xe(.58,.92,I)):0,N=T?.roll?Xe(0,.3,I)*(1-Xe(.62,.92,I)):0,B=g?.m.fl||0;z.sp=xe(z.sp||0,B?1:0,B?26:14,i);let F=z.sp*(1-c)*(1-.85*Math.max(P,D))*(1-.9*z.gb),G=B?Math.tanh(2.2*Math.sin(g.u*Math.PI*2))/.976*B:0,H=Aa[z.gt],Z=z.gb*(1-c),q=z.gr,tt=(lt,rt)=>qt(lt,rt??lt,Z),gt=o*(1-R*(T?.kick?.35:T?.tw||g?.m.sh?.75:0)),xt=(lt,rt)=>{let Pt=(rt>0?1.1:1.2)+rt*(h+f)-d*.9+gt*.12-p*.12,pe=(rt>0?.4:.46)+d*2+gt*(rt>0?.95:.65)-p*.15,Dt=rt>0?-.16:.13;if(rt<0?(Pt-=z.pop*.25,pe-=z.pop*.6):pe+=z.pop*.25,Pt+=u*rt*.55,pe+=Math.max(0,u*rt)*.7-R*Math.abs(u)*.15,Dt=Dt*M-rt*y*.1-R*rt*.04,w){let Kt=w===rt;Pt=Kt?qt(Pt+P*.3,-.22,D):Pt+D*.15,pe=Kt?qt(pe+P*.8,.04,D):pe+D*.35}Pt+=N*.2,pe+=N*.7;let le=rt>0?H.a:H.b,ge=rt>0?[-.17,0,-.12-G*.06]:[1.3,1.5,.02];l.finger(lt,qt(qt(tt(Pt,le[0]),rt>0?.04:.08,c),ge[0],F),qt(qt(tt(pe,le[1]),.05,c),ge[1],F),qt(qt(tt(Dt,le[2]),rt>0?-.03:.03,c),ge[2],F))};xt(2,1),xt(3,-1);let Gt=Et(o*.25+D*.45+R*.15+Z*.12-d*.5,-.15,.6)*(1-c);l.finger(4,1.32-Gt*.45,1.62-Gt*.5,.03),l.finger(5,1.36-Gt*.75,1.52-Gt*.6,.06);let J=[0,1,2,3].map(lt=>qt(qt(Mm[lt],H.t?.[lt]??(H.t?.2:Mm[lt]),Z)+[-.2,-.35,-.25,.1][lt]*(D+N*.3),[-.45+z.recoil*.75,.05+z.recoil*.4,-.35,.02][lt],c));[-.5,.05,-.4,0].forEach((lt,rt)=>{J[rt]=qt(J[rt],lt,F)}),l.finger(1,J[0],J[1],J[2],J[3]),l.move(i);let _t=(lt,rt)=>a1(z,"wr","wv",lt,rt,520,.75,i);a.rot("wrist.L",_t(0,Et(qt(qt(-.72-z.dip*.9+z.lean*.4+o*.25-d*.7+z.pop*.18+D*.22-P*.15+N*-.2+Z*H.w,-.05+z.recoil*.5,c),-.08,F),-1.25,.85)),_t(1,Et(u*.4+y*.6+G*.55,-.6,.6)),_t(2,qt(0,-.35,c))),vm.set(qt(.34+z.dip+z.lean*.15,.12+z.recoil*.25,c),n+z.bal*-.22+qt(r,r*.25,c)+y*.3+G*.16,qt(z.lean*.2,-.65,c),"YXZ"),ym.setFromEuler(vm),z.q.slerp(ym,1-Math.exp(-18*i)),a.g.quaternion.copy(z.q),a.g.position.set(0,0,0),a.g.updateMatrixWorld(!0),l.plant(s*(1-Z)*(1-c)*(1-R)),oc.set(0,0,0);for(let lt of[2,3])oc.addScaledVector(l.tip(lt,ec),lt===2?.5+q*H.p*Z:.5-q*H.p*Z);a.b["wrist.L"].getWorldPosition(nc),z.p.lerp(e,1-Math.exp(-40*i)),a.g.position.copy(z.p).sub(oc),a.g.position.y+=(1-Xe(0,1,z.vis))*-.35,z.bal=xe(z.bal||0,x.man&&!x.air?x.man.b:0,14,i);let St=z.bal*.5+(T?.roll||0)*E+G*1.05+w*(D*1.05-P*.3)+Z*H.r*(1-q*.55);St&&(nc.add(a.g.position),ec.copy(s1).applyQuaternion(z.q),Sr.setFromAxisAngle(ec,St),a.g.position.sub(nc).applyQuaternion(Sr).add(nc),a.g.quaternion.premultiply(Sr)),z.sl=xe(z.sl||0,(at.tilt||0)*(s?.9:.55),8,i),Math.abs(z.sl)>.004&&(Sr.setFromAxisAngle(ec.set(1,0,0),z.sl),a.g.position.sub(z.p).applyQuaternion(Sr).add(z.p),a.g.quaternion.premultiply(Sr)),l.skin()}z.recoil=0;var mT=new we,yn=Ye(),bm=Ye(-.2,1.05,-.5),Pn=Ye(.19,1.2,.84),Ps=62,me={on:-1,t:0,air:0,from:Ye(),arc:0,tap:!1},Sm=[[()=>Ye(-.5,1.212,-.27),()=>Ye(-.27,1.212,-.27),1.7,"cloth"],[()=>Tu(.08),()=>Tu(.92),2,"metal"],[()=>Ye(.26,1.212,-.27),()=>Ye(.5,1.212,-.27),1.6,"cloth"],[()=>Ye(.77,.948,.02),()=>Ye(.77,.948,.46),1.6,"plastic"]],Tu=i=>Ye(un.position.x+(i-.5)*un.scale.x,un.position.y+un.scale.y*352/1024,un.position.z),yu=(i,t=.43)=>i.clone().sub(Ft).setLength(Math.min(i.distanceTo(Ft),t)).add(Ft),o1=[[27,.43],[15.5,.92],[27,.43],[38,.43]],vi={},ic=(i,t)=>{vi[i]||(vi[i]=1,t())};function l1(i,t){let e=qt(-150,-33,1-Math.pow(1-Et(t/23),2.2))+Math.max(0,t-23)*.6;un.position.set(-.26+(e-Ft.z)*.285,-.35,e),un.scale.setScalar(8.6);let n=Xe(0,4.2,t);Pn.set(qt(.19,Ft.x,n),qt(1.2,Ft.y,n),qt(.84,Ft.z,n)),yn.set(-.1,1.05,-.6),Ps=qt(62,58,n),t>3.4&&yn.set(-.5,1.12,.5),t>4.6&&ic("s",()=>nn("sis1")),t>7.3&&(Ta=1,yn.set(.16,1.14,-.5),ic("h",()=>nn("honey"))),t>11.2&&(Ea=1,yn.copy(Tu(.5)).sub(Ft).normalize().add(Ft),yn.y+=0,ic("b",()=>nn("cracker")),Ps=34),t>13.6&&(Ta=.35),t>16.2&&(Ta=0,Ea=0),Pu=t>16.7&&t<20.2,t>17&&ic("d",()=>nn("dadwoo")),t>.9&&t<5?Me("skip").hidden=!1:Me("skip").hidden=!0;let s=null,r=0,a=0;if(t>18.2){me.on<0&&(me.on=0,me.t=0,me.arc=1,me.from.copy(yu(Ye(-.5,1,-.2))),me.tap=!1);let l=t-18.2;z.vis=Et(l*1.6);let c=o1[me.on];Ps=l<.5?34:c[0];let o=Sm[me.on];if(me.arc<1){me.arc=Math.min(1,me.arc+i/.78);let h=yu(o[0](),c[1]),f=Xe(0,1,me.arc);s=me.from.clone().lerp(h,f),s.y+=Math.sin(me.arc*Math.PI)*.1,z.tuck=Math.sin(me.arc*Math.PI),a=0,me.arc>=1&&(me.t=0,Zt("tick",.7))}else{me.t+=i;let h=Et(me.t/o[2]);if(s=yu(o[0]().lerp(o[1](),h),c[1]),z.tuck=xe(z.tuck,0,12,i),a=1,Ts(o[3],l>.5?.35:0),h>=1||me.tap&&h>.35){if(me.tap=!1,Ts("",0),Zt("pop",.5),me.from.copy(s),me.on===Sm.length-1)return Du();me.on++,me.arc=0}}z.dip=xe(z.dip,me.on===1?.5:0,5,i),yn.copy(s).sub(Ft).normalize(),yn.x+=[.05,0,.02,.12][me.on],yn.y+=[.03,.035,.03,.06][me.on],yn.normalize().add(Ft),r=-Math.atan2(s.x-Ft.x,Ft.z-s.z)*.8,Cm(i,t,s,r,a)}}var x={e:0,v:0,air:0,on:null,t:0,score:0,best:0,name:"",stun:0,gunCd:0,ended:0,boost:0,buf:0,since:1,did:[],used:{},gName:"",gHeld:0,show:0,pt:0,wob:0,fade:0,pw:{fast:0,star:0,sticky:0,x2:0},later:[]},as=[12,28,42,75],ii=()=>x.t<as[0]?0:x.t<as[1]?1:x.t<as[2]?2:x.t<as[3]?3:4,Hi=-.02,hc=i=>(i-Ft.x)/Math.cos(Hi),Sa=i=>Ft.z-hc(i)*Math.sin(Hi),wr=(i,t)=>(t-Ft.y)/hc(i);function Du(){Me("skip").hidden=!0,xi<24&&(hu(),Is=0,dn.t=0),oe="ride",Ta=Ea=Pu=0,x.best=+(Wn("best")||0),x.bestC=+(Wn("combo")||0),Object.assign(x,{t:+(rs.get("t")||0),pt:0,e:-.02,v:.75,air:1,boost:0}),Object.assign(z,{tr:null,dip:0,vis:1}),at.clearLeft(),un.visible=!1,Zt("pop")}var c1={farm:"home sweet home",climb:"the mountains",rushmore:"mount rushmore",canyon:"GRAND CANYON",mexico:"mexico????",snow:"snow!!",desert:"the desert",city:"the city",coast:"the ocean",japan:"japan??",egypt:"egypt???",holland:"holland",paris:"paris",safari:"africa",moon:"THE MOON",end:"cracker barrel"};function h1(i,t){x.pt=0,x.said=0,x.hi=oe==="ride"?2.6:0,x.ufo=0,t&&(Nu(!!i.swap),wu=!0)}function Nu(i){at.mirror!==i&&(at.mirror=i,Cu.style.transform=i?"scaleX(-1)":"",at.flipText())}function Im(i){x.pt+=i,x.hi=(x.hi||0)-i;let t=at.place,e=at.dist,n=at.bounds[0],s=n&&Ue[n.pi],r=n?n.s-e:1e9,a=t.say[x.said||0];if(a&&x.pt>a[0]&&dn.t<-.6&&(x.said=(x.said||0)+1,nn(a[1])),s?.swap&&!at.snap&&!at.mirror&&r<75&&!x.fade&&(x.fade=.001,nn("swap"),x.after="swap2"),at.mirror&&!t.swap&&!s?.swap&&!x.fade&&(x.fade=.6),s?.tunnel&&r<125&&x.cut!==n.s&&(x.cut=n.s,["japan","mexico","paris","moon"].includes(s.id)&&dn.t<-.4&&nn("cut")),x.fade){let l=x.fade;x.fade+=i;let c=x.fade>.55&&x.fade<1.5;Me("fade").classList.toggle("on",c),l<1.1&&x.fade>=1.1&&Nu(!at.mirror),x.fade>4.2&&(x.fade=0,x.after&&nn(x.after),x.after="")}if(t.id==="desert"&&x.pt>23&&!x.ufo&&(x.ufo=1,at.ufo()&&Zt("ufo")),x.t>(x.cbT||70)&&dn.t<-2&&!x.ended&&at.items.some(l=>l.name.startsWith("b:CRACKER")&&l.z>-14&&l.z<-4)&&(x.cbT=x.t+55,x.cbN=(x.cbN||0)+1,nn("dadcb"+((x.cbN-1)%3+1))),x.later=x.later.map(([l,c])=>[l-i,c]),x.later[0]?.[0]<0&&dn.t<-.35&&nn(x.later.shift()[1]),t.id==="climb"&&x.pt>12&&!x.ufo&&(x.ufo=1,!vi.foot&&!at.late.has("bigfoot")&&Math.random()<.6&&(vi.foot=1,at.add("bigfoot",tn.bigfoot.x,e+110),Bi("sisfoot",9),Bi("dadfoot",10))),at.setAt&&e>at.setAt-62&&(at.setAt=0,x.later=[],Bi("sisfilm",.1),Bi("dadfilm",.2),Bi("momfilm",.3)),t.id==="moon"&&x.pt>3&&!x.ufo&&(x.ufo=1,at.add("monolith",tn.monolith.x,e+80,{flat:1}),Bi("dadmono",5)),t.id==="farm"&&x.pt>70&&!x.ufo&&(x.ufo=1,at.pig()),at.endAt&&e>at.endAt-13&&!x.ended&&(x.ended=.01,Fm(),nn("mom4"),Ts("",0),x.best=Math.max(x.best,Math.round(x.score)),Wn("best",x.best),x.seq=0),x.ended){x.ended+=i;for(let[l,c]of[[4.5,"closed"],[8,"sis14"],[11.5,"cut"]].slice(x.seq))x.ended>l&&(x.seq++,nn(c),c==="closed"&&Zt("sad"));x.ended>13.5&&(x.ended=0,at.endAt=0)}}function Wn(i,t){try{if(t===void 0)return localStorage.getItem("ws_"+i);localStorage.setItem("ws_"+i,t)}catch{}}var Rt={pts:0,set:new Set,rep:0,t:0,mt:0,get x(){return this.set.size+(this.rep/2|0)}},Uu=2.4;function Ln(i,t,e=t){if(x.name=x.raw=t,x.nameT=1.6,x.show=1.2,ii()<3)return;x.pw.x2>0&&(i*=2);let n=Rt.x;Rt.pts+=i;let s=Rt.set.has(e);s?Rt.rep++:Rt.set.add(e),Rt.t=Math.max(Rt.t,u1(s?i/2:i)),Rt.x>n&&Rt.x>1&&(Up(Rt.x-2,.55),Te.pop=1,x.card=null),x.name=t+(Rt.x>1?"  x"+Rt.x:"")}var Fu=1.4,u1=i=>Math.min(Uu,.55+.107*Math.sqrt(Math.max(0,i)));function Pm(){Rt.pts=0,Rt.set.clear(),Rt.rep=0,Rt.t=0,Rt.mt=0,x.wob=0,x.man=null}var Lm={soda:["fast",14,"fast hands!"],goldstar:["star",10,"invincible!"],stickyhand:["sticky",1e9,"sticky hand!"],mixcd:["x2",14,"double points!"]},wa=i=>i.d*(x.pw.fast>0?.62:1);function Dm(i){let[t,e,n]=Lm[i.name];i.got=1,x.pw[t]=e;for(let s=0;s<9;s++)at.puff(i.X-.1,i.y+i.H/2,i.z,"spark",i.H*K(.1,.3),{vx:K(-1,1),vy:K(-1,3)*i.X/6,vz:K(-3,1)*i.X/6,gv:4,life:K(.3,.6)});i.s=-1e5,Ln(100,n,i.name),Ot.word(n,{big:1,style:"stencil",col:"bone"}),Ot.burst("zap",{size:1.3,life:.6}),Zt("power",.9),Te.pop=1,ye(1,90)}function uc(){return x.pw.star>0?(Zt("ding",.4),!0):!(x.pw.sticky>0)||Rt.x<2?!1:(x.pw.sticky=0,Rt.t=Uu,x.name=x.raw="saved by the sticky hand",x.show=1.6,Ot.word("saved!",{big:1,style:"stencil",col:"bone"}),Zt("splat",.7),Zt("power",.4),!0)}var wm=()=>{let i=x.pw,t=[];return i.star>0&&t.push("invincible "+Math.ceil(i.star)),i.x2>0&&t.push("double points "+Math.ceil(i.x2)),i.fast>0&&t.push("fast hands "+Math.ceil(i.fast)),i.sticky>0&&t.push("sticky hand ready"),t[0]||""},Nm=()=>In.on&&Wl()>.05?"   song "+Math.min(100,Math.floor(Wl()*100))+"%":"",Um=[[12e4,"HOLY CRACKERS"],[45e3,"totally tubular"],[15e3,"gnarly"],[4e3,"radical"],[800,"sweet"]];function Fm(){if(!Rt.pts)return;let i=Math.round(Rt.pts*Rt.x/5)*5,t=Rt.x;x.score+=i,t>1&&Om("+"+yi(i),yi(Rt.pts)+" x"+t+Nm(),i),ya(1),Pm();let e=Um.find(n=>i>=n[0]);if(x.last=i,!e){t>1&&(x.name="+"+i,x.nameT=x.show=1.2);return}x.name=e[1]+"!  +"+i,x.nameT=x.show=2.2,Ot.word(e[1]+"!",{big:1,style:"stencil"}),Ot.doodles(i>=45e3?5:i>=15e3?3:1),Ot.burst("brush",{size:1.4,life:.8}),Ot.cut(.9),Zt(i>=15e3?"horn":"ding",.8),ye(1,160),i>=4e3&&dn.t<-1.5&&x.t>(x.boo||0)&&(x.boo=x.t+25,(Math.random()<.6||!vi.nob)&&(vi.nob=1,x.nob=1.6))}var yi=i=>String(Math.round(i));function Om(i,t,e){let n=e>x.bestC,s=x.score>x.best&&x.best>0;n&&(x.bestC=e,Wn("combo",e)),x.score>x.best&&(x.best=Math.round(x.score),Wn("best",x.best)),x.card={t:3.2,big:i,small:t,foot:[n?"new best combo!":x.bestC?"best combo "+yi(x.bestC):"",x.best?(s?"new high score ":"high score ")+yi(x.best):""].filter(Boolean).join("|")||" "},n&&e>2e3&&(Zt("ding",.7),Te.pop=1)}function dc(i){let t=Rt.pts*Rt.x;Rt.x>1&&Om(i,"lost "+yi(t)+"  (x"+Rt.x+")"+Nm(),0),ya(0),Pm(),x.name=i,x.raw="",ii()>1&&(Ot.word(i+"!",{style:"paper",col:"main"}),Ot.burst("splat",{size:1.1}),Ot.add({cv:Ot.mark("cross"),x:.84,y:.8,rot:.1,w:.15,life:.9})),x.nameT=x.show=1.2,t>250&&(Zt("sad",.8),x.name=i+"  -"+Math.round(t/5)*5,x.show=x.nameT=1.8)}function d1(i){if(i.pooped||ii()<2)return;i.pooped=1,Zt("fart"),i.shake=.5;let t=i.flip?-1:1,e=i.name==="elephant"?1.7:1;for(let n=0;n<7;n++)at.puff(i.X-.2,i.y+i.H*.62,i.z+t*i.W*.4,"poop",K(.16,.34)*e,{vx:-K(.4,3.4),vy:K(1.5,3.8),vz:-at.v+K(-2,3),vr:K(-9,9),gv:9,life:1.4});x.splat=[.42,.55+K(.2)],x.splatS=e,x.ew=1.5,Ln(120,i.name==="elephant"?"JUMBO POOP":i.name==="spacecow"?"SPACE POOP":i.name==="cow"?"COW POOP":i.n+" poop","poop"+i.name)}var lc=[],f1,km=()=>new ti({map:f1||=p1(),transparent:!0,depthWrite:!1,depthTest:!1});function p1(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=(s,r,a)=>{let l=t.createRadialGradient(s-a*.3,r-a*.35,a*.08,s,r,a);l.addColorStop(0,"#a06a33"),l.addColorStop(.6,"#6b3f18"),l.addColorStop(1,"#4a2a0d"),t.fillStyle=l,t.beginPath(),t.arc(s,r,a,0,7),t.fill()};for(let s=0;s<46;s++){let r=K(6.3),a=30+Math.pow(Math.random(),1.6)*88;e(128+Math.cos(r)*a,104+Math.sin(r)*a*.8,K(3,9))}t.fillStyle="#5d3614",t.beginPath();for(let s=0;s<=40;s++){let r=s/40*6.283,a=56+14*Math.sin(r*3+1)+11*Math.sin(r*7)+(s%40?K(-7,7):0);t.lineTo(128+Math.cos(r)*a*1.15,104+Math.sin(r)*a*.85)}t.fill();for(let[s,r,a]of[[92,74,13],[118,118,9],[146,52,16],[171,92,8]])t.beginPath(),t.roundRect(s,110,a,r,a/2),t.fill();t.globalCompositeOperation="source-atop";for(let s=0;s<60;s++){let r=K(60,196),a=K(50,215),l=K(5,20),c=t.createRadialGradient(r,a,0,r,a,l);c.addColorStop(0,s%3?"rgba(130,82,36,.5)":"rgba(50,26,8,.5)"),c.addColorStop(1,"rgba(90,54,20,0)"),t.fillStyle=c,t.fillRect(r-l,a-l,l*2,l*2)}t.fillStyle="rgba(255,235,200,.4)";for(let[s,r,a]of[[100,82,9],[124,72,5],[150,92,4]])t.beginPath(),t.ellipse(s,r,a,a*.55,-.5,0,7),t.fill();let n=new Bn(i);return n.colorSpace=De,n}function m1(){let i=.1*K(.8,1.3)*(x.splatS||1),t=new te(new Je(i,i),km());t.renderOrder=49,t.rotation.z=K(-.3,.3);let e=Math.tan(fe.fov*Math.PI/360)*.5;t.position.set(K(-.3,.6)*e*fe.aspect,K(.1,.7)*e,-.5),fe.add(t),lc.push({m:t,t:0}),Zt("splat"),ye(.8,80)}function g1(i){x.splat?.length&&(x.splat[0]-=i)<0&&(m1(),x.splat=x.splat.slice(1).map(t=>t-.42+K(.05)));for(let t of[...lc])t.t+=i,t.m.position.y-=i*.012*Math.min(1,t.t),t.m.scale.y=1+t.t*.06,t.m.material.opacity=Et((6-t.t)/1.5),t.t>6&&(fe.remove(t.m),t.m.geometry.dispose(),t.m.material.dispose(),lc.splice(lc.indexOf(t),1));x.ew>0&&(x.ew-=i)<=0&&dn.t<-1&&x.t>(x.ewT||0)&&(x.ewT=x.t+40,nn("poop"),vi.dp||(vi.dp=1,x.dp=4.2)),x.dp>0&&(x.dp-=i)<=0&&nn("dadpoop"),x.nob>0&&(x.nob-=i)<=0&&dn.t<-.3&&nn("nobody")}var _1=.86,x1=.98;function Ou(){let i=x.free?Et(x.slope*.5,-.1,.4):0,t=Math.max(.29,Math.min(_1,x1-x.e));x.push=(Math.sqrt(1.1664-.36*(3.3496-7*t))-1.08)/.18+.13,x.air=1,x.v=1.06+i,x.boost=.3,x.on=null,x.buf=0,x.man=null,x.mq=null,x.tl=9,x.did=[],x.gName="",x.gHeld=0,x.wob*=.6,Zt("pop",.8),ii()&&ye(.5,30)}Vp(()=>{if(oe==="intro"){xi>.7&&Du();return}if(oe==="ride"){if(os.m){ze.flap()&&(Zt("leaf",.8),ye(.4,30));return}!x.air&&x.since>.12?Ou():x.buf=.13}});var Au=["sick!","oh snap!","dude!","tight!","all that!","no way!","boo-yah!","off the hook!"];function Bm(i){oe==="ride"&&(Ot.cut(i.d+.1),Ot.burst(i.roll?"spray":i.kick?"brush":"splat",{size:1,life:i.d+.12}),Ot.word(i.n))}function Eu(i){Bm(i),x.man=null,z.tr=i,z.u=0,z.rep=0,z.next=z.mx=null,oe==="ride"&&(x.did.push(i),Zt("tick",.5),ii()&&ye(.25,20))}var ki={pull:3,grow:1.3,tired:.22,push:4,nudge:.45,kick:2.2,drag:.35,wob:3},zm=i=>1+(i*x.man.b<0?ki.kick*Et((Math.abs(x.man.b)-.28)/.5):0),Hm=i=>{x.man.v+=i*ki.nudge*zm(i)};function Gm(i,t=0){let e=x.on?.id==="ground"||!(x.on?.it?.line||/^(wire|lights|catwalk)$/.test(x.on?.id)),n=t>1&&!e?Aa[t].on:e?i>0?"nose manual":"manual":i>0?"nosegrind":"5-0 grind";x.man={dir:i,b:i*.22,v:i*.3,t:0,held:t,nm:n},x.mq=null,z.gt=t||(i>0?2:3),Ln(e?40:60,n),Ot.word(n),Ot.cut(.5),Zt("tick",.7),ye(.4,40)}function v1(i,t){let e=x.man;e.t+=i,Rt.mt+=i;let n=Et(Wt.push+Wt.pad,-1,1),s=ki.pull+Math.min(6,e.t*ki.grow+Rt.mt*ki.tired);e.v+=(s*e.b+n*ki.push*zm(n)+(Math.sin(xi*2.3)*.3+Math.sin(xi*5.1)*.2)*ki.wob*(1+e.t*.15+Rt.mt*.06))*i,e.v*=Math.exp(-ki.drag*i),e.b+=e.v*i,z.shake=Math.max(z.shake,Math.max(0,Math.abs(e.b)-.55)*.8),t>=3&&(Rt.pts+=i*60,Rt.t=Math.max(Rt.t,Fu)),Math.abs(e.b)>1&&uc()&&(e.b=0,e.v=0),Math.abs(e.b)>1&&(x.man=null,dc("slipped"),z.want=0,z.shake=1,ye(1,120))}function Tm(i){x.did.push(i),Zt("tick",.4),Ot.cut(i.d+.1),ye(.2,18)}function y1(i){Bm(i),z.mx={m:i,u:0,rep:0},x.mixd=1,x.did.push(i),Zt("tick",.5),ye(.3,20)}function M1(i){let t=r=>oe==="ride"&&x.air&&Wt.held.has(Lu.indexOf(r))&&x.tl>wa(r)*.7,e=z.mx;if(e&&(e.u+=i/(wa(e.m)*(e.rep?.82:1)),e.u>=1&&(t(e.m)?(e.u-=1,e.rep++,Tm(e.m)):z.mx=null)),!z.tr||(z.u+=i/(wa(z.tr)*(z.rep?.82:1)),z.u<1))return;if(!z.next&&t(z.tr))return z.u-=1,z.rep++,Tm(z.tr);let n=z.next,s=z.mx;z.tr=z.next=null,n&&x.air&&x.tl>wa(n)*.5?(Eu(n),z.mx=s):s&&(z.tr=s.m,z.u=s.u,z.rep=s.rep,z.mx=null)}Xp(i=>{if(os.m){i===2&&ze.flap()&&Zt("leaf",.8);return}let t=Lu[i],e=Wt.push||Wt.pad||Wt.kind==="pad"?i===2?1:i===6?-1:0:0;if(oe==="ride"&&!x.ended){if(x.man&&!x.air&&e)return Hm(e);if(!x.air&&e&&ii())return Gm(e);if(x.air&&x.tl<wa(t)*(e?.8:.5)){e&&(x.mq={dir:e,t:.5});return}}if(oe==="intro"){z.tr||Eu(t);return}if(!(oe!=="ride"||x.ended)){if(!x.air){if(x.since<=.12)return;Ou()}x.man=null,z.tr?Ls(t)!==Ls(z.tr)?z.mx||y1(t):z.u>.35&&(z.next=t):Eu(t)}});qp(i=>{if(os.m){z.want=0;return}if(oe==="ride"&&x.man&&!x.air){!i&&x.man.held?(x.man=null,z.want=0,Rt.t=Math.max(Rt.t,Fu)):(i===4||i===8)&&Hm(i===4?1:-1);return}z.want=i?i===1?1:r1[i-2]:0,z.want&&(z.gt=z.want,x.air&&(x.gName!==Aa[z.gt].n&&(Ot.word(Aa[z.gt].n),Ot.burst("spray",{life:.7})),Ot.cut(.8),x.gName=Aa[z.gt].n))});var b1=(i,t)=>{let e=[];for(let n of i){let s=t?e.find(r=>r.m===n):e[e.length-1];s&&s.m===n?s.k++:e.push({m:n,k:1})}return e.map(({m:n,k:s})=>s===1?n.n:n.n.includes("360")&&!n.kick?n.n.replace("360",360*s):(s===2?"double ":s+"x ")+n.n)};function Am(){let i=x.did,t=z.tr&&z.u<.78||z.mx?.u<.78,e=x.mixd;if(x.mixd=0,x.did=[],z.next=null,t&&!uc()){ii()>=1&&dc("sketchy"),z.shake=.7,ii()&&ye(.8,90),x.gName="",x.gHeld=0;return}e&&i.sort((o,h)=>Ls(h)-Ls(o));let n=b1(i,e),s=x.gName&&x.gHeld>.12;if(s&&n.push(x.gName),!n.length)return;let r=s?40+160*x.gHeld:0,a=o=>{let h=x.used[o.n]||0;return x.used[o.n]=h+1,o.p/(1+h*.25)},l=r;for(let o of i)l+=a(o);e&&(l*=1.5);for(let o in x.used)i.some(h=>h.n===o)||(x.used[o]=Math.max(0,x.used[o]-.5));let c=e&&n.length===2&&!s&&!n[1].includes("360")?n.join(" "):n.join(" + ");n.forEach((o,h)=>Ln(h?0:l,c,o)),Te.stop=Math.min(.09,.03+l/4e3),Te.kv-=Math.min(.5,.16+l/900),Ot.burst("scratch",{size:1.2,life:.35}),(n.length>1||s&&x.gHeld>.5)&&Ot.word(Au[Math.random()*Au.length|0],{style:"scrawl"}),x.gName="",x.gHeld=0}Wp(()=>{if(oe!=="ride"||os.m||ii()<4||x.gunCd>0||x.ended)return;x.gunCd=.38,z.gunT=.75,z.recoil=1,Zt("bang"),ye(1,90),Ot.word("bang!",{style:"stencil",col:"bone"}),Ot.burst("scratch",{size:1.3,life:.3}),Ot.cut(.4);let i=null,t=.34;for(let e of at.items){if(e.dead||!(e.D.k==="hit"||e.D.shot)||e.X<3||e.X>9)continue;let n=Math.atan2(Ft.z-e.z,e.X-Ft.x);if(n<-.3||n>1.15)continue;let s=wr(e.X,e.y+e.H*.7),r=Math.abs(s-x.e)+Math.abs(n-.35)*.18;r<t&&(t=r,i=e)}i&&(at.shatter(i),setTimeout(()=>Zt(i.D.snd==="moo"?"thunk":i.D.snd,1),40),Ln(i.D.pts*1.5,"bang  "+i.n),fc(i))});function fc(i){i.name==="portapotty"&&x.t>(x.occ||0)&&(x.occ=x.t+30,nn("occupied"));let t={payphone:"dadphone",couch:"momcouch",taco:"dadtaco"}[i.name],e=at.place.say[x.said||0];t&&!vi[t]&&dn.t<-.6&&!(e&&x.pt>e[0]-4)&&(vi[t]=1,nn(t))}var S1={snow:["snow","fresh powder"],desert:["sand","the dirt"],egypt:["sand","the sand"],city:["stone","the street"],paris:["stone","le street"],moon:["moon","moon dust"],coast:["sand","the edge"]},os={m:0,w:0,say:0};function w1(i,t,e){let n=ze.update(i,Sa(hm),at.v,e>=3&&!x.ended&&!at.mirror);at.busy=ze.here?1:0,n==="start"&&(x.man=null,x.mq=null,z.want=0,Ln(60,"two hands","bird"),Ot.word("flap!",{big:1,style:"stencil",col:"bone"}),Bi("sisplumb",1.4),Bi("dadplumb",1.5)),(n==="pipe"||n==="half")&&(Ln(120,"pipe "+ze.n+" of "+Ma,"pipe"+ze.n),Zt("pop",.5),Te.stop=.03,Ot.burst("scratch",{life:.3}),n==="half"&&Zt("beep",.6)),n==="bonk"&&(Zt("metal",1),ye(1,160),z.shake=1,Te.kv-=.4,uc()?ze.bounce():(ze.crash(),dc("bonk"))),n==="done"&&(Ln(3e3,"pipe dream","pipedream"),x.pw.star=Math.max(x.pw.star,5),Ot.word("pipe dream!",{big:1,style:"stencil",col:"bone"}),Ot.doodles(5),Zt("horn",.8),ye(1,200));let s=ze.on===1?1:0;if(os.m!==s?(z.vis=xe(z.vis,0,17,i),z.vis<.07&&(os.m=s,z.tr=z.next=z.mx=null,x.did=[],x.gName="",s||(cc.hide(),x.e=ze.e,x.v=.25,x.air=1,x.boost=0,x.on=null,x.lift=void 0,delete x.lift))):z.vis<1&&(z.vis=Math.min(1,xe(z.vis,1.02,11,i))),!os.m)return!1;x.e=ze.e,x.air=1,x.on=null,Rt.pts&&(Rt.t=Math.max(Rt.t,Fu)),Ts("",0),Iu.set(!1,0,at.mirror),x.nameT-=i,Te.roll=0;let r=Wt.kind==="pad"?"A":Wt.kind==="mouse"?"space":"tap";Cs(yi(Math.round(Rt.pts/25)*25)+"  x"+Math.max(1,Rt.x),ze.flown?x.show>0?x.raw:"pipe "+ze.n+" of "+Ma:r+" = flap",1);{let o=ze;o.wv+=(170*((o.v>.1?.75:.35+Math.sin(t*3)*.12)-o.wing)-15*o.wv)*i,o.wing=Et(o.wing+o.wv*i,-1,1.1)}let a=ze.e,l=Ye(Math.cos(Hi),a,-Math.sin(Hi));Pn.copy(Ft),ku=5,Hi=-.02,yn.set(Pn.x+Math.cos(.36),Pn.y-.02+a*.3,Pn.z-Math.sin(.36)),Ps=56;let c=Pn.clone().addScaledVector(l,.6);return c.y+=(1-Xe(0,1,z.vis))*-.42,cc.pose(i,c,.2,ze.wing,t,Et(ze.v*.16,-.16,.12)),Vm(e),!0}function Vm(i){let[t,e]=cu();tm(t,e,i>=3&&!x.ended?Rt.x:0,Rt.t/1.2,dn.t>0)&&(Ln(5e3,"the whole song","song"+In.laps),Ot.word("the whole song!",{big:1,style:"stencil",col:"bone"}),Ot.doodles(5),Ot.burst("brush",{size:1.4,life:.9}),Zt("horn",.5),ye(1,250))}var Bi=(i,t)=>x.later.push([t,i]);function T1(i,t){x.t+=i;let e=ii();x.stun-=i,x.gunCd-=i,z.gunT=(z.gunT||0)-i,z.gun=xe(z.gun,z.gunT>0?1:0,22,i),z.recoil=xe(z.recoil,0,12,i),x.buf-=i,x.since+=i,x.air&&z.want&&z.gb>.5&&(x.gHeld+=i),z.gr=xe(z.gr,x.air?0:1,16,i),x.show-=i,Rp([0,.3,.75,1,1][e]),Im(i),g1(i);let n=at.at(at.dist)?.o.lane,s=S1[at.place.id]||["leaf","the ground"];Ot.up=Rt.pts?Et((Rt.x-1)*.14+.001):0,x.mq&&(x.mq.t-=i)<0&&(x.mq=null),at.phase=e,x.run=xe(x.run??at.v,x.ended?0:e<3?10.8:11.4+Math.min(3,(x.t-as[2])/70),x.ended?.8:.5,i),at.v=x.run*(1+(x.mo||0));for(let y in x.pw)x.pw[y]>0&&(x.pw[y]-=i);if(Ot.gild(x.pw.star>0),w1(i,t,e))return;let r=[],a=(y,w,P,D,N,B,F)=>r.push({id:y,X:w,e:wr(w,P),name:D,snd:N,stick:B,it:F}),l=null;for(let y of at.items){if(y.dead||y.X<3)continue;let w=Sa(y.X);if(y.name==="wire"){if(y.near){let B=(y.z-w)/y.len;B>=-.02&&B<=1.02&&a("wire",y.X,y.y-y.sag*4*B*(1-B),y.near,"zap",.06,y)}continue}if(y.name==="tunnel"){Math.abs(y.z-w)<y.W/2&&(a("tunnel",7.5,1,"tunnel ledge","stone",.05,y),a("lights",7.5,_p,"tunnel lights","metal",.05,y));continue}if(y.D.pw){!y.got&&e>=3&&Math.abs(y.z-w)<y.W*.5+y.X*.17&&Math.abs(wr(y.X,y.y+y.H/2)-x.e)<.22&&Dm(y);continue}if(y.name==="pole"||y.name==="pylon"||y.D.k==="soft"||y.D.k==="none"&&!y.D.top||y.bg&&!y.D.top)continue;let P=at.topAt(y,w);if(P===null&&x.air&&x.v<0&&!y.line&&(P=at.topAt(y,w+.3)??at.topAt(y,w-.3)),y.D.slide&&(x.drag===y||x.caught===y)&&Math.abs(w-y.z)<y.W*.6&&(P=at.topAt(y,y.z+Et(w-y.z,-y.W*.2,y.W*.2))),P===null)continue;let D=wr(y.X,P);if(y.line){a(y.line,y.X,P,y.line,{"guard rail":"metal",corn:"leaf",railing:"metal",barrier:"stone",snowbank:"snow"}[y.line]||"wood",.055,y),D-x.e>.02&&D-x.e<.26&&!(x.air&&x.v>0)&&(x.lift=Math.max(x.lift??-1,D));continue}if(P-y.y<y.H*.08)continue;if(y.name[1]===":"&&a("catwalk",y.X,y.y+y.H*jh,"catwalk","metal",.03,y),y.name[1]===":"&&x.air&&x.v<0){let B=wr(y.X,y.y+y.H*jh);x.e<B&&x.e>B-.06&&(x.lift=Math.max(x.lift??-1,B))}let N=y.D.k;if(y.D.top&&!y.br&&(x.on?.it===y||x.caught===y||x.air&&x.v<0&&x.e>=D-.05)){a(y.name,y.X,P,y.n,y.D.snd,.035,y),x.e<D-.004&&(x.air||x.caught===y)&&(x.caught=y,x.lift=Math.max(x.lift??-1,D));continue}N==="hit"?x.e<D-.006?l=y:x.air&&x.v<0&&x.e+x.v*i<=D+.01&&A1(y,e):N==="ride"&&(y.X>9?a(y.name,y.X,P,y.n,y.D.snd,.035,y):(a(y.name,y.X,P,y.n,y.D.snd,.09,y),x.e<D-.004&&x.e>wr(y.X,y.y+.1)&&!(x.air&&x.v>0)&&(e&&!y.touched&&(ye(.8,90),Zt(y.D.snd==="moo"?"thunk":y.D.snd,.8),y.shake=e>1?.4:0),y.touched=1,x.lift=Math.max(x.lift??-1,D))))}if(r.some(y=>y.id==="catwalk"))for(let y=r.length;y--;)r[y].id==="wire"&&r[y].X>13&&r.splice(y,1);if(a("ground",Kh+1.9,0,s[1],s[0],.03),x.tl=9,x.air){let y=-1;for(let w of r)w.e<=x.e+.01&&w.e>y&&(y=w.e);if(y>-1){let w=Math.max(0,x.v),P=x.e+w*w/7,D=Math.max(0,P-y);x.tl=w>0?w/3.5+Math.sqrt(2*D/5.2):(x.v+Math.sqrt(x.v*x.v+10.4*D))/5.2}}let c=x.e,o=null;if(x.lift!==void 0)x.air&&(x.air=0,x.since=0,Am()),x.e=Math.min(x.lift,x.e+i*2.4),x.v=0,delete x.lift;else if(x.air){if(x.boost=Wt.hold?x.boost-i:0,x.v-=(x.boost>0&&x.v>0?-x.push:x.v>0?3.5:5.2)*i,x.e+=x.v*i,x.fell=-x.v,x.v<0)for(let y of r)c>=y.e-.012&&x.e<=y.e+.004&&(!o||y.e>o.e)&&(o=y);if(o){x.air=0,x.since=0,x.v=0,x.e=o.e;{let y=Et((x.fell||0)/2.4);if(Te.kv-=e?.1+y*.5:0,e&&ye(.45+y*.5,40+y*60),Zt(o.snd==="metal"?"metal":"thunk",e?.4+y*.55:.2),e>1&&y>.3&&o.X<13)for(let w=0;w<3+y*7;w++)at.puff(o.X-.1,Ft.y+o.e*hc(o.X),Sa(o.X)+K(-.2,.2),o.snd==="metal"?"spark":"dust",K(.08,.3),{vx:K(-1.4,.6),vy:K(.5,2.6),vz:K(-3,2),gv:6,life:K(.25,.5)})}Am(),x.buf>0&&o.X<9&&(Ou(),o=null)}}else{for(let y of r){let w=x.on?.id===y.id,P=y.e-x.e;P>(w?-.045:-.03)&&P<(w?.07:.03)&&(!o||w&&x.on.id!==o.id||w===(x.on?.id===o.id)&&y.e>o.e)&&(o=y)}o?x.e=xe(x.e,o.e,30,i):(x.air=1,x.v=x.free?Et(x.slope*.8,-.9,.7):0,x.boost=0,x.did=[])}x.e=Et(x.e,-.44,1.3);let h=x.e-c;x.slope=xe(x.slope||0,o&&!x.air?Et(h/i,-1.5,1.5):0,14,i),x.free=o&&o.id!=="ground"&&!o.it?.line&&o.id!=="wire",x.mo=Et(xe((x.mo||0)-h*(x.air?.32:.9),-(at.tilt||0)*1.6,.45,i),-.3,.5),(o||x.air)&&(x.caught=null);let f=o?.it?.D.slide?o.it:null;x.drag&&x.drag!==f&&!x.drag.br&&!x.drag.dead&&(x.drag.touched=1,at.tip(x.drag,.5)),f!==x.drag&&(x.dragT=0),x.drag=f,f?(x.dragT+=i,f.vs=at.v*(1-Math.min(.5,x.dragT*.3))):x.caught?.D.slide&&(x.caught.vs=at.v);let d=o&&Math.abs(x.e-o.e)<.02,p=o?.id==="ground",m=d&&x.man;if(d){if(x.on?.id!==o.id||o.it&&x.on.it!==o.it&&o.id!=="wire"&&!o.it.line&&o.id!=="tunnel"){e&&(ye(.4,25),Zt("tick",.5));let w=o.it;if(p)x.show>0||(x.name=o.name,x.nameT=1.2);else{let P=o.id==="wire"?300:o.id==="lights"?150:w?.D.pts||25,D=x.show>1.1?x.raw:"";Ln(P,D?o.it?.line?D:D+" + "+o.name:o.name,o.id),w&&w.vs&&Math.random()<.4&&Zt("beep"),w?.D.snd&&!w.met&&e&&(w.met=1,/^(moo|burro|phone|elephant|yeti|duck|cat|gull|splat)$/.test(w.D.snd)&&Zt(w.D.snd,.9)),w&&pp.has(w.name)&&d1(w),w&&e>1&&fc(w),e>1&&(o.id==="wire"?(Ot.word(o.name+"!",{big:1,style:"stencil",col:"bone"}),Ot.burst("zap",{size:1.4,life:.8}),Ot.cut(1.2)):P>=150&&(Ot.burst("brush",{life:.5}),Ot.cut(.5))),o.id==="wire"&&(Zt("zap"),ye(1,120))}}if(x.on=o,e&&!x.man&&(x.mq||z.want&&!x.gdone)?(x.gdone=1,Gm(x.mq?x.mq.dir:z.want===2?1:-1,x.mq?0:z.want)):x.man&&v1(i,e),at.tunM){let w=at.tunM.uniforms.f.value,P=o.id==="lights";if(w.x=Sa(7.5),w.y=P?1:0,P){let D=Math.floor((w.x-o.it.z)/7);D!==x.lamp&&(x.lamp=D,Zt("zap",.22),ye(.35,30))}}if(e){let w=o.snd==="snow";Ts(o.snd,(e===1?.5:.75)*(p&&!w?.6:1)),ye(o.snd==="leaf"||w||o.snd==="sand"?.14:.22,60)}if(e>1){let w=o.X,P=Sa(w)+K(-.2,.2),D=Ft.y+o.e*hc(w);o.snd==="metal"||o.snd==="zap"?Math.random()<i*(o.snd==="zap"?34:16)&&at.puff(w-.1,D,P,"spark",K(.05,.13),{vx:K(-1,.5),vy:K(.3,2.4),vz:K(-3,1),gv:7,life:K(.2,.5),tint:o.snd==="zap"?[.7,.9,1.6]:void 0}):o.snd==="snow"||o.snd==="sand"||o.snd==="moon"?Math.random()<i*26&&at.puff(w-.1,D+.05,P,"dust",K(.25,.6),{vx:K(-.6,.2),vy:K(.4,1.5),vz:K(-3,-.5),gv:1.6,life:K(.4,.8),tint:o.snd==="snow"?[1.1,1.12,1.16]:o.snd==="sand"?[1,.72,.46]:[.62,.62,.66]}):o.snd==="leaf"&&o.it&&Math.random()<i*10&&at.leaves(w,D,P,1,"bush")}e>=3&&!x.man&&!m&&((!p||s[0]==="snow")&&(Rt.pts+=Rt.pts||p?i*14:0),x.pw.star>0||(Rt.t-=i*(p?1.2:.6)),Rt.t<0&&Fm(),x.show>0||(x.name=Rt.x>1?Math.round(Rt.pts)+"  x"+Rt.x:o.name,x.nameT=Math.max(x.nameT||0,.5)),x.wob=Math.max(0,x.wob-i*.4))}else x.air&&(x.on=null,z.want||(x.gdone=0)),e&&Ts("",0);x.air&&z.want&&(x.gdone=0),z.mn=x.man&&!x.air?1:0,Iu.set(!!x.man,x.man?.b,at.mirror),l&&!l.touched&&E1(l,e),x.nameT=(x.nameT||0)-i,z.tuck=xe(z.tuck,x.air?Et(x.v*1.4+.35,0,1):0,16,i),z.vy=x.air?x.v:0,z.lean=xe(z.lean,Et((x.e-c)/i*.5,-.7,.7),8,i),z.shake=xe(z.shake,0,5,i);let v=Wt.kind,g=v==="pad"?"RB":v==="mouse"?"drag":"swipe",_=v==="pad"?"X":v==="mouse"?"F":"two finger tap",T=Math.round(x.score/5)*5;if(x.ended)Cs(String(T),x.ended<4.5?"we're here!":T>=x.best?"best trip ever":"best "+x.best);else if(x.hi>0&&e)Cs(c1[at.place.id],e>=3?String(T):"");else if(e>=3){let y=x.t-as[2],w=y<5?g+" = tricks":y>17&&y<23?(v==="pad"?"hold LT":v==="mouse"?"hold Shift":"hold two fingers")+" = grab":y>9&&y<15?(v==="pad"?"up / down":v==="mouse"?"W / S":"hold two fingers")+" = manual":x.t>as[3]&&x.t<as[3]+6?_+" = bang":"";Rt.x>1?Cs(yi(Math.round(Rt.pts/25)*25)+"  x"+Rt.x,x.show>0&&!x.man?x.raw:wm()||(x.man?x.man.nm:""),Rt.t/Uu):x.card&&(x.card.t-=i)>0?Cs(x.card.big,x.card.small,void 0,1,x.card.foot):Cs(yi(T),x.show>0?x.name:w||wm()||(x.nameT>0?x.name:""),void 0,x.show>0||w?1:.55)}else e&&x.show>0?Cs("",x.name):Fe.want=0;e>2&&Rt.x>5&&Math.random()<i*Math.min(1.2,Rt.x*.07)&&Ot.items.length<4&&Ot.doodles(1),e>2&&Rt.x>=10&&(Rt.x/5|0)>(x.tag||0)&&Ot.word("x"+Rt.x,{style:"stencil",col:"main"}),x.tag=Rt.x/5|0,Vm(e);let I=Kh,E=Ye(Math.cos(Hi),x.e,-Math.sin(Hi)),R=Xe(.12,.8,x.e);Pn.set(Ft.x+R*.16,Ft.y-R*.1,Ft.z),ku=x.air||R>.05?7:3.2;let A=Pn.clone().addScaledVector(E,.46);A.y+=-.004;let u=fe.aspect<1;Hi=u?.06:-.02;let M=u?.24:.42;yn.set(Pn.x+Math.cos(M),Pn.y-.035+x.e*.22+R*.25,Pn.z-Math.sin(M)),Ps=(u?86:56)+R*(u?4:14)+(x.mo||0)*14,Cm(i,t,A,-Math.PI/2-Hi,d?1:0,.8)}function A1(i,t){if(i.touched=1,t<2){t&&ye(.8,60);return}at.tip(i,.7),Zt(i.D.snd),ye(1,110),x.v=.8,x.air=1,Ln(i.D.pts,"stomp  "+i.n),fc(i)}function E1(i,t){if(i.touched=1,!!t){if(i.name==="pole"){ye(.7,60),Zt("thunk",.7),z.shake=.5;return}ye(t===1?.7:1,t===1?60:150),Zt(i.D.snd,t===1?.5:1),z.shake=t===1?.4:1,i.shake=.3,!(t<2)&&(fc(i),x.air||z.tr||t>=3&&uc()?(at.shatter(i),Ln(i.D.pts,"smash  "+i.n)):(at.tip(i,1.3),x.v=.55,x.air=1,x.boost=0,t>=3&&dc("ow")))}}var ku=3.2;function Ru(i){bm.lerp(yn,i?1-Math.exp(-(oe==="intro"&&me.on>=0?6:oe==="ride"?ku:3.2)*i):1);let t=Tr.elapsedTime;fe.position.copy(Pn),fe.position.y+=Math.sin(t*9.1)*.0011+Math.sin(t*3.3)*.002,fe.position.x+=Math.sin(t*2.1)*.0015;{let a=Math.min(i,.05);Te.kv+=(-210*Te.kick-17*Te.kv)*a,Te.kick=Et(Te.kick+Te.kv*a,-.05,.05),fe.position.y+=Te.kick*.45,Te.pop=xe(Te.pop,0,9,i);let l=oe==="ride"&&x.air?[z.tr,z.mx?.m].find(c=>c&&Ls(c)):null;Te.roll=xe(Te.roll,l?-(l.fl||l.sh)*.03:0,5,i)}let e=fe.aspect<1&&oe!=="ride"?Math.min(82,Ps*1.35):Ps;fe.fov=xe(fe.fov,e,3,i||1),fe.updateProjectionMatrix(),fe.lookAt(oc.copy(bm)),oe==="ride"&&(fe.rotateX(Te.kick*.5),fe.rotateZ(Te.roll));let n=Math.tan(fe.fov*Math.PI/360)*.5,s=n*fe.aspect,r=Math.min(1,s*1.7/.42);{let a=r*(1+Te.pop*.09);Fe.m.scale.set(at.mirror?-a:a,a,1)}Fe.m.position.set(-s+.25*r+(fe.aspect<1?0:s*.13),n*((fe.aspect<1?.62:.5)-.5*Xe(.2,.8,oe==="ride"?x.e:0)),-.5),Fe.pie.material.opacity=Fe.m.material.opacity=xe(Fe.m.material.opacity,Fe.want,4,i),Fe.pie.material.color.copy(Fe.m.material.color)}var sc=0;function Wm(i){xi+=i,Tr.elapsedTime+=i,M1(i),z.gb=xe(z.gb,(z.want||z.mn)&&(!z.tr||z.tr.fl&&!z.mx)&&oe==="ride"?1:0,18,i);let t=xi;Zp(i),oe==="intro"?l1(i,t):oe==="ride"?T1(i,t):(yn.set(-.1,1.05,-.6),un.position.set(-40,1.4,-170),un.scale.setScalar(9.6)),t1(i,Tr.elapsedTime),at.update(i,oe!=="ride"),un.visible&&(un.rotation.y=0);let e=1;for(let n of at.items)n.X>9&&n.X<26&&n.D.k==="soft"&&n.name!=="cactus"&&Math.abs(n.z+5)<n.W*.4&&(e=.45);zi.intensity=xe(zi.intensity,3.3*e,9,i),rc.lit.value=.86+.14*zi.intensity/3.3,i1(i),Np(at.v/9,oe==="ride"?1.6:.5),Ru(i),Ot.light(es.value),Ot.update(i,at.mirror)}function Xm(){requestAnimationFrame(Xm);let i=Tr.getDelta(),t=Te.stop>0?.22:1,e=Math.min(.05,i)*t;Te.stop-=i,!Ra&&(Wm(e),Mn.render(hn,fe),i>.028?++sc>70&&Su<3&&(sc=0,Su++,Mn.setPixelRatio(Math.max(.75,Mn.getPixelRatio()*.78))):sc=Math.max(0,sc-1))}var Ra=!1;function pc(i){oe==="title"&&(lu(),Rm(),oe="intro",i||(xi=0),Me("title").classList.add("gone"),Jp(()=>oe!=="title"),i&&(xi=30,Du()))}addEventListener("keydown",i=>{let t=+i.key;oe!=="ride"||!(t>=1&&t<=ga.length)||(Wn("ink",t-1),Ot.scheme(t-1),x.name="colors: "+ga[t-1][0],x.show=x.nameT=1.6,x.card=null)});var Mu="ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight KeyB KeyA".split(" "),ba=0,R1=0;In.mute=Wn("mus")==="0";addEventListener("keydown",i=>{i.repeat||Ra||(i.code===Mu[ba]?ba++:ba=i.code===Mu[0]?1:0,ba===Mu.length&&qe&&(ba=0,x.huge=!x.huge,qe.g.scale.setScalar(.088*(x.huge?1.5:1)),Zt("power"),x.name=x.huge?"BIG HAND MODE":"normal hand mode",x.show=x.nameT=2,x.card=null),i.code==="KeyM"&&(In.mute=!In.mute,Wn("mus",In.mute?0:1),x.name=In.mute?"music off":"music on",x.show=x.nameT=1.4,x.card=null),i.code==="KeyH"&&oe==="ride"&&(Zt("beep",1),++R1%6===0&&!x.later.length&&Bi("dadhonk",.2)))});Me("how").addEventListener("click",()=>{Me("list").hidden=!1});Me("list").addEventListener("click",()=>{Me("list").hidden=!0});Me("go").addEventListener("click",async()=>{lu(),await fu(),pc()});var Bu=i=>{oe!=="title"&&(Ra=i,Wt.hold=!1,Me("pause").hidden=!i,Ip(i),i||Tr.getDelta())};document.addEventListener("visibilitychange",()=>document.hidden&&Bu(!0));document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||Bu(!0)});Me("pause").addEventListener("click",async()=>{await fu(),Bu(!1)});Yp(Cu,()=>oe!=="title"&&!Ra);Me("tv").addEventListener("click",()=>pm(Me("link"),i=>{i.j&&(Wt.hold=!0,oe==="title"?pc():xr()),i.u&&(Wt.hold=!1,Wt.held.clear()),i.s!==void 0&&(Wt.held.size>1&&Wt.held.clear(),Wt.held.add(i.s&7),vr(i.s&7)),i.b!==void 0&&Oi(Et(i.b|0,0,9)),i.g&&As()},i=>{Wt.remote=i,i||(Wt.hold=!1)}));window.WS={music:In,get pipes(){return ze},B:os,take:Dm,BAL:ki,C:Rt,trip:Im,mirror:Nu,get hand(){return qe},P:x,inp:Wt,out:()=>at,step:(i,t=1/60)=>{for(let e=0;e<i;e++)Wm(t);Mn.render(hn,fe)},freeze:i=>{Ra=i},get state(){return oe},start:pc,fam:_i,cam:()=>fe,camP:Pn,look:yn,jump:xr,gun:As,trick:vr,grab:Oi,H:z,scene:()=>hn,R:()=>Mn,gfx:()=>Ot};rs.has("c")?mm(rs.get("c")):Ky().catch(i=>{Me("load").textContent="The car would not start: "+i.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
