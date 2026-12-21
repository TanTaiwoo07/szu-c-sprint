/* See accompanying LICENSES.txt for the compiler and runtime notices. */
(()=>{var os=Object.defineProperty;var ls=(e,_)=>()=>(e&&(_=e(e=0)),_);var zi=(e,_)=>{for(var n in _)os(e,n,{get:_[n],enumerable:!0})};var Ua={};zi(Ua,{AsyncCompress:()=>ys,AsyncDecompress:()=>Is,AsyncDeflate:()=>Aa,AsyncGunzip:()=>Sa,AsyncGzip:()=>ys,AsyncInflate:()=>si,AsyncUnzipInflate:()=>ks,AsyncUnzlib:()=>Na,AsyncZipDeflate:()=>Ds,AsyncZlib:()=>Es,Compress:()=>Yt,DecodeUTF8:()=>Ls,Decompress:()=>Jt,Deflate:()=>G_,EncodeUTF8:()=>Cs,FlateErrorCode:()=>gs,Gunzip:()=>nt,Gzip:()=>Yt,Inflate:()=>L_,Unzip:()=>Gs,UnzipInflate:()=>Us,UnzipPassThrough:()=>Pa,Unzlib:()=>tt,Zip:()=>Fs,ZipDeflate:()=>Ms,ZipPassThrough:()=>ve,Zlib:()=>Kt,compress:()=>As,compressSync:()=>Qt,decompress:()=>Ns,decompressSync:()=>Rs,deflate:()=>Ea,deflateSync:()=>we,gunzip:()=>Ia,gunzipSync:()=>et,gzip:()=>As,gzipSync:()=>Qt,inflate:()=>oi,inflateSync:()=>_e,strFromU8:()=>mi,strToU8:()=>pn,unzip:()=>Hs,unzipSync:()=>Bs,unzlib:()=>Ra,unzlibSync:()=>it,zip:()=>Os,zipSync:()=>Ps,zlib:()=>Ss,zlibSync:()=>qt});function Nn(e,_){return typeof e=="function"&&(_=e,e={}),this.ondata=_,e}function Ea(e,_,n){return n||(n=_,_={}),typeof n!="function"&&C(7),Jn(e,_,[qn],function(t){return bn(we(t.data[0],t.data[1]))},0,n)}function we(e,_){return In(e,_||{},0,0)}function oi(e,_,n){return n||(n=_,_={}),typeof n!="function"&&C(7),Jn(e,_,[Kn],function(t){return bn(_e(t.data[0],ni(t.data[1])))},1,n)}function _e(e,_){return xe(e,{i:2},_&&_.out,_&&_.dictionary)}function As(e,_,n){return n||(n=_,_={}),typeof n!="function"&&C(7),Jn(e,_,[qn,Ta,function(){return[Qt]}],function(t){return bn(Qt(t.data[0],t.data[1]))},2,n)}function Qt(e,_){_||(_={});var n=Qn(),t=e.length;n.p(e);var a=In(e,_,ii(_),8),i=a.length;return ei(a,_),Q(a,i-8,n.d()),Q(a,i-4,t),a}function Ia(e,_,n){return n||(n=_,_={}),typeof n!="function"&&C(7),Jn(e,_,[Kn,xa,function(){return[et]}],function(t){return bn(et(t.data[0],t.data[1]))},3,n)}function et(e,_){var n=ti(e);return n+8>e.length&&C(6,"invalid gzip data"),xe(e.subarray(n,-8),{i:2},_&&_.out||new H(ya(e)),_&&_.dictionary)}function Ss(e,_,n){return n||(n=_,_={}),typeof n!="function"&&C(7),Jn(e,_,[qn,ga,function(){return[qt]}],function(t){return bn(qt(t.data[0],t.data[1]))},4,n)}function qt(e,_){_||(_={});var n=st();n.p(e);var t=In(e,_,_.dictionary?6:2,4);return ai(t,_),Q(t,t.length-4,n.d()),t}function Ra(e,_,n){return n||(n=_,_={}),typeof n!="function"&&C(7),Jn(e,_,[Kn,wa,function(){return[it]}],function(t){return bn(it(t.data[0],ni(t.data[1])))},5,n)}function it(e,_){return xe(e.subarray(ri(e,_&&_.dictionary),-4),{i:2},_&&_.out,_&&_.dictionary)}function Ns(e,_,n){return n||(n=_,_={}),typeof n!="function"&&C(7),e[0]==31&&e[1]==139&&e[2]==8?Ia(e,_,n):(e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31?oi(e,_,n):Ra(e,_,n)}function Rs(e,_){return e[0]==31&&e[1]==139&&e[2]==8?et(e,_):(e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31?_e(e,_):it(e,_)}function pn(e,_){if(_){for(var n=new H(e.length),t=0;t<e.length;++t)n[t]=e.charCodeAt(t);return n}if(aa)return aa.encode(e);for(var a=e.length,i=new H(e.length+(e.length>>1)),r=0,s=function(m){i[r++]=m},t=0;t<a;++t){if(r+5>i.length){var o=new H(r+8+(a-t<<1));o.set(i),i=o}var l=e.charCodeAt(t);l<128||_?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|e.charCodeAt(++t)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return k_(i,0,r)}function mi(e,_){if(_){for(var n="",t=0;t<e.length;t+=16384)n+=String.fromCharCode.apply(null,e.subarray(t,t+16384));return n}else{if(Zt)return Zt.decode(e);var a=Ca(e),i=a.s,n=a.r;return n.length&&C(8),i}}function Os(e,_,n){n||(n=_,_={}),typeof n!="function"&&C(7);var t={};li(e,"",t,_);var a=Object.keys(t),i=a.length,r=0,s=0,o=i,l=new Array(i),m=[],d=function(){for(var b=0;b<m.length;++b)m[b]()},u=function(b,v){at(function(){n(b,v)})};at(function(){u=n});var f=function(){var b=new H(s+22),v=r,y=s-r;s=0;for(var E=0;E<o;++E){var h=l[E];try{var T=h.c.length;Vn(b,s,h,h.f,h.u,T);var w=30+h.f.length+fn(h.extra),g=s+w;b.set(h.c,g),Vn(b,r,h,h.f,h.u,T,s,h.m),r+=16+w+(h.m?h.m.length:0),s=g+T}catch(x){return u(x,null)}}di(b,r,l.length,y,v),u(null,b)};i||f();for(var p=function(b){var v=a[b],y=t[v],E=y[0],h=y[1],T=Qn(),w=E.length;T.p(E);var g=pn(v),x=g.length,A=h.comment,S=A&&pn(A),N=S&&S.length,L=fn(h.extra),D=h.level==0?0:8,V=function(z,O){if(z)d(),u(z,null);else{var I=O.length;l[b]=ge(h,{size:w,crc:T.d(),c:O,f:g,m:S,u:x!=v.length||S&&A.length!=N,compression:D}),r+=30+x+L+I,s+=76+2*(x+L)+(N||0)+I,--i||f()}};if(x>65535&&V(C(11,0,1),null),!D)V(null,E);else if(w<16e4)try{V(null,we(E,h))}catch(z){V(z,null)}else m.push(Ea(E,h,V))},c=0;c<o;++c)p(c);return d}function Ps(e,_){_||(_={});var n={},t=[];li(e,"",n,_);var a=0,i=0;for(var r in n){var s=n[r],o=s[0],l=s[1],m=l.level==0?0:8,d=pn(r),u=d.length,f=l.comment,p=f&&pn(f),c=p&&p.length,b=fn(l.extra);u>65535&&C(11);var v=m?we(o,l):o,y=v.length,E=Qn();E.p(o),t.push(ge(l,{size:o.length,crc:E.d(),c:v,f:d,m:p,u:u!=r.length||p&&f.length!=c,o:a,compression:m})),a+=30+u+b+y,i+=76+2*(u+b)+(c||0)+y}for(var h=new H(i+22),T=a,w=i-a,g=0;g<t.length;++g){var d=t[g];Vn(h,d.o,d,d.f,d.u,d.c.length);var x=30+d.f.length+fn(d.extra);h.set(d.c,d.o+x),Vn(h,a,d,d.f,d.u,d.c.length,d.o,d.m),a+=16+x+(d.m?d.m.length:0)}return di(h,a,t.length,w,T),h}function Hs(e,_,n){n||(n=_,_={}),typeof n!="function"&&C(7);var t=[],a=function(){for(var b=0;b<t.length;++b)t[b]()},i={},r=function(b,v){at(function(){n(b,v)})};at(function(){r=n});for(var s=e.length-22;l_(e,s)!=101010256;--s)if(!s||e.length-s>65558)return r(C(13,0,1),null),a;var o=N_(e,s+8);if(o){var l=o,m=l_(e,s+16),d=l_(e,s-20)==117853008;if(d){var u=l_(e,s-12);d=l_(e,u)==101075792,d&&(l=o=l_(e,u+32),m=l_(e,u+48))}for(var f=_&&_.filter,p=function(b){var v=Fa(e,m,d),y=v[0],E=v[1],h=v[2],T=v[3],w=v[4],g=v[5],x=Da(e,g);m=w;var A=function(N,L){N?(a(),r(N,null)):(L&&(i[T]=L),--o||r(null,i))};if(!f||f({name:T,size:E,originalSize:h,compression:y}))if(!y)A(null,k_(e,x,x+E));else if(y==8){var S=e.subarray(x,x+E);if(h<524288||E>.8*h)try{A(null,_e(S,{out:new H(h)}))}catch(N){A(N,null)}else t.push(oi(S,{size:h},A))}else A(C(14,"unknown compression type "+y,1),null);else A(null,null)},c=0;c<l;++c)p(c)}else r(null,{});return a}function Bs(e,_){for(var n={},t=e.length-22;l_(e,t)!=101010256;--t)(!t||e.length-t>65558)&&C(13);var a=N_(e,t+8);if(!a)return{};var i=l_(e,t+16),r=l_(e,t-20)==117853008;if(r){var s=l_(e,t-12);r=l_(e,s)==101075792,r&&(a=l_(e,s+32),i=l_(e,s+48))}for(var o=_&&_.filter,l=0;l<a;++l){var m=Fa(e,i,r),d=m[0],u=m[1],f=m[2],p=m[3],c=m[4],b=m[5],v=Da(e,b);i=c,(!o||o({name:p,size:u,originalSize:f,compression:d}))&&(d?d==8?n[p]=_e(e.subarray(v,v+u),{out:new H(f)}):C(14,"unknown compression type "+d):n[p]=k_(e,v,v+u))}return n}var ta,xs,H,R_,Te,$n,jn,be,ra,sa,_i,Ze,oa,la,Vt,he,rn,K,U_,sn,K,K,K,K,Xn,K,ma,da,ca,ua,Ke,P_,qe,Yn,k_,gs,fa,C,xe,Y_,Wn,Je,_t,$t,zn,rt,jt,pa,Q_,ba,ha,Qn,st,In,ge,ia,Qe,ws,va,Kn,qn,Ta,xa,ga,wa,bn,ni,Jn,H_,Zn,N_,l_,Xt,Q,ei,ti,ya,ii,ai,ri,G_,Aa,L_,si,Yt,ys,nt,Sa,Kt,Es,tt,Na,Jt,Is,li,aa,Zt,La,Ca,Ls,Cs,Ma,Da,Fa,Oa,fn,Vn,di,ve,Ms,Ds,Fs,Pa,Us,ks,Gs,at,ka=ls(()=>{ta={},xs=(function(e,_,n,t,a){var i=new Worker(ta[_]||(ta[_]=URL.createObjectURL(new Blob([e+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return i.onmessage=function(r){var s=r.data,o=s.$e$;if(o){var l=new Error(o[0]);l.code=o[1],l.stack=o[2],a(l,null)}else a(null,s)},i.postMessage(n,t),i}),H=Uint8Array,R_=Uint16Array,Te=Int32Array,$n=new H([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jn=new H([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),be=new H([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ra=function(e,_){for(var n=new R_(31),t=0;t<31;++t)n[t]=_+=1<<e[t-1];for(var a=new Te(n[30]),t=1;t<30;++t)for(var i=n[t];i<n[t+1];++i)a[i]=i-n[t]<<5|t;return{b:n,r:a}},sa=ra($n,2),_i=sa.b,Ze=sa.r;_i[28]=258,Ze[258]=28;oa=ra(jn,0),la=oa.b,Vt=oa.r,he=new R_(32768);for(K=0;K<32768;++K)rn=(K&43690)>>1|(K&21845)<<1,rn=(rn&52428)>>2|(rn&13107)<<2,rn=(rn&61680)>>4|(rn&3855)<<4,he[K]=((rn&65280)>>8|(rn&255)<<8)>>1;U_=(function(e,_,n){for(var t=e.length,a=0,i=new R_(_);a<t;++a)e[a]&&++i[e[a]-1];var r=new R_(_);for(a=1;a<_;++a)r[a]=r[a-1]+i[a-1]<<1;var s;if(n){s=new R_(1<<_);var o=15-_;for(a=0;a<t;++a)if(e[a])for(var l=a<<4|e[a],m=_-e[a],d=r[e[a]-1]++<<m,u=d|(1<<m)-1;d<=u;++d)s[he[d]>>o]=l}else for(s=new R_(t),a=0;a<t;++a)e[a]&&(s[a]=he[r[e[a]-1]++]>>15-e[a]);return s}),sn=new H(288);for(K=0;K<144;++K)sn[K]=8;for(K=144;K<256;++K)sn[K]=9;for(K=256;K<280;++K)sn[K]=7;for(K=280;K<288;++K)sn[K]=8;Xn=new H(32);for(K=0;K<32;++K)Xn[K]=5;ma=U_(sn,9,0),da=U_(sn,9,1),ca=U_(Xn,5,0),ua=U_(Xn,5,1),Ke=function(e){for(var _=e[0],n=1;n<e.length;++n)e[n]>_&&(_=e[n]);return _},P_=function(e,_,n){var t=_/8|0;return(e[t]|e[t+1]<<8)>>(_&7)&n},qe=function(e,_){var n=_/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(_&7)},Yn=function(e){return(e+7)/8|0},k_=function(e,_,n){return(_==null||_<0)&&(_=0),(n==null||n>e.length)&&(n=e.length),new H(e.subarray(_,n))},gs={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14},fa=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],C=function(e,_,n){var t=new Error(_||fa[e]);if(t.code=e,Error.captureStackTrace&&Error.captureStackTrace(t,C),!n)throw t;return t},xe=function(e,_,n,t){var a=e.length,i=t?t.length:0;if(!a||_.f&&!_.l)return n||new H(0);var r=!n,s=r||_.i!=2,o=_.i;r&&(n=new H(a*3));var l=function(__){var nn=n.length;if(__>nn){var en=new H(Math.max(nn*2,__));en.set(n),n=en}},m=_.f||0,d=_.p||0,u=_.b||0,f=_.l,p=_.d,c=_.m,b=_.n,v=a*8;do{if(!f){m=P_(e,d,1);var y=P_(e,d+1,3);if(d+=3,y)if(y==1)f=da,p=ua,c=9,b=5;else if(y==2){var w=P_(e,d,31)+257,g=P_(e,d+10,15)+4,x=w+P_(e,d+5,31)+1;d+=14;for(var A=new H(x),S=new H(19),N=0;N<g;++N)S[be[N]]=P_(e,d+N*3,7);d+=g*3;for(var L=Ke(S),D=(1<<L)-1,V=U_(S,L,1),N=0;N<x;){var z=V[P_(e,d,D)];d+=z&15;var E=z>>4;if(E<16)A[N++]=E;else{var O=0,I=0;for(E==16?(I=3+P_(e,d,3),d+=2,O=A[N-1]):E==17?(I=3+P_(e,d,7),d+=3):E==18&&(I=11+P_(e,d,127),d+=7);I--;)A[N++]=O}}var P=A.subarray(0,w),M=A.subarray(w);c=Ke(P),b=Ke(M),f=U_(P,c,1),p=U_(M,b,1)}else C(1);else{var E=Yn(d)+4,h=e[E-4]|e[E-3]<<8,T=E+h;if(T>a){o&&C(0);break}s&&l(u+h),n.set(e.subarray(E,T),u),_.b=u+=h,_.p=d=T*8,_.f=m;continue}if(d>v){o&&C(0);break}}s&&l(u+131072);for(var j=(1<<c)-1,t_=(1<<b)-1,a_=d;;a_=d){var O=f[qe(e,d)&j],r_=O>>4;if(d+=O&15,d>v){o&&C(0);break}if(O||C(2),r_<256)n[u++]=r_;else if(r_==256){a_=d,f=null;break}else{var b_=r_-254;if(r_>264){var N=r_-257,e_=$n[N];b_=P_(e,d,(1<<e_)-1)+_i[N],d+=e_}var A_=p[qe(e,d)&t_],j_=A_>>4;A_||C(3),d+=A_&15;var M=la[j_];if(j_>3){var e_=jn[j_];M+=qe(e,d)&(1<<e_)-1,d+=e_}if(d>v){o&&C(0);break}s&&l(u+131072);var D_=u+b_;if(u<M){var F_=i-M,gn=Math.min(M,D_);for(F_+u<0&&C(3);u<gn;++u)n[u]=t[F_+u]}for(;u<D_;++u)n[u]=n[u-M]}}_.l=f,_.p=a_,_.b=u,_.f=m,f&&(m=1,_.m=c,_.d=p,_.n=b)}while(!m);return u!=n.length&&r?k_(n,0,u):n.subarray(0,u)},Y_=function(e,_,n){n<<=_&7;var t=_/8|0;e[t]|=n,e[t+1]|=n>>8},Wn=function(e,_,n){n<<=_&7;var t=_/8|0;e[t]|=n,e[t+1]|=n>>8,e[t+2]|=n>>16},Je=function(e,_){for(var n=[],t=0;t<e.length;++t)e[t]&&n.push({s:t,f:e[t]});var a=n.length,i=n.slice();if(!a)return{t:Q_,l:0};if(a==1){var r=new H(n[0].s+1);return r[n[0].s]=1,{t:r,l:1}}n.sort(function(T,w){return T.f-w.f}),n.push({s:-1,f:25001});var s=n[0],o=n[1],l=0,m=1,d=2;for(n[0]={s:-1,f:s.f+o.f,l:s,r:o};m!=a-1;)s=n[n[l].f<n[d].f?l++:d++],o=n[l!=m&&n[l].f<n[d].f?l++:d++],n[m++]={s:-1,f:s.f+o.f,l:s,r:o};for(var u=i[0].s,t=1;t<a;++t)i[t].s>u&&(u=i[t].s);var f=new R_(u+1),p=_t(n[m-1],f,0);if(p>_){var t=0,c=0,b=p-_,v=1<<b;for(i.sort(function(w,g){return f[g.s]-f[w.s]||w.f-g.f});t<a;++t){var y=i[t].s;if(f[y]>_)c+=v-(1<<p-f[y]),f[y]=_;else break}for(c>>=b;c>0;){var E=i[t].s;f[E]<_?c-=1<<_-f[E]++-1:++t}for(;t>=0&&c;--t){var h=i[t].s;f[h]==_&&(--f[h],++c)}p=_}return{t:new H(f),l:p}},_t=function(e,_,n){return e.s==-1?Math.max(_t(e.l,_,n+1),_t(e.r,_,n+1)):_[e.s]=n},$t=function(e){for(var _=e.length;_&&!e[--_];);for(var n=new R_(++_),t=0,a=e[0],i=1,r=function(o){n[t++]=o},s=1;s<=_;++s)if(e[s]==a&&s!=_)++i;else{if(!a&&i>2){for(;i>138;i-=138)r(32754);i>2&&(r(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(r(a),--i;i>6;i-=6)r(8304);i>2&&(r(i-3<<5|8208),i=0)}for(;i--;)r(a);i=1,a=e[s]}return{c:n.subarray(0,t),n:_}},zn=function(e,_){for(var n=0,t=0;t<_.length;++t)n+=e[t]*_[t];return n},rt=function(e,_,n){var t=n.length,a=Yn(_+2);e[a]=t&255,e[a+1]=t>>8,e[a+2]=e[a]^255,e[a+3]=e[a+1]^255;for(var i=0;i<t;++i)e[a+i+4]=n[i];return(a+4+t)*8},jt=function(e,_,n,t,a,i,r,s,o,l,m){Y_(_,m++,n),++a[256];for(var d=Je(a,15),u=d.t,f=d.l,p=Je(i,15),c=p.t,b=p.l,v=$t(u),y=v.c,E=v.n,h=$t(c),T=h.c,w=h.n,g=new R_(19),x=0;x<y.length;++x)++g[y[x]&31];for(var x=0;x<T.length;++x)++g[T[x]&31];for(var A=Je(g,7),S=A.t,N=A.l,L=19;L>4&&!S[be[L-1]];--L);var D=l+5<<3,V=zn(a,sn)+zn(i,Xn)+r,z=zn(a,u)+zn(i,c)+r+14+3*L+zn(g,S)+2*g[16]+3*g[17]+7*g[18];if(o>=0&&D<=V&&D<=z)return rt(_,m,e.subarray(o,o+l));var O,I,P,M;if(Y_(_,m,1+(z<V)),m+=2,z<V){O=U_(u,f,0),I=u,P=U_(c,b,0),M=c;var j=U_(S,N,0);Y_(_,m,E-257),Y_(_,m+5,w-1),Y_(_,m+10,L-4),m+=14;for(var x=0;x<L;++x)Y_(_,m+3*x,S[be[x]]);m+=3*L;for(var t_=[y,T],a_=0;a_<2;++a_)for(var r_=t_[a_],x=0;x<r_.length;++x){var b_=r_[x]&31;Y_(_,m,j[b_]),m+=S[b_],b_>15&&(Y_(_,m,r_[x]>>5&127),m+=r_[x]>>12)}}else O=ma,I=sn,P=ca,M=Xn;for(var x=0;x<s;++x){var e_=t[x];if(e_>255){var b_=e_>>18&31;Wn(_,m,O[b_+257]),m+=I[b_+257],b_>7&&(Y_(_,m,e_>>23&31),m+=$n[b_]);var A_=e_&31;Wn(_,m,P[A_]),m+=M[A_],A_>3&&(Wn(_,m,e_>>5&8191),m+=jn[A_])}else Wn(_,m,O[e_]),m+=I[e_]}return Wn(_,m,O[256]),m+I[256]},pa=new Te([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Q_=new H(0),ba=function(e,_,n,t,a,i){var r=i.z||e.length,s=new H(t+r+5*(1+Math.ceil(r/7e3))+a),o=s.subarray(t,s.length-a),l=i.l,m=(i.r||0)&7;if(_){m&&(o[0]=i.r>>3);for(var d=pa[_-1],u=d>>13,f=d&8191,p=(1<<n)-1,c=i.p||new R_(32768),b=i.h||new R_(p+1),v=Math.ceil(n/3),y=2*v,E=function(F){return(e[F]^e[F+1]<<v^e[F+2]<<y)&p},h=new Te(25e3),T=new R_(288),w=new R_(32),g=0,x=0,A=i.i||0,S=0,N=i.w||0,L=0;A+2<r;++A){var D=E(A),V=A&32767,z=b[D];if(c[V]=z,b[D]=V,N<=A){var O=r-A;if((g>7e3||S>24576)&&(O>423||!l)){m=jt(e,o,0,h,T,w,x,S,L,A-L,m),S=g=x=0,L=A;for(var I=0;I<286;++I)T[I]=0;for(var I=0;I<30;++I)w[I]=0}var P=2,M=0,j=f,t_=V-z&32767;if(O>2&&D==E(A-t_))for(var a_=Math.min(u,O)-1,r_=Math.min(32767,A),b_=Math.min(258,O);t_<=r_&&--j&&V!=z;){if(e[A+P]==e[A+P-t_]){for(var e_=0;e_<b_&&e[A+e_]==e[A+e_-t_];++e_);if(e_>P){if(P=e_,M=t_,e_>a_)break;for(var A_=Math.min(t_,e_-2),j_=0,I=0;I<A_;++I){var D_=A-t_+I&32767,F_=c[D_],gn=D_-F_&32767;gn>j_&&(j_=gn,z=D_)}}}V=z,z=c[V],t_+=V-z&32767}if(M){h[S++]=268435456|Ze[P]<<18|Vt[M];var __=Ze[P]&31,nn=Vt[M]&31;x+=$n[__]+jn[nn],++T[257+__],++w[nn],N=A+P,++g}else h[S++]=e[A],++T[e[A]]}}for(A=Math.max(A,N);A<r;++A)h[S++]=e[A],++T[e[A]];m=jt(e,o,l,h,T,w,x,S,L,A-L,m),l||(i.r=m&7|o[m/8|0]<<3,m-=7,i.h=b,i.p=c,i.i=A,i.w=N)}else{for(var A=i.w||0;A<r+l;A+=65535){var en=A+65535;en>=r&&(o[m/8|0]=l,en=r),m=rt(o,m+1,e.subarray(A,en))}i.i=r}return k_(s,0,t+Yn(m)+a)},ha=(function(){for(var e=new Int32Array(256),_=0;_<256;++_){for(var n=_,t=9;--t;)n=(n&1&&-306674912)^n>>>1;e[_]=n}return e})(),Qn=function(){var e=-1;return{p:function(_){for(var n=e,t=0;t<_.length;++t)n=ha[n&255^_[t]]^n>>>8;e=n},d:function(){return~e}}},st=function(){var e=1,_=0;return{p:function(n){for(var t=e,a=_,i=n.length|0,r=0;r!=i;){for(var s=Math.min(r+2655,i);r<s;++r)a+=t+=n[r];t=(t&65535)+15*(t>>16),a=(a&65535)+15*(a>>16)}e=t,_=a},d:function(){return e%=65521,_%=65521,(e&255)<<24|(e&65280)<<8|(_&255)<<8|_>>8}}},In=function(e,_,n,t,a){if(!a&&(a={l:1},_.dictionary)){var i=_.dictionary.subarray(-32768),r=new H(i.length+e.length);r.set(i),r.set(e,i.length),e=r,a.w=i.length}return ba(e,_.level==null?6:_.level,_.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+_.mem,n,t,a)},ge=function(e,_){var n={};for(var t in e)n[t]=e[t];for(var t in _)n[t]=_[t];return n},ia=function(e,_,n){for(var t=e(),a=e.toString(),i=a.slice(a.indexOf("[")+1,a.lastIndexOf("]")).replace(/\s+/g,"").split(","),r=0;r<t.length;++r){var s=t[r],o=i[r];if(typeof s=="function"){_+=";"+o+"=";var l=s.toString();if(s.prototype)if(l.indexOf("[native code]")!=-1){var m=l.indexOf(" ",8)+1;_+=l.slice(m,l.indexOf("(",m))}else{_+=l;for(var d in s.prototype)_+=";"+o+".prototype."+d+"="+s.prototype[d].toString()}else _+=l}else n[o]=s}return _},Qe=[],ws=function(e){var _=[];for(var n in e)e[n].buffer&&_.push((e[n]=new e[n].constructor(e[n])).buffer);return _},va=function(e,_,n,t){if(!Qe[n]){for(var a="",i={},r=e.length-1,s=0;s<r;++s)a=ia(e[s],a,i);Qe[n]={c:ia(e[r],a,i),e:i}}var o=ge({},Qe[n].e);return xs(Qe[n].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+_.toString()+"}",n,o,ws(o),t)},Kn=function(){return[H,R_,Te,$n,jn,be,_i,la,da,ua,he,fa,U_,Ke,P_,qe,Yn,k_,C,xe,_e,bn,ni]},qn=function(){return[H,R_,Te,$n,jn,be,Ze,Vt,ma,sn,ca,Xn,he,pa,Q_,U_,Y_,Wn,Je,_t,$t,zn,rt,jt,Yn,k_,ba,In,we,bn]},Ta=function(){return[ei,ii,Q,Qn,ha]},xa=function(){return[ti,ya]},ga=function(){return[ai,Q,st]},wa=function(){return[ri]},bn=function(e){return postMessage(e,[e.buffer])},ni=function(e){return e&&{out:e.size&&new H(e.size),dictionary:e.dictionary}},Jn=function(e,_,n,t,a,i){var r=va(n,t,a,function(s,o){r.terminate(),i(s,o)});return r.postMessage([e,_],_.consume?[e.buffer]:[]),function(){r.terminate()}},H_=function(e){return e.ondata=function(_,n){return postMessage([_,n],[_.buffer])},function(_){_.data[0]?(e.push(_.data[0],_.data[1]),postMessage([_.data[0].length])):e.flush(_.data[1])}},Zn=function(e,_,n,t,a,i,r){var s,o=va(e,t,a,function(l,m){l?(o.terminate(),_.ondata.call(_,l)):Array.isArray(m)?m.length==1?(_.queuedSize-=m[0],_.ondrain&&_.ondrain(m[0])):(m[1]&&o.terminate(),_.ondata.call(_,l,m[0],m[1])):r(m)});o.postMessage(n),_.queuedSize=0,_.push=function(l,m){_.ondata||C(5),s&&_.ondata(C(4,0,1),null,!!m),_.queuedSize+=l.length,o.postMessage([l,s=m],l.buffer instanceof ArrayBuffer?[l.buffer]:[])},_.terminate=function(){o.terminate()},i&&(_.flush=function(l){o.postMessage([0,l])})},N_=function(e,_){return e[_]|e[_+1]<<8},l_=function(e,_){return(e[_]|e[_+1]<<8|e[_+2]<<16|e[_+3]<<24)>>>0},Xt=function(e,_){return l_(e,_)+l_(e,_+4)*4294967296},Q=function(e,_,n){for(;n;++_)e[_]=n,n>>>=8},ei=function(e,_){var n=_.filename;if(e[0]=31,e[1]=139,e[2]=8,e[8]=_.level<2?4:_.level==9?2:0,e[9]=3,_.mtime!=0&&Q(e,4,Math.floor(new Date(_.mtime||Date.now())/1e3)),n){e[3]=8;for(var t=0;t<=n.length;++t)e[t+10]=n.charCodeAt(t)}},ti=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&C(6,"invalid gzip data");var _=e[3],n=10;_&4&&(n+=(e[10]|e[11]<<8)+2);for(var t=(_>>3&1)+(_>>4&1);t>0;t-=!e[n++]);return n+(_&2)},ya=function(e){var _=e.length;return(e[_-4]|e[_-3]<<8|e[_-2]<<16|e[_-1]<<24)>>>0},ii=function(e){return 10+(e.filename?e.filename.length+1:0)},ai=function(e,_){var n=_.level,t=n==0?0:n<6?1:n==9?3:2;if(e[0]=120,e[1]=t<<6|(_.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,_.dictionary){var a=st();a.p(_.dictionary),Q(e,2,a.d())}},ri=function(e,_){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&C(6,"invalid zlib data"),(e[1]>>5&1)==+!_&&C(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};G_=(function(){function e(_,n){if(typeof _=="function"&&(n=_,_={}),this.ondata=n,this.o=_||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new H(98304),this.o.dictionary){var t=this.o.dictionary.subarray(-32768);this.b.set(t,32768-t.length),this.s.i=32768-t.length}}return e.prototype.p=function(_,n){this.ondata(In(_,this.o,0,0,this.s),n)},e.prototype.push=function(_,n){this.ondata||C(5),this.s.l&&C(4);var t=_.length+this.s.z;if(t>this.b.length){if(t>2*this.b.length-32768){var a=new H(t&-32768);a.set(this.b.subarray(0,this.s.z)),this.b=a}var i=this.b.length-this.s.z;this.b.set(_.subarray(0,i),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(_.subarray(i),32768),this.s.z=_.length-i+32768,this.s.i=32766,this.s.w=32768}else this.b.set(_,this.s.z),this.s.z+=_.length;this.s.l=n&1,(this.s.z>this.s.w+8191||n)&&(this.p(this.b,n||!1),this.s.w=this.s.i,this.s.i-=2),n&&(this.s=this.o={},this.b=Q_)},e.prototype.flush=function(_){if(this.ondata||C(5),this.s.l&&C(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,_){var n=new H(6);n[0]=this.s.r>>3;var t=rt(n,this.s.r,Q_);this.s.r=0,this.ondata(n.subarray(0,t>>3),!1)}},e})(),Aa=(function(){function e(_,n){Zn([qn,function(){return[H_,G_]}],this,Nn.call(this,_,n),function(t){var a=new G_(t.data);onmessage=H_(a)},6,1)}return e})();L_=(function(){function e(_,n){typeof _=="function"&&(n=_,_={}),this.ondata=n;var t=_&&_.dictionary&&_.dictionary.subarray(-32768);this.s={i:0,b:t?t.length:0},this.o=new H(32768),this.p=new H(0),t&&this.o.set(t)}return e.prototype.e=function(_){if(this.ondata||C(5),this.d&&C(4),!this.p.length)this.p=_;else if(_.length){var n=new H(this.p.length+_.length);n.set(this.p),n.set(_,this.p.length),this.p=n}},e.prototype.c=function(_){this.s.i=+(this.d=_||!1);var n=this.s.b,t=xe(this.p,this.s,this.o);this.ondata(k_(t,n,this.s.b),this.d),this.o=k_(t,this.s.b-32768),this.s.b=this.o.length,this.p=k_(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(_,n){this.e(_),this.c(n)},e})(),si=(function(){function e(_,n){Zn([Kn,function(){return[H_,L_]}],this,Nn.call(this,_,n),function(t){var a=new L_(t.data);onmessage=H_(a)},7,0)}return e})();Yt=(function(){function e(_,n){this.c=Qn(),this.l=0,this.v=1,G_.call(this,_,n)}return e.prototype.push=function(_,n){this.c.p(_),this.l+=_.length,G_.prototype.push.call(this,_,n)},e.prototype.p=function(_,n){var t=In(_,this.o,this.v&&ii(this.o),n&&8,this.s);this.v&&(ei(t,this.o),this.v=0),n&&(Q(t,t.length-8,this.c.d()),Q(t,t.length-4,this.l)),this.ondata(t,n)},e.prototype.flush=function(_){G_.prototype.flush.call(this,_)},e})(),ys=(function(){function e(_,n){Zn([qn,Ta,function(){return[H_,G_,Yt]}],this,Nn.call(this,_,n),function(t){var a=new Yt(t.data);onmessage=H_(a)},8,1)}return e})();nt=(function(){function e(_,n){this.v=1,this.r=0,L_.call(this,_,n)}return e.prototype.push=function(_,n){if(L_.prototype.e.call(this,_),this.r+=_.length,this.v){var t=this.p.subarray(this.v-1),a=t.length>3?ti(t):4;if(a>t.length){if(!n)return}else this.v>1&&this.onmember&&this.onmember(this.r-t.length);this.p=t.subarray(a),this.v=0}L_.prototype.c.call(this,0),this.s.f&&!this.s.l?(this.v=Yn(this.s.p)+9,this.s={i:0},this.o=new H(0),this.push(new H(0),n)):n&&L_.prototype.c.call(this,n)},e})(),Sa=(function(){function e(_,n){var t=this;Zn([Kn,xa,function(){return[H_,L_,nt]}],this,Nn.call(this,_,n),function(a){var i=new nt(a.data);i.onmember=function(r){return postMessage(r)},onmessage=H_(i)},9,0,function(a){return t.onmember&&t.onmember(a)})}return e})();Kt=(function(){function e(_,n){this.c=st(),this.v=1,G_.call(this,_,n)}return e.prototype.push=function(_,n){this.c.p(_),G_.prototype.push.call(this,_,n)},e.prototype.p=function(_,n){var t=In(_,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(ai(t,this.o),this.v=0),n&&Q(t,t.length-4,this.c.d()),this.ondata(t,n)},e.prototype.flush=function(_){G_.prototype.flush.call(this,_)},e})(),Es=(function(){function e(_,n){Zn([qn,ga,function(){return[H_,G_,Kt]}],this,Nn.call(this,_,n),function(t){var a=new Kt(t.data);onmessage=H_(a)},10,1)}return e})();tt=(function(){function e(_,n){L_.call(this,_,n),this.v=_&&_.dictionary?2:1}return e.prototype.push=function(_,n){if(L_.prototype.e.call(this,_),this.v){if(this.p.length<6&&!n)return;this.p=this.p.subarray(ri(this.p,this.v-1)),this.v=0}n&&(this.p.length<4&&C(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),L_.prototype.c.call(this,n)},e})(),Na=(function(){function e(_,n){Zn([Kn,wa,function(){return[H_,L_,tt]}],this,Nn.call(this,_,n),function(t){var a=new tt(t.data);onmessage=H_(a)},11,0)}return e})();Jt=(function(){function e(_,n){this.o=Nn.call(this,_,n)||{},this.G=nt,this.I=L_,this.Z=tt}return e.prototype.i=function(){var _=this;this.s.ondata=function(n,t){_.ondata(n,t)}},e.prototype.push=function(_,n){if(this.ondata||C(5),this.s)this.s.push(_,n);else{if(this.p&&this.p.length){var t=new H(this.p.length+_.length);t.set(this.p),t.set(_,this.p.length)}else this.p=_;this.p.length>2&&(this.s=this.p[0]==31&&this.p[1]==139&&this.p[2]==8?new this.G(this.o):(this.p[0]&15)!=8||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,n),this.p=null)}},e})(),Is=(function(){function e(_,n){Jt.call(this,_,n),this.queuedSize=0,this.G=Sa,this.I=si,this.Z=Na}return e.prototype.i=function(){var _=this;this.s.ondata=function(n,t,a){_.ondata(n,t,a)},this.s.ondrain=function(n){_.queuedSize-=n,_.ondrain&&_.ondrain(n)}},e.prototype.push=function(_,n){this.queuedSize+=_.length,Jt.prototype.push.call(this,_,n)},e})();li=function(e,_,n,t){for(var a in e){var i=e[a],r=_+a,s=t;Array.isArray(i)&&(s=ge(t,i[1]),i=i[0]),ArrayBuffer.isView(i)?n[r]=[i,s]:(n[r+="/"]=[new H(0),s],li(i,r,n,t))}},aa=typeof TextEncoder<"u"&&new TextEncoder,Zt=typeof TextDecoder<"u"&&new TextDecoder,La=0;try{Zt.decode(Q_,{stream:!0}),La=1}catch{}Ca=function(e){for(var _="",n=0;;){var t=e[n++],a=(t>127)+(t>223)+(t>239);if(n+a>e.length)return{s:_,r:k_(e,n-1)};a?a==3?(t=((t&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,_+=String.fromCharCode(55296|t>>10,56320|t&1023)):a&1?_+=String.fromCharCode((t&31)<<6|e[n++]&63):_+=String.fromCharCode((t&15)<<12|(e[n++]&63)<<6|e[n++]&63):_+=String.fromCharCode(t)}},Ls=(function(){function e(_){this.ondata=_,La?this.t=new TextDecoder:this.p=Q_}return e.prototype.push=function(_,n){if(this.ondata||C(5),n=!!n,this.t){this.ondata(this.t.decode(_,{stream:!0}),n),n&&(this.t.decode().length&&C(8),this.t=null);return}this.p||C(4);var t=new H(this.p.length+_.length);t.set(this.p),t.set(_,this.p.length);var a=Ca(t),i=a.s,r=a.r;n?(r.length&&C(8),this.p=null):this.p=r,this.ondata(i,n)},e})(),Cs=(function(){function e(_){this.ondata=_}return e.prototype.push=function(_,n){this.ondata||C(5),this.d&&C(4),this.ondata(pn(_),this.d=n||!1)},e})();Ma=function(e){return e==1?3:e<6?2:e==9?1:0},Da=function(e,_){return _+30+N_(e,_+26)+N_(e,_+28)},Fa=function(e,_,n){var t=N_(e,_+28),a=N_(e,_+30),i=mi(e.subarray(_+46,_+46+t),!(N_(e,_+8)&2048)),r=_+46+t,s=Oa(e,r,a,n,l_(e,_+20),l_(e,_+24),l_(e,_+42)),o=s[0],l=s[1],m=s[2];return[N_(e,_+10),o,l,i,r+a+N_(e,_+32),m]},Oa=function(e,_,n,t,a,i,r){var s=a==4294967295,o=i==4294967295,l=r==4294967295,m=_+n,d=s+o+l;if(t&&d){for(;_+4<m;_+=4+N_(e,_+2))if(N_(e,_)==1)return[s?Xt(e,_+4+8*o):a,o?Xt(e,_+4):i,l?Xt(e,_+4+8*(o+s)):r,1];t<2&&C(13)}return[a,i,r,0]},fn=function(e){var _=0;if(e)for(var n in e){var t=e[n].length;t>65535&&C(9),_+=t+4}return _},Vn=function(e,_,n,t,a,i,r,s){var o=t.length,l=n.extra,m=s&&s.length,d=fn(l);Q(e,_,r!=null?33639248:67324752),_+=4,r!=null&&(e[_++]=20,e[_++]=n.os),e[_]=20,_+=2,e[_++]=n.flag<<1|(i<0&&8),e[_++]=a&&8,e[_++]=n.compression&255,e[_++]=n.compression>>8;var u=new Date(n.mtime==null?Date.now():n.mtime),f=u.getFullYear()-1980;if((f<0||f>119)&&C(10),Q(e,_,f<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),_+=4,i!=-1&&(Q(e,_,n.crc),Q(e,_+4,i<0?-i-2:i),Q(e,_+8,n.size)),Q(e,_+12,o),Q(e,_+14,d),_+=16,r!=null&&(Q(e,_,m),Q(e,_+6,n.attrs),Q(e,_+10,r),_+=14),e.set(t,_),_+=o,d)for(var p in l){var c=l[p],b=c.length;Q(e,_,+p),Q(e,_+2,b),e.set(c,_+4),_+=4+b}return m&&(e.set(s,_),_+=m),_},di=function(e,_,n,t,a){Q(e,_,101010256),Q(e,_+8,n),Q(e,_+10,n),Q(e,_+12,t),Q(e,_+16,a)},ve=(function(){function e(_){this.filename=_,this.c=Qn(),this.size=0,this.compression=0}return e.prototype.process=function(_,n){this.ondata(null,_,n)},e.prototype.push=function(_,n){this.ondata||C(5),this.c.p(_),this.size+=_.length,n&&(this.crc=this.c.d()),this.process(_,n||!1)},e})(),Ms=(function(){function e(_,n){var t=this;n||(n={}),ve.call(this,_),this.d=new G_(n,function(a,i){t.ondata(null,a,i)}),this.compression=8,this.flag=Ma(n.level)}return e.prototype.process=function(_,n){try{this.d.push(_,n)}catch(t){this.ondata(t,null,n)}},e.prototype.push=function(_,n){ve.prototype.push.call(this,_,n)},e})(),Ds=(function(){function e(_,n){var t=this;n||(n={}),ve.call(this,_),this.d=new Aa(n,function(a,i,r){t.ondata(a,i,r)}),this.compression=8,this.flag=Ma(n.level),this.terminate=this.d.terminate}return e.prototype.process=function(_,n){this.d.push(_,n)},e.prototype.push=function(_,n){ve.prototype.push.call(this,_,n)},e})(),Fs=(function(){function e(_){this.ondata=_,this.u=[],this.d=1}return e.prototype.add=function(_){var n=this;if(this.ondata||C(5),this.d&2)this.ondata(C(4+(this.d&1)*8,0,1),null,!1);else{var t=pn(_.filename),a=t.length,i=_.comment,r=i&&pn(i),s=a!=_.filename.length||r&&i.length!=r.length,o=a+fn(_.extra)+30;a>65535&&this.ondata(C(11,0,1),null,!1);var l=new H(o);Vn(l,0,_,t,s,-1);var m=[l],d=function(){for(var b=0,v=m;b<v.length;b++){var y=v[b];n.ondata(null,y,!1)}m=[]},u=this.d;this.d=0;var f=this.u.length,p=ge(_,{f:t,u:s,o:r,t:function(){_.terminate&&_.terminate()},r:function(){if(d(),u){var b=n.u[f+1];b?b.r():n.d=1}u=1}}),c=0;_.ondata=function(b,v,y){if(b)n.ondata(b,v,y),n.terminate();else if(c+=v.length,m.push(v),y){var E=new H(16);Q(E,0,134695760),Q(E,4,_.crc),Q(E,8,c),Q(E,12,_.size),m.push(E),p.c=c,p.b=o+c+16,p.crc=_.crc,p.size=_.size,u&&p.r(),u=1}else u&&d()},this.u.push(p)}},e.prototype.end=function(){var _=this;if(this.d&2){this.ondata(C(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){_.d&1&&(_.u.splice(-1,1),_.e())},t:function(){}}),this.d=3},e.prototype.e=function(){for(var _=0,n=0,t=0,a=0,i=this.u;a<i.length;a++){var r=i[a];t+=46+r.f.length+fn(r.extra)+(r.o?r.o.length:0)}for(var s=new H(t+22),o=0,l=this.u;o<l.length;o++){var r=l[o];Vn(s,_,r,r.f,r.u,-r.c-2,n,r.o),_+=46+r.f.length+fn(r.extra)+(r.o?r.o.length:0),n+=r.b}di(s,_,this.u.length,t,n),this.ondata(null,s,!0),this.d=2},e.prototype.terminate=function(){for(var _=0,n=this.u;_<n.length;_++){var t=n[_];t.t()}this.d=2},e})();Pa=(function(){function e(){}return e.prototype.push=function(_,n){this.ondata(null,_,n)},e.compression=0,e})(),Us=(function(){function e(){var _=this;this.i=new L_(function(n,t){_.ondata(null,n,t)})}return e.prototype.push=function(_,n){try{this.i.push(_,n)}catch(t){this.ondata(t,null,n)}},e.compression=8,e})(),ks=(function(){function e(_,n){var t=this;n<32e4?this.i=new L_(function(a,i){t.ondata(null,a,i)}):(this.i=new si(function(a,i,r){t.ondata(a,i,r)}),this.terminate=this.i.terminate)}return e.prototype.push=function(_,n){this.i.terminate&&(_=k_(_,0)),this.i.push(_,n)},e.compression=8,e})(),Gs=(function(){function e(_){this.onfile=_,this.k=[],this.o={0:Pa},this.p=Q_}return e.prototype.push=function(_,n){var t=this;if(this.onfile||C(5),this.p||C(4),this.c>0){var a=Math.min(this.c,_.length),i=_.subarray(0,a);if(this.c-=a,this.d?this.d.push(i,!this.c):this.k[0].push(i),_=_.subarray(a),_.length)return this.push(_,n)}else{var r=0,s=0,o=void 0,l=void 0;this.p.length?_.length?(l=new H(this.p.length+_.length),l.set(this.p),l.set(_,this.p.length)):l=this.p:l=_;for(var m=l.length,d=this.c,u=d&&this.d,f=function(){var v=l_(l,s);if(v==67324752){r=1,o=s,p.d=null,p.c=0;var y=N_(l,s+6),E=N_(l,s+8),h=y&2048,T=y&8,w=N_(l,s+26),g=N_(l,s+28);if(m>s+30+w+g){var x=[];p.k.unshift(x),r=2;var A=l_(l,s+18),S=l_(l,s+22),N=mi(l.subarray(s+30,s+=30+w),!h),L=Oa(l,s,g,2,A,S,0),D=L[0],V=L[1],z=L[3];T&&(D=-1-z),s+=g,p.c=D;var O,I={name:N,compression:E,start:function(){if(I.ondata||C(5),!D)I.ondata(null,Q_,!0);else{var P=t.o[E];P||I.ondata(C(14,"unknown compression type "+E,1),null,!1),O=D<0?new P(N):new P(N,D,V),O.ondata=function(a_,r_,b_){I.ondata(a_,r_,b_)};for(var M=0,j=x;M<j.length;M++){var t_=j[M];O.push(t_,!1)}t.k[0]==x&&t.c?t.d=O:O.push(Q_,!0)}},terminate:function(){O&&O.terminate&&O.terminate()}};D>=0&&(I.size=D,I.originalSize=V),p.onfile(I)}return"break"}else if(d){if(v==134695760)return o=s+=12+(d==-2&&8),r=3,p.c=0,"break";if(v==33639248)return o=s-=4,r=3,p.c=0,"break"}},p=this;s<m-4;++s){var c=f();if(c==="break")break}if(this.p=Q_,d<0){var b=r?l.subarray(0,o-12-(d==-2&&8)-(l_(l,o-16)==134695760&&4)):l.subarray(0,s);u?u.push(b,!!r):this.k[+(r==2)].push(b)}if(r&2)return this.push(l.subarray(s),n);this.p=l.subarray(s)}n&&(this.c&&C(13),this.p=null)},e.prototype.register=function(_){this.o[_.compression]=_},e})(),at=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(e){e()}});var Xi=new WeakMap;async function Vi(e){let _=await WebAssembly.compile(e);return Xi.set(_,e),_}function $i(e,_){let n=Xi.get(e);if(!(!n||_.length!==n.length)){for(let t=0;t<_.length;++t)if(_[t]!==n[t])return;return n}}var cn=class{readInput;bytes=new Uint8Array(0);offset=0;eof=!1;constructor(_){this.readInput=_}accept(_){if(_===null){this.eof=!0;return}this.bytes=typeof _=="string"?new TextEncoder().encode(_):new Uint8Array(_),this.offset=0}read(_,n=!0){if(_===0)return new Uint8Array(0);for(;!this.eof&&this.offset>=this.bytes.length;){let a=this.readInput?.()??null;if(a!==null&&typeof a=="object"&&"then"in a){if(!n)throw Promise.resolve(a).catch(()=>{}),new Error("Asynchronous stdin requires WebAssembly JSPI.");return Promise.resolve(a).then(i=>(this.accept(i),this.read(_)))}this.accept(a)}let t=this.bytes.subarray(this.offset,this.offset+_);return this.offset+=t.byteLength,t}readIovecs(_,n,t,a){let i=new DataView(_.buffer),r=[],s=0;for(let m=0;m<t>>>0;++m){let d=(n>>>0)+8*m,u=i.getUint32(d,!0),f=i.getUint32(d+4,!0);f>0&&(r.push({address:u,length:f}),s+=f)}let o=m=>{let d=new Uint8Array(_.buffer),u=0;for(let{address:f,length:p}of r){if(u===m.length)break;let c=m.subarray(u,u+p);d.set(c,f),u+=c.byteLength}return new DataView(d.buffer).setUint32(a>>>0,u,!0),0},l=this.read(s);return l instanceof Promise?l.then(o):o(l)}};function me(){if(typeof WebAssembly>"u")return;let e=WebAssembly;if(typeof e.Suspending=="function"&&typeof e.promising=="function")return e}function de(e){return e instanceof WebAssembly.Module&&WebAssembly.Module.imports(e).some(_=>(_.module==="wasi_snapshot_preview1"||_.module==="wasi_unstable")&&_.kind==="function"&&_.name==="poll_oneoff")}function Pt(e,_,n,t){return{..._.wasiImport,fd_read:new e.Suspending((a,i,r,s)=>_.fds[a]===n?t.readIovecs(_.inst.exports.memory,i,r,s):_.wasiImport.fd_read(a,i,r,s))}}function i_(e){return e.reason===void 0?new DOMException("Runtime asset load aborted","AbortError"):e.reason}function wn(e,_,n){return _?new Promise((t,a)=>{let i=!1,r=()=>{i||(i=!0,_.removeEventListener("abort",r),a(i_(_)))};_.addEventListener("abort",r,{once:!0}),e.then(s=>{if(i){n&&Promise.resolve().then(()=>n(s,_.reason)).catch(()=>{});return}i=!0,_.removeEventListener("abort",r),t(s)},s=>{i||(i=!0,_.removeEventListener("abort",r),a(s))}),_.aborted&&r()}):e}var Xe=class{maxBytes;maxEntries;entries=new Map;inFlight=new Map;inFlightKeyBytes=0;identities=new WeakMap;nextIdentity=0;bytes=0;hits=0;misses=0;disposed=!1;constructor(_=256*1024*1024,n=64){if(this.maxBytes=_,this.maxEntries=n,!Number.isSafeInteger(_)||_<0||!Number.isSafeInteger(n)||n<0)throw new TypeError("Runtime cache limits must be non-negative safe integers")}identity(_){if(!_)return 0;let n=this.identities.get(_);return n===void 0&&(n=++this.nextIdentity,this.identities.set(_,n)),n}deleteIfSame(_,n){let t=this.entries.get(_);!t||t.value!==n||(this.entries.delete(_),this.bytes-=t.bytes)}get(_){if(this.disposed)return;let n=this.entries.get(_);if(!n){this.misses++;return}return this.hits++,this.entries.delete(_),this.entries.set(_,n),n.value}set(_,n,t){if(this.disposed)return;if(!Number.isSafeInteger(t)||t<0)throw new TypeError("Invalid cache byte count");let a=t+_.length*2;if(this.maxEntries===0||a>this.maxBytes)return;let i=this.entries.get(_);for(i&&(this.bytes-=i.bytes),this.entries.delete(_),this.entries.set(_,{value:n,bytes:a}),this.bytes+=a;this.entries.size>this.maxEntries||this.bytes>this.maxBytes;){let r=this.entries.keys().next().value;this.bytes-=this.entries.get(r).bytes,this.entries.delete(r)}}share(_,n,t,a){if(n.aborted)return Promise.reject(i_(n));let i=this.inFlight.get(_);if(!i){if(this.disposed||this.inFlight.size>=this.maxEntries||this.inFlightKeyBytes+_.length*2>this.maxBytes)return Promise.resolve().then(()=>{if(n.aborted)throw i_(n);return wn(t(n,l=>{if(!n.aborted)try{a?.(l)}catch{}}),n)});let s={controller:new AbortController,promise:void 0,consumers:new Set,progress:new Map,settled:!1,keyBytes:_.length*2};this.inFlight.set(_,s),this.inFlightKeyBytes+=s.keyBytes,s.promise=Promise.resolve().then(()=>{if(s.controller.signal.aborted)throw i_(s.controller.signal);return t(s.controller.signal,(l,m="")=>{s.progress.set(m,l);for(let d of s.consumers)try{d(l)}catch{}})});let o=()=>{s.settled=!0,s.progress.clear(),this.removeOperation(_,s)};s.promise.then(o,o),i=s}let r=i;return new Promise((s,o)=>{let l=!0,m=f=>{l&&a?.(f)},d=()=>{l=!1,n.removeEventListener("abort",u),r.consumers.delete(m),!r.settled&&r.consumers.size===0&&(this.removeOperation(_,r),r.controller.abort(i_(n)))},u=()=>{l&&(d(),o(i_(n)))};r.consumers.add(m),n.addEventListener("abort",u,{once:!0}),r.promise.then(f=>{l&&(d(),s(f))},f=>{l&&(d(),o(f))});for(let f of r.progress.values())try{m(f)}catch{}n.aborted&&u()})}removeOperation(_,n){this.inFlight.get(_)===n&&(this.inFlight.delete(_),this.inFlightKeyBytes-=n.keyBytes)}stats(){return{hits:this.hits,misses:this.misses,entries:this.entries.size,bytes:this.bytes,inFlight:this.inFlight.size,disposed:this.disposed}}dispose(){this.disposed||(this.disposed=!0,this.entries.clear(),this.inFlight.clear(),this.inFlightKeyBytes=0,this.identities=new WeakMap,this.bytes=0)}};var Gn=class extends Error{code;phase;runtimeId;profileId;recoverable;constructor(_,n){super(_,{cause:n.cause}),this.name="WasmIdleError",this.code=n.code,this.phase=n.phase,this.runtimeId=n.runtimeId,this.profileId=n.profileId,this.recoverable=n.recoverable??!1}};var S_=class extends Gn{constructor(_,n={}){super(_,{...n,code:"runtime-configuration",phase:n.phase??"configuration",recoverable:n.recoverable??!1}),this.name="RuntimeConfigurationError"}};var y_=class extends Gn{constructor(_,n={}){super(_,{...n,code:"asset-integrity",phase:n.phase??"asset",recoverable:n.recoverable??!1}),this.name="AssetIntegrityError"}};var ce=class extends Gn{limit;actual;constructor(_,n){super(_,{...n,code:"output-limit",phase:n.phase??"execute",recoverable:n.recoverable??!0}),this.name="OutputLimitError",this.limit=n.limit,this.actual=n.actual}};var ji=new Set(["application/javascript","text/javascript"]);async function Yi(e){let _=e.stage??"compressed",n={runtimeId:e.runtimeId,profileId:e.profileId};if(!e.asset||e.asset.includes("\0"))throw new y_("Runtime asset identity must be a non-empty safe string",n);if(!ArrayBuffer.isView(e.bytes)||Object.prototype.toString.call(e.bytes)!=="[object Uint8Array]")throw new y_(`Runtime asset ${e.asset} did not provide byte data`,n);let t,a,i;if(typeof e.expected=="string"){if(_==="uncompressed")throw new y_(`Runtime asset ${e.asset} is missing uncompressed integrity metadata`,n);t=e.expected}else if(e.expected&&typeof e.expected=="object")if(_==="compressed")t=e.expected.sha256,a=e.expected.bytes,e.expected.uncompressedSha256===void 0&&e.expected.uncompressedBytes===void 0&&(i=e.expected.mediaType);else{if(e.expected.uncompressedSha256===void 0||e.expected.uncompressedBytes===void 0)throw new y_(`Runtime asset ${e.asset} is missing uncompressed integrity metadata`,n);t=e.expected.uncompressedSha256,a=e.expected.uncompressedBytes,i=e.expected.mediaType}else throw new y_(`Runtime asset ${e.asset} has invalid integrity metadata`,n);if(!/^[a-f0-9]{64}$/u.test(t))throw new y_(`Runtime asset ${e.asset} has an invalid expected ${_} SHA-256 digest`,n);if(a!==void 0&&(!Number.isSafeInteger(a)||a<0))throw new y_(`Runtime asset ${e.asset} has an invalid expected ${_} byte size`,n);if(a!==void 0&&e.bytes.byteLength!==a)throw new y_(`Runtime asset ${e.asset} ${_} size mismatch: expected ${a} bytes, received ${e.bytes.byteLength}`,n);if(i!==void 0){if(!i.includes("/"))throw new y_(`Runtime asset ${e.asset} has an invalid expected MIME type`,n);let l=e.mimeType?.split(";",1)[0]?.trim().toLowerCase()||"missing",m=i.trim().toLowerCase();if(l!==m&&!(ji.has(l)&&ji.has(m)))throw new y_(`Runtime asset ${e.asset} MIME type mismatch: expected ${m}, received ${l}`,n)}if(!globalThis.crypto?.subtle)throw new y_("Web Crypto SHA-256 is unavailable",n);let r=e.bytes.byteOffset===0&&e.bytes.byteLength===e.bytes.buffer.byteLength&&e.bytes.buffer instanceof ArrayBuffer?e.bytes.buffer:Uint8Array.from(e.bytes).buffer,s=new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",r)),o=Array.from(s,l=>l.toString(16).padStart(2,"0")).join("");if(o!==t)throw new y_(`Runtime asset ${e.asset} ${_} SHA-256 mismatch: expected ${t}, received ${o}`,n);return Object.freeze({asset:e.asset,stage:_,sha256:o,bytes:e.bytes.byteLength,mediaType:i?e.mimeType?.split(";",1)[0]?.trim().toLowerCase():void 0})}var ms="1.7.0",Qi=ms;var Ki=64*1024*1024;function Bt(e){let _=Object.freeze(je(e)),n=async a=>{if(!(!_.enabled||typeof a!="string"||!a||a.length>64*1024))try{let i=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(a)),r=Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("");return{url:`https://wasm-idle.invalid/.generated-assets/${_.namespace}/${r}`,validationKey:`generated-v1:${r}`}}catch{return}},t=(a,i)=>a.references.some(r=>r.url===i.url&&r.validationKey===i.validationKey);return Object.freeze({async read(a,i){o_(i);let r=await n(a);if(r)return Gt(_,i,async(s,o,l)=>{let m=(await Ve(o)).find(u=>t(u,r));if(!m||m.bytes>Math.min(_.maxEntryBytes,_.maxBytes,Ki))return;let d=await s.match(ue(_,m.sha256));try{if(!d)throw new Error("Generated artifact body is missing");let u=await bs(d,m.bytes,l);await yn(Yi({asset:r.url,bytes:u,expected:m}),l),o_(l);try{Ji(m,{...r,sha256:m.sha256,bytes:m.bytes},_),await Hn(o,"readwrite",f=>f.put(m))}catch{}return u}catch{o_(l),await $e(s,o,_,m);return}})},async write(a,i,r){if(o_(r),!_a(_)||!i.byteLength||i.byteLength>Math.min(_.maxBytes,_.maxEntryBytes,Ki))return!1;let s=await n(a);if(!s)return!1;let o=Uint8Array.from(i),l;try{l=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",o)),m=>m.toString(16).padStart(2,"0")).join("")}catch{return!1}return await Gt(_,r,async(m,d)=>{let u=await Ve(d),f=new Set(u.map(b=>ue(_,b.sha256)));for(let b of await m.keys())f.has(b.url)||await m.delete(b);for(let b of u)b.sha256===l||!t(b,s)||(b.references=b.references.filter(v=>v.url!==s.url||v.validationKey!==s.validationKey),b.references.length?await Hn(d,"readwrite",v=>v.put(b)):await $e(m,d,_,b));u=await Ve(d);let p=u.find(b=>b.sha256===l),c=p??{sha256:l,bytes:o.byteLength,lastUsed:0,references:[]};if(c.bytes!==o.byteLength||(Ji(c,{...s,sha256:l,bytes:o.byteLength},_),!await vs(m,d,_,u,p?0:o.byteLength,p?0:1,l)))return!1;o_(r),await m.put(ue(_,l),new Response(o,{headers:{"Content-Type":"application/octet-stream","Content-Length":String(o.byteLength)}}));try{await Hn(d,"readwrite",b=>(b.delete(Wt),b.put(c)))}catch(b){throw p||await m.delete(ue(_,l)),b}return!0})??!1},async remove(a,i){let r=await n(a);r&&await Gt(_,i,async(s,o)=>{for(let l of await Ve(o))t(l,r)&&(l.references=l.references.filter(m=>m.url!==r.url||m.validationKey!==r.validationKey),l.references.length?await Hn(o,"readwrite",m=>m.put(l)):await $e(s,o,_,l))})}})}var qi=Object.freeze({enabled:!0,maxBytes:512*1024*1024,maxEntryBytes:512*1024*1024,maxEntries:4096,storageReserveBytes:64*1024*1024,eviction:"lru",namespace:"wasm-idle",version:Qi}),Ht=3e3,ds=3e4,Ut=new Set,cs={};function je(...e){return us([cs,...e])}function us(e){let _={...qi};for(let n of e)if(n===!1)_.enabled=!1;else if(n)for(let[t,a]of Object.entries(n))a!==void 0&&Object.hasOwn(qi,t)&&(_[t]=a);for(let n of["maxBytes","maxEntryBytes","maxEntries","storageReserveBytes"])if(!Number.isSafeInteger(_[n])||_[n]<0)throw new TypeError(`Invalid asset cache ${n}`);if(typeof _.enabled!="boolean"||!["lru","none"].includes(_.eviction))throw new TypeError("Invalid asset cache policy");if(typeof _.namespace!="string"||!/^[a-zA-Z0-9._-]{1,100}$/u.test(_.namespace))throw new TypeError("Invalid asset cache namespace");if(typeof _.version!="string"||!_.version||_.version.length>256)throw new TypeError("Invalid asset cache version");return _}function o_(e){if(e?.aborted)throw e.reason!==void 0?e.reason:new DOMException("Aborted","AbortError")}function kt(e){return`wasm-idle-assets-v1:${e.namespace}`}function ue(e,_){return`https://wasm-idle.invalid/.runtime-assets/${e.namespace}/${_}`}function _a(e){try{return e.enabled&&e.maxBytes>0&&e.maxEntryBytes>0&&e.maxEntries>0&&typeof globalThis.caches<"u"&&typeof globalThis.indexedDB<"u"&&typeof globalThis.navigator?.locks?.request=="function"}catch{return!1}}function yn(e,_){return new Promise((n,t)=>{let a=()=>{_.removeEventListener("abort",a),t(_.reason)};e.then(i=>{_.removeEventListener("abort",a),_.aborted?t(_.reason):n(i)},i=>{_.removeEventListener("abort",a),t(i)}),_.aborted?a():_.addEventListener("abort",a,{once:!0})})}function fs(e,_){return o_(_),new Promise((n,t)=>{let a=!1,i=indexedDB.open(e,1),r=()=>{a=!0,_.removeEventListener("abort",r),t(_.reason)};_.addEventListener("abort",r,{once:!0}),i.onupgradeneeded=()=>{a?i.transaction?.abort():i.result.createObjectStore("assets",{keyPath:"sha256"})},i.onsuccess=()=>{_.removeEventListener("abort",r),a?i.result.close():(a=!0,n(i.result))},i.onerror=()=>{_.removeEventListener("abort",r),a=!0,t(i.error)}})}function Hn(e,_,n){return o_(e.signal),new Promise((t,a)=>{let i=e.connection.transaction("assets",_),r=()=>{try{i.abort()}catch{}},s=setTimeout(r,Ht);e.signal.addEventListener("abort",r,{once:!0});let o=()=>{clearTimeout(s),e.signal.removeEventListener("abort",r)},l;try{l=n(i.objectStore("assets"))}catch(m){o();try{i.abort()}catch{}a(m);return}i.oncomplete=()=>{o(),e.signal.aborted?a(e.signal.reason):t(l.result)},i.onabort=()=>{o(),a(e.signal.aborted?e.signal.reason:i.error??new Error("Asset cache database transaction failed"))}})}async function Gt(e,_,n,t="exclusive"){if(o_(_),!_a(e))return;let a=new AbortController,i=()=>a.abort(_?.reason);_?.addEventListener("abort",i,{once:!0});let r=kt(e),s=setTimeout(()=>{Ut.add(r),a.abort(new Error("Asset cache lock timed out"))},Ut.has(r)?Ht:ds);try{let o=navigator.locks.request(r,{signal:a.signal,mode:t},async()=>{let l=a.signal;Ut.delete(r),o_(l),clearTimeout(s),s=setTimeout(()=>a.abort(new Error("Asset cache operation timed out")),Ht);let m=await fs(kt(e),l);try{o_(l);let d=await yn(caches.open(kt(e)),l);o_(l);let f=await n({match:(...p)=>(o_(l),yn(d.match(...p),l)),keys:(...p)=>(o_(l),yn(d.keys(...p),l)),put:async(...p)=>{o_(l),await d.put(...p),o_(l)},delete:async(...p)=>{o_(l);let c=await d.delete(...p);return o_(l),c}},{connection:m,signal:l},l);return o_(l),f}finally{m.close()}});return await yn(o,a.signal)}catch{o_(_);return}finally{clearTimeout(s),_?.removeEventListener("abort",i)}}function Ji(e,_,n){let t=_.version??n.version;if(!e.references.some(a=>a.version===t&&a.url===_.url&&a.validationKey===_.validationKey)){if(e.references.length>=4096)throw new Error("Asset cache reference limit reached");e.references.push({version:t,url:_.url,validationKey:_.validationKey})}e.lastUsed=Date.now()}function Zi(e){return!!e&&/^[a-f0-9]{64}$/u.test(e.sha256)&&Number.isSafeInteger(e.bytes)&&e.bytes>=0&&Number.isFinite(e.lastUsed)&&Array.isArray(e.references)&&e.references.length<=4096&&e.references.every(_=>typeof _?.version=="string"&&typeof _.url=="string"&&(_.validationKey===void 0||typeof _.validationKey=="string"))}var Wt="!usage-v1";async function na(e,_){await Hn(e,"readwrite",n=>(n.delete(Wt),n.delete(_)))}async function Ve(e){let _=await Hn(e,"readonly",n=>n.getAll());for(let n of _)n.sha256!==Wt&&!Zi(n)&&await na(e,n.sha256);return _.filter(Zi)}async function $e(e,_,n,t){await e.delete(ue(n,t.sha256)),await na(_,t.sha256)}async function ps(e){try{return o_(e),await yn(Promise.resolve(navigator.storage?.estimate?.()),e)}catch{o_(e);return}}async function bs(e,_,n){o_(n);let t=e.body?.getReader();if(!t)return new Uint8Array;let a=[],i=0;try{for(;;){o_(n);let{done:o,value:l}=await yn(t.read(),n);if(o)break;if(i+=l.byteLength,i>_)throw new Error("Cached asset exceeds expected size");a.push(l)}}catch(o){throw t.cancel().catch(()=>{}),o}finally{t.releaseLock()}let r=new Uint8Array(i),s=0;for(let o of a)r.set(o,s),s+=o.byteLength;return r}async function hs(e,_,n){let t=await ps(n);return typeof t?.quota!="number"||typeof t.usage!="number"||!Number.isFinite(t.quota)||!Number.isFinite(t.usage)?e.maxBytes:Math.max(0,Math.min(e.maxBytes,t.quota-t.usage+_-e.storageReserveBytes))}async function vs(e,_,n,t,a,i,r){let s=t.reduce((d,u)=>d+u.bytes,0),o=t.length,l=await hs(n,s,_.signal);if(a>l||i>n.maxEntries)return!1;let m=()=>s+a<=l&&o+i<=n.maxEntries;if(m())return!0;if(n.eviction==="none")return!1;for(let d of[...t].sort((u,f)=>u.lastUsed-f.lastUsed||u.sha256.localeCompare(f.sha256)))if(d.sha256!==r&&(await $e(e,_,n,d),s-=d.bytes,t.splice(t.indexOf(d),1),o--,m()))return!0;return m()}var un=class extends Error{code;path;limit;actual;constructor(_,n,t={}){super(n),this.name="WorkspaceValidationError",this.code=_,this.path=t.path,this.limit=t.limit,this.actual=t.actual}},Ts=Object.freeze({maxFiles:256,maxFileBytes:2*1024*1024,maxTotalBytes:8*1024*1024,maxPathBytes:1024,caseSensitive:!1}),sc=new TextEncoder;var Ye=Object.getPrototypeOf(Uint8Array.prototype),oc=Object.getOwnPropertyDescriptor(Ye,Symbol.toStringTag).get,lc=Object.getOwnPropertyDescriptor(Ye,"byteLength").get,mc=Object.getOwnPropertyDescriptor(Ye,"byteOffset").get,dc=Object.getOwnPropertyDescriptor(Ye,"buffer").get;function fe(e,_,n=[]){let t=new TextEncoder;function a(s){let o=s.map(m=>t.encode(m+"\0")),l=o.reduce((m,d)=>m+d.length,0);return{sizes(m,d){let u=new DataView(e());return u.setUint32(m>>>0,o.length,!0),u.setUint32(d>>>0,l,!0),0},get(m,d){let u=e(),f=new DataView(u),p=new Uint8Array(u),c=d>>>0,b=m>>>0;for(let v of o)f.setUint32(b,c,!0),p.set(v,c),b+=4,c+=v.length;return 0}}}let i=a(_),r=a(n);return{args_sizes_get:i.sizes,args_get:i.get,environ_sizes_get:r.sizes,environ_get:r.get}}function zt(e){return e===1&&typeof performance<"u"?BigInt(Math.floor(performance.now()*1e6)):BigInt(Date.now())*1000000n}function pe(e,_,n){return(t,a,i,r)=>{n?.throwIfAborted();let s=()=>_?Number(_(t,a,i,r)):52;if(i!==1)return s();let o=new DataView(e()),l=t>>>0;if(o.getUint8(l+8)!==0)return s();let m=o.getUint32(l+16,!0),d=o.getUint16(l+40,!0);if(m>1||d>1)return s();let u=o.getBigUint64(l,!0),f=o.getBigUint64(l+24,!0),p=d===1?m:1,c=d===1?f:zt(p)+f;function b(){let v=new DataView(e());return new Uint8Array(v.buffer,a>>>0,32).fill(0),v.setBigUint64(a>>>0,u,!0),v.setUint32(r>>>0,1,!0),0}return c<=zt(p)?b():new Promise((v,y)=>{let E;function h(){clearTimeout(E),y(n.reason)}function T(){let w=c-zt(p);if(w>0n){E=setTimeout(T,Math.min(2147483647,Number((w+999999n)/1000000n)));return}n?.removeEventListener("abort",h);try{v(b())}catch(g){y(g)}}n?.addEventListener("abort",h,{once:!0}),T()})}}function I_(e){if(e.debugMode!==void 0){if(e.debugMode==="none"||e.debugMode==="trace"||e.debugMode==="lldb")return e.debugMode;throw new Error(`unsupported wasm-clang debug mode: ${String(e.debugMode)}`)}return e.debug?"trace":"none"}function Bn(e,..._){let n={};for(let t of _)n[t]=(e[t]||(()=>0)).bind(e);return n}function An(e,_,n=-1){let t=n===-1?e.length:_+n,a="";for(let i=_;i<t&&e[i];++i)a+=String.fromCharCode(e[i]);return a}function ea(e,_,n=-1){let t=n===-1?e.length:_+n,a=[];for(let i=_;i<t&&e[i];++i)a.push(e[i]);return new TextDecoder().decode(Uint8Array.from(a))}function En(e,_,n){(_<0||!Number.isInteger(_))&&(e=e.subarray(_,_+n),_=0);let t=_+n;if(!Number.isInteger(n)||n<=0||t>e.length)throw new Error("TAR has an invalid octal number");if(e[_]===128||e[_]===255){let r=BigInt(e[_]&127);for(let o=_+1;o<t;++o)r=r<<8n|BigInt(e[o]);let s=Number(BigInt.asIntN(n*8-1,r));if(!Number.isSafeInteger(s))throw new Error("TAR number exceeds the safe integer range");return s}for(;_<t&&e[_]===32;)++_;let a=_,i=0;for(;_<t;++_){let r=e[_]-48;if(r<0||r>7)break;i=i*8+r}if(_===a)throw new Error("TAR has an invalid octal number");for(;_<t&&(e[_]===0||e[_]===32);)++_;if(_!==t)throw new Error("TAR has an invalid octal number");if(!Number.isSafeInteger(i))throw new Error("TAR number exceeds the safe integer range");return i}var Sn=class{memory;view;buffer;u8;u32;constructor(_){this.memory=_,this.buffer=_.buffer,this.view=new DataView(this.buffer),this.u8=new Uint8Array(this.buffer),this.u32=new Uint32Array(this.buffer)}check(){this.buffer.byteLength===0&&(this.buffer=this.memory.buffer,this.view=new DataView(this.buffer),this.u8=new Uint8Array(this.buffer),this.u32=new Uint32Array(this.buffer))}read8(_){return this.u8[_]}read32(_){return this.u32[_>>2]}readInt32(_){return this.view.getInt32(_,!0)}readFloat32(_){return this.view.getFloat32(_,!0)}readFloat64(_){return this.view.getFloat64(_,!0)}readStr(_,n){return An(this.u8,_,n)}readStrR(_,n){return ea(this.u8,_,n)}write8(_,n){this.u8[_]=n}write32(_,n){this.u32[_>>2]=n}write64(_,n,t=0){this.write32(_,n),this.write32(_+4,t)}writeStr(_,n){return _+=this.write(_,n),this.write8(_,0),n.length+1}writeUint8(_,n){return new Uint8Array(this.buffer,_,n.length).set(n),n.length}write(_,n){if(typeof n=="string"){let t=new Uint8Array(this.buffer,_,n.length);for(let a=0;a<n.length;a++)t[a]=n.charCodeAt(a);return t.length}return this.writeUint8(_,n instanceof Uint8Array?n:new Uint8Array(n))}};var Ga=new WeakMap,Ha=new AbortController().signal;function Ba(e){let _=e??globalThis.fetch;if(!_)throw new Error("Fetch is unavailable while loading runtime assets");let n=Ga.get(_);return n||(n=new Xe,Ga.set(_,n)),{provider:_,cache:n}}var Wa=new WeakMap;function za(e){return Wa.get(e)??Promise.resolve(void 0)}async function Ws(e){try{return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",e)),_=>_.toString(16).padStart(2,"0")).join("")}catch{return}}var zs=e=>e.byteLength>=2&&e[0]===31&&e[1]===139,ne=128*1024*1024,nu=4*1024*1024,Xa=64*1024,Xs=64*1024*1024;function Va(e,_,n,t,a){let i=_+n.byteLength;if(i>e.byteLength){let r=new Uint8Array(Math.min(t,Math.max(i,e.byteLength*2,a)));_>0&&r.set(e.subarray(0,_)),e=r}return e.set(n,_),e}async function $a(e,_,n,t,a=0){let i=e.getReader(),r=t,s=!1;if(r?.aborted){s=!0;let c=i_(r);try{Promise.resolve(i.cancel(c)).catch(()=>{})}catch{}try{i.releaseLock()}catch{}throw c}let o,l=r?new Promise((c,b)=>{o=()=>{if(s)return;s=!0;let v=i_(r);try{Promise.resolve(i.cancel(v)).catch(()=>{})}catch{}b(v)},r.addEventListener("abort",o,{once:!0})}):void 0,m=new Uint8Array(a?0:Math.min(Xa,n)),d=0,u=!1,f,p;try{for(m_(r);;){let c=i.read(),{done:b,value:v}=l?await Promise.race([c,l]):await c;if(m_(r),b)break;if(!v)continue;let y=d+v.byteLength;if(y>n)throw new Error(`Runtime asset ${_} decompressed size exceeds the ${n} byte limit`);m=Va(m,d,v,n,a),d=y}m_(r),f=m.subarray(0,d),u=!0}catch(c){if(r?.aborted)throw i_(r);if(!s){s=!0;try{Promise.resolve(i.cancel(c)).catch(()=>{})}catch{}}throw c}finally{o&&r?.removeEventListener("abort",o);try{i.releaseLock()}catch(c){u&&(p={error:c})}}if(p)throw p.error;return f}function ja(e){let _;try{_=new URL(e,typeof location<"u"?location.href:void 0)}catch{throw new Error("Runtime asset URL must be absolute outside a browser document")}if(_.protocol!=="http:"&&_.protocol!=="https:")throw new Error("Runtime assets must use HTTP(S)");if(_.username||_.password)throw new Error("Runtime asset URLs must not include credentials");if(_.hash)throw new Error("Runtime asset URLs must not include fragments");return _}function Ya(e){let _=e.headers.get("Content-Length");if(_===null)return 0;let n=Number(_);if(!/^\d+$/u.test(_)||!Number.isSafeInteger(n))throw new Error("Runtime asset has an invalid Content-Length");return n}function m_(e){if(e?.aborted)throw i_(e)}function z_(e,_){try{e.body?.cancel(_).catch(()=>{})}catch{}}async function Vs(e,_,n,t,a,i=0){if(a?.aborted){let v=i_(a);throw z_(e,v),v}let r;try{r=Ya(e)}catch(v){throw z_(e,v),v}if(r>n)throw z_(e),new Error(`Runtime asset ${_} size exceeds the ${n} byte limit`);if(!e.body){let v=new Uint8Array(await wn(e.arrayBuffer(),a));if(a?.aborted)throw i_(a);if(v.byteLength>n)throw new Error(`Runtime asset ${_} size exceeds the ${n} byte limit`);let y=v.slice();return t?.set?.(1),{bytes:y,ownsExactBuffer:!0}}let s=a,o=e.body.getReader(),l=!1,m=v=>{if(!l){l=!0;try{Promise.resolve(o.cancel(v)).catch(()=>{})}catch{}}};if(s?.aborted){let v=i_(s);m(v);try{o.releaseLock()}catch{}throw v}let d,u=s?new Promise((v,y)=>{d=()=>{let E=i_(s);m(E),y(E)},s.addEventListener("abort",d,{once:!0})}):void 0,f,p=0,c,b;try{for(f=new Uint8Array(i?0:Math.min(n,r||Xa));;){m_(s);let v=o.read(),{done:y,value:E}=u?await Promise.race([v,u]):await v;if(m_(s),y)break;if(!E)continue;let h=p+E.byteLength;if(h>n){let T=new Error(`Runtime asset ${_} size exceeds the ${n} byte limit`);throw m(T),T}f=Va(f,p,E,n,i),p=h,r>0&&t?.set?.(p/r)}m_(s),c=f.subarray(0,p)}catch(v){if(s?.aborted){let y=i_(s);throw m(y),y}throw m(v),v}finally{d&&s?.removeEventListener("abort",d);try{o.releaseLock()}catch(v){s?.aborted||(b={error:v})}}if(s?.aborted){let v=i_(s);throw m(v),v}if(b)throw b.error;return{bytes:c,ownsExactBuffer:c.byteLength===f.byteLength}}async function $s(e,_="runtime asset",n=ne,t){if(!Number.isSafeInteger(n)||n<0)throw new Error("Runtime asset decompression limit must be a non-negative safe integer");if(m_(t),!zs(e)){if(e.byteLength>n)throw new Error(`Runtime asset ${_} decompressed size exceeds the ${n} byte limit`);return e}if(typeof DecompressionStream!="function")throw new Error(`Failed to decompress runtime asset ${_}: DecompressionStream('gzip') is unavailable`);try{let a=Uint8Array.from(e),i=new ReadableStream({start(o){o.enqueue(a),o.close()}}),r=new DecompressionStream("gzip"),s=i.pipeThrough({readable:r.readable,writable:r.writable});return await $a(s,_,n,t)}catch(a){throw t?.aborted?i_(t):new Error(`Failed to decompress runtime asset ${_}: ${a instanceof Error?a.message:String(a)}`)}}async function js(e,_,n,t,a,i=0){if(a?.aborted){let g=i_(a);throw z_(e,g),g}let r;try{r=Ya(e)}catch(g){throw z_(e,g),g}if(r>n)throw z_(e),new Error(`Runtime asset ${_} download size exceeds the ${n} byte limit`);if(!e.body){let g=new Uint8Array(await wn(e.arrayBuffer(),a));if(m_(a),g.byteLength>n)throw new Error(`Runtime asset ${_} download size exceeds the ${n} byte limit`);let x=await $s(g,_,n,a);m_(a);let A=x===g?g.slice():x;return t?.set?.(1),A}let s=e.body.getReader(),o=[],l=0,m=0,d=!1,u=!1,f=!1,p=()=>{u||(u=!0,s.releaseLock())},c=g=>{if(!(u||f)){f=!0;try{Promise.resolve(s.cancel(g)).catch(()=>{})}catch{}try{p()}catch{}}};if(a?.aborted){let g=i_(a);throw c(g),g}let b,v=a?new Promise((g,x)=>{b=()=>{let A=i_(a);c(A),x(A)},a.addEventListener("abort",b,{once:!0})}):void 0;try{for(m_(a);l<2;){let g=s.read(),{done:x,value:A}=v?await Promise.race([g,v]):await g;if(m_(a),x){d=!0,p();break}if(!A)continue;let S=m+A.byteLength;if(S>n){let N=new Error(`Runtime asset ${_} download size exceeds the ${n} byte limit`);throw c(N),N}o.push(A),l+=A.byteLength,m=S,r>0&&t?.set?.(Math.min(m/r,1))}m_(a)}catch(g){throw c(g),a?.aborted?i_(a):g}finally{b&&a?.removeEventListener("abort",b)}let y,E;for(let g of o){for(let x of g)if(y===void 0?y=x:E===void 0&&(E=x),E!==void 0)break;if(E!==void 0)break}let h=0,T=new ReadableStream({async pull(g){if(h<o.length){g.enqueue(o[h++]);return}if(d){g.close();return}try{let{done:x,value:A}=await s.read();if(m_(a),x){d=!0,p(),g.close();return}if(!A)return;let S=m+A.byteLength;if(S>n){let N=new Error(`Runtime asset ${_} download size exceeds the ${n} byte limit`);c(N),g.error(N);return}m=S,r>0&&t?.set?.(Math.min(m/r,1)),g.enqueue(A)}catch(x){c(x),g.error(x)}},cancel(g){c(g)}}),w=T;if(y===31&&E===139){if(typeof DecompressionStream!="function"){let x=new Error(`Failed to decompress runtime asset ${_}: DecompressionStream('gzip') is unavailable`);throw c(x),x}let g=new DecompressionStream("gzip");w=T.pipeThrough({readable:g.readable,writable:g.writable})}try{let g=await $a(w,_,n,a,i);return t?.set?.(1),g}catch(g){throw c(g),a?.aborted?i_(a):new Error(`Failed to decompress runtime asset ${_}: ${g instanceof Error?g.message:String(g)}`)}}async function Ys(e,_,n,t){m_(t);let{unzipSync:a}=await Promise.resolve().then(()=>(ka(),Ua));m_(t);let i,r=a(e,{filter(s){if(s.name.endsWith("/")||i!==void 0)return!1;if(s.originalSize>n)throw new Error(`Runtime asset ${_} extracted size exceeds the ${n} byte limit`);return i=s.name,!0}});m_(t);for(let[s,o]of Object.entries(r))if(!s.endsWith("/"))return o;throw new Error("No entry found")}var Qa=async(e,_,n=ne,t,a,i)=>{if(!Number.isSafeInteger(n)||n<0)throw new Error("Runtime asset byte limit must be a non-negative safe integer");m_(t);let{provider:r,cache:s}=Ba(a),o=ja(e),l="bytes:"+o.href+"\0"+n,m=!!t,d,u=async(p,c)=>{let b={credentials:"omit",redirect:"error",referrerPolicy:"no-referrer"};p&&(b.signal=p);let v;try{let w=Promise.resolve(r(o,b));v=await wn(w,p,(g,x)=>{z_(g,x)})}catch(w){throw p?.aborted?i_(p):w}if(p?.aborted){let w=i_(p);throw z_(v,w),w}if(v.url){let w;try{w=new URL(v.url)}catch{throw z_(v),new Error("Runtime asset returned an invalid final URL")}if(w.href!==o.href)throw z_(v),new Error("Runtime asset returned an unexpected final URL")}if(!v.ok)throw z_(v),new Error(`Failed to load runtime asset ${o}: ${v.status}`);let y=p&&i?.bytes===n&&n<=Xs?n:0;if(o.pathname.endsWith(".gz")){let w=await js(v,o,n,c,p,y),{buffer:g}=w;return p&&g instanceof ArrayBuffer&&w.byteLength===g.byteLength&&(d=new Uint8Array(g)),w}let E=o.pathname.endsWith(".zip"),{bytes:h,ownsExactBuffer:T}=await Vs(v,o,n,c,p,E?0:y);return E?await Ys(h,o,n,p):(m&&T&&(d=h),h)},f=m?await u(t,_):s.get(l)??await s.share(l,t??Ha,async(p,c)=>{let b=await u(void 0,{set:v=>c(v)});return m_(p),s.set(l,b,b.byteLength),b},p=>_?.set?.(p));return m_(t),_?.set?.(1),{data:f,ownedBytes:m?d:void 0,cacheKey:l}},K_=async(e,_,n=ne,t,a,i)=>{let{data:r,ownedBytes:s}=await Qa(e,_,n,t,a,i);return m_(t),s??Uint8Array.from(r)};async function hn(e,_,n,t=ne,a){m_(n);let{provider:i,cache:r}=Ba(a),s=ja(e),o="module:"+s.href+"\0"+t,l=n?void 0:r.get(o);if(l)return _?.set?.(1),l;let m=async(d,u)=>{let{data:f,cacheKey:p}=await Qa(s.href,{set:y=>u(y)},t,d,i);m_(d);let c=f.buffer;if(!(c instanceof ArrayBuffer))throw new TypeError("Runtime asset compilation requires an ArrayBuffer");let b=new Uint8Array(c,f.byteOffset,f.byteLength),v;try{v=await wn(WebAssembly.compile(b),d)}catch(y){throw!d&&y?.name==="CompileError"&&r.deleteIfSame(p,f),y}return m_(d),Wa.set(v,Ws(b)),d||r.set(o,v,f.byteLength),v};return n?m(n,d=>_?.set?.(d)):r.share(o,Ha,(d,u)=>m(void 0,u),d=>_?.set?.(d))}function Ka(e,_){return WebAssembly.instantiate(e,_)}var ye=class extends Error{code;constructor(_){super(`process exited with code ${_}.`),this.code=_}},Ae=class extends Error{constructor(_,n){super(`${_}.${n} not implemented.`)}},Rn=class extends Error{constructor(_="abort"){super(_)}},ci=class extends Error{constructor(_){super(_)}};function ui(e){if(!e)throw new ci("assertion failed.")}var Qs=["&&","||","==","!=","<=",">=","+","-","*","/","%","<",">","!"],fi=e=>!!e&&typeof e=="object"&&!Array.isArray(e)&&e.__debugExpressionKind==="array",qa=e=>!!e&&typeof e=="object"&&!Array.isArray(e)&&e.__debugExpressionKind==="object",pi=(e,_)=>{let n=e[_];if(n!=="'"&&n!=='"')throw new Error("expected quoted string");let t=_+1,a="";for(;t<e.length;){let i=e[t];if(!i)break;if(i==="\\"){let r=e[t+1];if(!r)throw new Error("unterminated string literal");r==="n"?a+=`
`:r==="r"?a+="\r":r==="t"?a+="	":a+=r,t+=2;continue}if(i===n)return{value:a,next:t+1};a+=i,t+=1}throw new Error("unterminated string literal")},Ks=e=>{let _=[];for(let n=0;n<e.length;){let t=e[n];if(!t)break;if(/\s/.test(t)){n+=1;continue}if(t==="("||t===")"){_.push({type:"paren",value:t}),n+=1;continue}if(t==="["||t==="]"){_.push({type:"bracket",value:t}),n+=1;continue}if(t==="."){_.push({type:"dot"}),n+=1;continue}let a=Qs.find(s=>e.startsWith(s,n));if(a){_.push({type:"operator",value:a}),n+=a.length;continue}if(t==="'"||t==='"'){let s=pi(e,n);_.push({type:"string",value:s.value}),n=s.next;continue}let i=e.slice(n).match(/^\d+(?:\.\d+)?/);if(i?.[0]){_.push({type:"number",value:i[0]}),n+=i[0].length;continue}let r=e.slice(n).match(/^[A-Za-z_]\w*/);if(r?.[0]){r[0]==="true"||r[0]==="false"||r[0]==="True"||r[0]==="False"?_.push({type:"boolean",value:r[0]==="true"||r[0]==="True"}):r[0]==="null"||r[0]==="None"?_.push({type:"null"}):r[0]==="and"?_.push({type:"operator",value:"&&"}):r[0]==="or"?_.push({type:"operator",value:"||"}):r[0]==="not"?_.push({type:"operator",value:"!"}):_.push({type:"identifier",value:r[0]}),n+=r[0].length;continue}throw new Error(`unsupported token near "${e.slice(n)}"`)}return _},ot=(e,_=0)=>{let n=_;for(;/\s/.test(e[n]||"");)n+=1;let t=e[n];if(t==="["){n+=1;let i=[];for(;;){for(;/\s/.test(e[n]||"");)n+=1;if(e[n]==="]")return{value:i,next:n+1};if(e.startsWith("...",n)){for(i.truncated=!0,n+=3;/\s/.test(e[n]||"");)n+=1;if(e[n]==="]")return{value:i,next:n+1};throw new Error("unsupported array preview")}let r=ot(e,n);for(i.push(r.value),n=r.next;/\s/.test(e[n]||"");)n+=1;if(e[n]===","){n+=1;continue}if(e[n]==="]")return{value:i,next:n+1};throw new Error("unsupported array preview")}}if(t==="("){n+=1;let i=[];for(;;){for(;/\s/.test(e[n]||"");)n+=1;if(e[n]===")")return{value:i,next:n+1};if(e.startsWith("...",n)){for(i.truncated=!0,n+=3;/\s/.test(e[n]||"");)n+=1;if(e[n]===")")return{value:i,next:n+1};throw new Error("unsupported tuple preview")}let r=ot(e,n);for(i.push(r.value),n=r.next;/\s/.test(e[n]||"");)n+=1;if(e[n]===","){n+=1;continue}if(e[n]===")")return{value:i,next:n+1};throw new Error("unsupported tuple preview")}}if(t==="{"){n+=1;let i={};for(;;){for(;/\s/.test(e[n]||"");)n+=1;if(e[n]==="}")return{value:i,next:n+1};if(e.startsWith("...",n))throw new Error("unavailable");let r="";if(e[n]==="'"||e[n]==='"'){let o=pi(e,n);r=o.value,n=o.next}else{let o=e.slice(n).match(/^[A-Za-z_]\w*/)?.[0];if(!o)throw new Error("unsupported object preview");r=o,n+=o.length}for(;/\s/.test(e[n]||"");)n+=1;if(e[n]!==":")throw new Error("unsupported object preview");n+=1;let s=ot(e,n);for(i[r]=s.value,n=s.next;/\s/.test(e[n]||"");)n+=1;if(e[n]===","){n+=1;continue}if(e[n]==="}")return{value:i,next:n+1};throw new Error("unsupported object preview")}}if(t==="'"||t==='"')return pi(e,n);if(e.startsWith("true",n))return{value:!0,next:n+4};if(e.startsWith("false",n))return{value:!1,next:n+5};if(e.startsWith("True",n))return{value:!0,next:n+4};if(e.startsWith("False",n))return{value:!1,next:n+5};if(e.startsWith("null",n))return{value:null,next:n+4};if(e.startsWith("None",n))return{value:null,next:n+4};let a=e.slice(n).match(/^-?\d+(?:\.\d+)?/);if(a?.[0])return{value:Number(a[0]),next:n+a[0].length};throw new Error("unsupported preview")},Ja=e=>{let _=e.trim();if(!_||_==="?")throw new Error("unavailable");if(_==="true"||_==="false"||_==="True"||_==="False")return _==="true"||_==="True";if(_==="null"||_==="None")return null;let n=Number(_);if(!Number.isNaN(n))return n;if(_.startsWith("[")||_.startsWith("(")||_.startsWith("{")||_.startsWith("'")||_.startsWith('"')){let t=ot(_);if(_.slice(t.next).trim())throw new Error("unsupported preview");return t.value}throw new Error("unsupported preview")},qs=e=>`'${e.replaceAll("\\","\\\\").replaceAll("'","\\'").replaceAll(`
`,"\\n").replaceAll("\r","\\r").replaceAll("	","\\t")}'`,Ee=(e,_,n)=>{if(e===null)return"null";if(typeof e=="number"||typeof e=="boolean")return`${e}`;if(typeof e=="string")return _?qs(e):e;if(n>=4)return"...";if(Array.isArray(e)){let r=Math.min(e.length,8);return`[${e.slice(0,r).map(o=>Ee(o,!0,n+1)).join(", ")}${e.truncated||e.length>r?", ...":""}]`}if(fi(e)){let r=e.keys?.()||[],s=Math.min(r.length||e.length||0,8),o=[];for(let m=0;m<s;m+=1){let d=r[m]??m;o.push(Ee(e.get(d),!0,n+1))}let l=e.truncated||e.length!=null&&e.length>s;return`[${o.join(", ")}${l?", ...":""}]`}if(qa(e)){let r=e.keys?.()||[],s=Math.min(r.length,8);return`{${r.slice(0,s).map(l=>`${l}: ${Ee(e.get(l),!0,n+1)}`).join(", ")}${r.length>s?", ...":""}}`}let t=Object.keys(e),a=Math.min(t.length,8);return`{${t.slice(0,a).map(r=>`${r}: ${Ee(e[r],!0,n+1)}`).join(", ")}${t.length>a?", ...":""}}`},Js=e=>Ee(e,!1,0),Za=(e,_)=>{let n=e.trim();if(!n)throw new Error("empty expression");let t=Ks(n),a=new Map,i=h=>{if(a.has(h))return a.get(h);let T=_(h);return a.set(h,T),T},r=(h,T)=>{if(!Number.isInteger(T))throw new Error("unsupported index access");if(Array.isArray(h)){if(T<0||T>=h.length)throw new Error("unavailable");return h[T]}if(fi(h)){if(h.length!=null&&(T<0||T>=h.length))throw new Error("unavailable");return h.get(T)}throw new Error("unsupported index access")},s=(h,T)=>{if(Array.isArray(h)||fi(h)||!h)throw new Error("unsupported member access");if(qa(h)){if(!h.has(T))throw new Error("unavailable");return h.get(T)}if(typeof h!="object"||!Object.hasOwn(h,T))throw new Error("unavailable");return h[T]},o=0,l=!0,m=h=>{let T=l;l=!1;try{return h()}finally{l=T}},d=()=>{let h=t[o];if(!h)throw new Error("unexpected end of expression");if(h.type==="number")return o+=1,Number(h.value);if(h.type==="boolean")return o+=1,h.value;if(h.type==="null")return o+=1,null;if(h.type==="string")return o+=1,h.value;if(h.type==="identifier"){o+=1;let T=l?i(h.value):null;for(;;){let w=t[o];if(w?.type==="bracket"&&w.value==="["){o+=1;let g=Number(y()),x=t[o];if(!x||x.type!=="bracket"||x.value!=="]")throw new Error("missing closing bracket");o+=1,T=l?r(T,g):null;continue}if(w?.type==="dot"){o+=1;let g=t[o];if(!g||g.type!=="identifier")throw new Error("missing property name");o+=1,T=l?s(T,g.value):null;continue}break}return T}if(h.type==="paren"&&h.value==="("){o+=1;let T=y(),w=t[o];if(!w||w.type!=="paren"||w.value!==")")throw new Error("missing closing parenthesis");return o+=1,T}throw new Error("expected value")},u=()=>{let h=t[o];return h?.type==="operator"&&h.value==="!"?(o+=1,!u()):h?.type==="operator"&&h.value==="-"?(o+=1,-Number(u())):h?.type==="operator"&&h.value==="+"?(o+=1,Number(u())):d()},f=()=>{let h=u();for(;;){let T=t[o];if(T?.type!=="operator"||!["*","/","%"].includes(T.value))return h;o+=1;let w=u();T.value==="*"&&(h=Number(h)*Number(w)),T.value==="/"&&(h=Number(h)/Number(w)),T.value==="%"&&(h=Number(h)%Number(w))}},p=()=>{let h=f();for(;;){let T=t[o];if(T?.type!=="operator"||!["+","-"].includes(T.value))return h;o+=1;let w=f();T.value==="+"&&(typeof h=="string"||typeof w=="string"?h=`${h??"null"}${w??"null"}`:h=Number(h)+Number(w)),T.value==="-"&&(h=Number(h)-Number(w))}},c=()=>{let h=p();for(;;){let T=t[o];if(T?.type!=="operator"||!["<","<=",">",">="].includes(T.value))return h;o+=1;let w=p(),g=typeof h=="string"&&typeof w=="string"?h:Number(h),x=typeof h=="string"&&typeof w=="string"?w:Number(w);T.value==="<"&&(h=g<x),T.value==="<="&&(h=g<=x),T.value===">"&&(h=g>x),T.value===">="&&(h=g>=x)}},b=()=>{let h=c();for(;;){let T=t[o];if(T?.type!=="operator"||!["==","!="].includes(T.value))return h;o+=1;let w=c();T.value==="=="&&(h=h===w),T.value==="!="&&(h=h!==w)}},v=()=>{let h=b();for(;;){let T=t[o];if(!T||T.type!=="operator"||T.value!=="&&")break;o+=1;let w=l&&h?b():m(b);l&&(h=!!h&&!!w)}return h},y=()=>{let h=v();for(;;){let T=t[o];if(!T||T.type!=="operator"||T.value!=="||")break;o+=1;let w=l&&!h?v():m(v);l&&(h=!!h||!!w)}return h},E=y();if(o!==t.length)throw new Error("unexpected trailing tokens");return Js(E)};var _r=Int32Array.BYTES_PER_ELEMENT*2,Zs=-1,bi=new TextEncoder,_o=new TextDecoder,nr=e=>e instanceof Int32Array?e:new Int32Array(e),er=e=>new Uint8Array(e.buffer,e.byteOffset+_r,e.byteLength-_r),no=(e,_)=>{let n=bi.encode(e);if(n.length<=_)return{bytes:n,rest:""};let t=0,a=e.length;for(;t<a;){let r=Math.ceil((t+a)/2);bi.encode(e.slice(0,r)).length<=_?t=r:a=r-1}let i=e.slice(0,t);return{bytes:bi.encode(i),rest:e.slice(t)}},tr=(e,_)=>{if(!e.length)return!1;let n=nr(_),t=er(n),a=e[0]||"",{bytes:i,rest:r}=no(a,t.length);return t.fill(0),t.set(i),Atomics.store(n,1,i.length),Atomics.add(n,0,1),Atomics.notify(n,0),r?e[0]=r:e.shift(),!0},ir=e=>{let _=nr(e),n=Atomics.load(_,1);if(n===Zs)return null;let t=er(_);return _o.decode(t.slice(0,n))};var U=0,Ln=44,eo=20,lt=58,mt=2,ar=4,to=16,rr=32,sr=64,or=1<<21,io=1<<22,hi=1,ao=4,lr=8,mr=4,ro=0,so=1,oo=2,lo=789514,Se=class{ready;jspi;mem=null;memfs;instance=null;exports;trace=()=>{};isTraceEnabled;debugSession;useJsReadOverlay=!1;useJsSourceReadOverlay=!1;argv;environ;handles=new Map;nextHandle=1024;syntheticFileHandles=new Set;nextSyntheticInode=1;syntheticInodes=new Map;readFileHandles=new Map;writeFileHandles=new Map;temporaryOutputs=new Set;constructor(_,n,t,...a){let i=a.at(-1),r=i&&typeof i=="object"?a.pop():{},s=a;this.argv=[t,...s],this.environ={USER:"wasm-clang"},this.memfs=n,this.useJsReadOverlay=t==="wasm-ld"||t==="ld.lld"||t==="lld",this.useJsSourceReadOverlay=t==="clang"||t==="clang++"||t==="cobc";let o=Bn(this,"__wasm_idle_debug_enter","__wasm_idle_debug_leave","__wasm_idle_debug_line","__wasm_idle_debug_value_num","__wasm_idle_debug_value_bool","__wasm_idle_debug_value_addr","__wasm_idle_debug_value_text"),l={...Bn(this,"proc_exit","environ_sizes_get","environ_get","args_sizes_get","args_get","random_get","clock_time_get","poll_oneoff","fd_filestat_set_times","path_filestat_set_times","sock_accept","sock_recv","sock_send","sock_shutdown","path_link","path_rename"),...this.memfs.exports,...Bn(this,"path_open","path_filestat_get","path_readlink","path_unlink_file","fd_fdstat_get","fd_fdstat_set_flags","fd_filestat_get","fd_filestat_set_size","fd_datasync","fd_read","fd_pread","fd_seek","fd_tell","fd_write","fd_close")};typeof this.memfs.exports.fd_renumber=="function"&&(l.fd_renumber=(u,f)=>{let p=this.memfs.exports.fd_renumber(u,f);return p===U&&(this.memfs.stdinDescriptor===u?this.memfs.stdinDescriptor=f:this.memfs.stdinDescriptor===f&&(this.memfs.stdinDescriptor=null)),p});let m=me();if(m&&de(_)&&(this.jspi=m,l.poll_oneoff=new m.Suspending(pe(()=>this.exports.memory.buffer,void 0,r.signal))),r.stdinAsync||r.suspendDebug){if(this.jspi=m,!this.jspi)throw new Error("Asynchronous Clang execution requires WebAssembly JSPI.");if(r.stdinAsync){let u=new cn(r.stdinAsync);l.fd_read=new this.jspi.Suspending((f,p,c,b)=>f===this.memfs.stdinDescriptor?u.readIovecs(this.exports.memory,p,c,b):this.fd_read(f,p,c,b))}r.suspendDebug&&(o.__wasm_idle_debug_enter=new this.jspi.Suspending(o.__wasm_idle_debug_enter),o.__wasm_idle_debug_line=new this.jspi.Suspending(o.__wasm_idle_debug_line))}let d=r.extraImports?.env||{};this.ready=Ka(_,{...r.extraImports,wasi_unstable:l,wasi_snapshot_preview1:l,env:{...d,...o}}).then(u=>{this.instance=u,r.instanceRef&&(r.instanceRef.current=u),this.exports=this.instance.exports,this.mem=new Sn(this.exports.memory),this.memfs.hostMem=this.mem})}async run(){await this.ready,this.isTraceEnabled?.()!==!1&&this.trace(`start(argv=${JSON.stringify(this.argv)}, exports=${JSON.stringify(Object.keys(this.exports||{}))})`);try{this.jspi?await this.jspi.promising(this.exports._start)():this.exports._start()}catch(_){let n=!0;if(_ instanceof ye){if(this.isTraceEnabled?.()!==!1&&this.trace(`proc_exit(code=${_.code})`),_.code===lo)return this.isTraceEnabled?.()!==!1&&this.trace("allow_rAF_after_exit"),!0;if(this.memfs.flushOutput?.(),this.isTraceEnabled?.()!==!1&&this.trace(`disallow_rAF_after_exit(code=${_.code})`),_.code==0)return!1;n=!1}this.memfs.flushOutput?.(),_ instanceof Ae&&this.isTraceEnabled?.()!==!1&&this.trace(`not_implemented(${_.message})`);let t=`\x1B[91mError: ${_.message}`;throw n&&(t=t+`
${_.stack}`),t+=`\x1B[0m
`,this.memfs.stdout(t),_}finally{for(let _ of this.temporaryOutputs??[])this.memfs.removeFile(_);this.temporaryOutputs?.clear()}this.memfs.flushOutput?.(),this.isTraceEnabled?.()!==!1&&this.trace("start() returned without proc_exit")}proc_exit(_){throw this.isTraceEnabled?.()!==!1&&this.trace(`proc_exit_throw(code=${_})`),new ye(_)}toNumber(_){return typeof _=="bigint"?Number(_):_}writeU32(_,n){this.mem.view.setUint32(_,n>>>0,!0)}writeU64(_,n){let t=BigInt(n);this.mem.view.setUint32(_,Number(t&0xffffffffn),!0),this.mem.view.setUint32(_+4,Number(t>>32n&0xffffffffn),!0)}readMemfsFile(_){let n=[_,_.replace(/^\/+/,""),_.replace(/^\.\//,""),_.replace(/^\/+/,"").replace(/^\.\//,"")];for(let t of n)if(this.memfs.hasFile(t))try{return Uint8Array.from(this.memfs.getFileContents(t))}catch{}return null}shouldUseJsReadForPath(_){return this.useJsReadOverlay?!0:this.useJsSourceReadOverlay}syntheticInodeForPath(_){let t=_.replace(/^\/+/,"").replace(/^\.\//,"")||_,a=this.syntheticInodes.get(t);return a||(a=this.nextSyntheticInode++,this.syntheticInodes.set(t,a)),a}copyFileToIovs(_,n,t,a,i){this.mem.check();let r=0;for(let s=0;s<a;s+=1){let o=this.mem.read32(t);t+=4;let l=this.mem.read32(t);if(t+=4,l<=0)continue;let m=Math.max(0,_.length-n),d=Math.min(l,m);if(d>0&&(this.mem.write(o,_.subarray(n,n+d)),n+=d,r+=d),d<l)break}return this.writeU32(i,r),{copied:r,position:n}}writeRegularFileStat(_,n,t){this.mem.check(),this.writeU64(_,1),this.writeU64(_+8,this.syntheticInodeForPath(t)),this.mem.write8(_+16,mr),this.writeU64(_+24,1),this.writeU64(_+32,n),this.writeU64(_+40,0),this.writeU64(_+48,0),this.writeU64(_+56,0)}seekPosition(_,n,t,a){let i=this.toNumber(t);return a===ro?Math.max(0,i):a===so?Math.max(0,_+i):a===oo?Math.max(0,n+i):null}ensureWriteCapacity(_,n){if(_.contents.length>=n)return;let t=Math.max(1024,_.contents.length);for(;t<n;)t*=2;let a=new Uint8Array(t);a.set(_.contents.subarray(0,_.size)),_.contents=a}atomicOutputTarget(_){let n=_.match(/^(.+)-[0-9a-f]+(\.[^.]+)\.tmp$/);return n?`${n[1]}${n[2]}`:null}storeFileContents(_,n){if(this.useJsReadOverlay||this.useJsSourceReadOverlay){this.memfs.setFile(_,n);return}this.memfs.addFile(_,n)}path_open(_,n,t,a,i,r,s,o,l){this.mem.check();let m=this.mem.readStrR(t,a),d=this.toNumber(r),u=(d&sr)!==0||(i&(hi|lr))!==0;this.isTraceEnabled?.()!==!1&&this.trace(`path_open_request(path=${JSON.stringify(m)}, rights=${d}, oflags=${i}, write=${u})`);let f=!u&&this.shouldUseJsReadForPath(m)&&(d&mt)!==0?this.readMemfsFile(m):null;if(!u&&this.shouldUseJsReadForPath(m)&&(d&mt)!==0&&!f)return this.isTraceEnabled?.()!==!1&&this.trace(`path_open_read_missing(path=${JSON.stringify(m)})`),Ln;let p=U,c;if((this.useJsReadOverlay||this.useJsSourceReadOverlay)&&(u||f)){if(u){let v=this.memfs.hasFile(m);if(!v&&(i&hi)===0)return Ln;if(v&&(i&hi)!==0&&(i&ao)!==0)return eo}c=this.nextHandle++,this.syntheticFileHandles.add(c),this.writeU32(l,c),this.isTraceEnabled?.()!==!1&&this.trace(`path_open_overlay(fd=${c}, path=${JSON.stringify(m)})`)}else{if(p=this.memfs.exports.path_open(_,n,t,a,i,r,s,o,l),p!==U)return p;c=this.mem.read32(l)}if(u){let y=((i&lr)===0?this.readMemfsFile(m):null)||new Uint8Array(0);return this.writeFileHandles.set(c,{path:m,contents:y,position:0,size:y.length}),this.readFileHandles.delete(c),this.isTraceEnabled?.()!==!1&&this.trace(`path_open_write(fd=${c}, path=${JSON.stringify(m)}, size=${y.length})`),p}if(!this.shouldUseJsReadForPath(m)||(d&mt)===0)return p;let b=f||this.readMemfsFile(m);return b&&(this.readFileHandles.set(c,{path:m,contents:b,position:0}),this.isTraceEnabled?.()!==!1&&this.trace(`path_open_read(fd=${c}, path=${JSON.stringify(m)}, size=${b.length})`)),p}path_filestat_get(_,n,t,a,i){this.mem.check();let r=this.mem.readStrR(t,a);if(!this.shouldUseJsReadForPath(r))return this.memfs.exports.path_filestat_get(_,n,t,a,i);let s=this.memfs.getFileSize(r);return s===void 0?this.memfs.isFileDeleted(r)?Ln:this.memfs.exports.path_filestat_get(_,n,t,a,i):(this.writeRegularFileStat(i,s,r),this.isTraceEnabled?.()!==!1&&this.trace(`path_filestat_get(path=${JSON.stringify(r)}, size=${s})`),U)}fd_fdstat_get(_,n){let t=this.readFileHandles.get(_)||this.writeFileHandles.get(_);if(!t)return this.memfs.exports.fd_fdstat_get(_,n);let a=this.writeFileHandles.has(_)?sr|ar|rr|to|or|io:mt|ar|rr|or;return this.mem.check(),this.mem.write8(n,mr),this.mem.write8(n+1,0),this.mem.write8(n+2,0),this.mem.write8(n+3,0),this.writeU64(n+8,a),this.writeU64(n+16,0),this.isTraceEnabled?.()!==!1&&this.trace(`fd_fdstat_get(fd=${_}, path=${JSON.stringify(t.path)})`),U}fd_filestat_get(_,n){let t=this.writeFileHandles.get(_),a=this.readFileHandles.get(_),i=t||a;if(!i)return this.memfs.exports.fd_filestat_get(_,n);let r=t?t.size:a?.contents.length||0;return this.writeRegularFileStat(n,r,i.path),this.isTraceEnabled?.()!==!1&&this.trace(`fd_filestat_get(fd=${_}, path=${JSON.stringify(i.path)}, size=${r})`),U}fd_filestat_set_size(_,n){let t=this.writeFileHandles.get(_);if(!t)return this.memfs.exports.fd_filestat_set_size(_,n);let a=this.toNumber(n);return this.ensureWriteCapacity(t,a),a>t.size&&t.contents.fill(0,t.size,a),t.size=a,t.position>a&&(t.position=a),this.isTraceEnabled?.()!==!1&&this.trace(`fd_filestat_set_size(fd=${_}, size=${a})`),U}fd_read(_,n,t,a){let i=this.readFileHandles.get(_);if(!i)return this.memfs.exports.fd_read(_,n,t,a);let r=this.copyFileToIovs(i.contents,i.position,n,t,a);return i.position=r.position,this.isTraceEnabled?.()!==!1&&this.trace(`fd_read(fd=${_}, bytes=${r.copied})`),U}fd_pread(_,n,t,a,i){let r=this.readFileHandles.get(_);if(!r)return this.memfs.exports.fd_pread(_,n,t,a,i);let s=this.copyFileToIovs(r.contents,this.toNumber(a),n,t,i);return this.isTraceEnabled?.()!==!1&&this.trace(`fd_pread(fd=${_}, offset=${this.toNumber(a)}, bytes=${s.copied})`),U}fd_seek(_,n,t,a){let i=this.writeFileHandles.get(_);if(i){let o=this.seekPosition(i.position,i.size,n,t);return o==null?this.memfs.exports.fd_seek(_,n,t,a):(i.position=o,this.mem.check(),this.writeU64(a,i.position),this.isTraceEnabled?.()!==!1&&this.trace(`fd_seek_write(fd=${_}, offset=${this.toNumber(n)}, whence=${t})`),U)}let r=this.readFileHandles.get(_);if(!r)return this.memfs.exports.fd_seek(_,n,t,a);let s=this.seekPosition(r.position,r.contents.length,n,t);return s==null?this.memfs.exports.fd_seek(_,n,t,a):(r.position=s,this.mem.check(),this.writeU64(a,r.position),this.isTraceEnabled?.()!==!1&&this.trace(`fd_seek(fd=${_}, offset=${this.toNumber(n)}, whence=${t})`),U)}fd_tell(_,n){let t=this.writeFileHandles.get(_)?.position??this.readFileHandles.get(_)?.position;if(t==null){let a=this.memfs.exports.fd_tell;return typeof a=="function"?a(_,n):Ln}return this.mem.check(),this.writeU64(n,t),this.isTraceEnabled?.()!==!1&&this.trace(`fd_tell(fd=${_}, offset=${t})`),U}fd_datasync(_){if(this.writeFileHandles.has(_)||this.readFileHandles.has(_))return U;let n=this.memfs.exports.fd_datasync;return typeof n=="function"?n(_):U}fd_fdstat_set_flags(_,n){if(this.writeFileHandles.has(_)||this.readFileHandles.has(_))return U;let t=this.memfs.exports.fd_fdstat_set_flags;return typeof t=="function"?t(_,n):U}path_readlink(_,n,t,a,i,r){return this.mem.check(),this.writeU32(r,0),this.isTraceEnabled?.()!==!1&&this.trace(`path_readlink(path=${JSON.stringify(this.mem.readStrR(n,t))})`),Ln}path_unlink_file(_,n,t){this.mem.check();let a=this.mem.readStrR(n,t);return this.isTraceEnabled?.()!==!1&&this.trace(`path_unlink_file(path=${JSON.stringify(a)})`),this.memfs.removeFile(a)?U:Ln}fd_write(_,n,t,a){let i=this.writeFileHandles.get(_);if(!i)return this.memfs.exports.fd_write(_,n,t,a);this.mem.check();let r=0;for(let s=0;s<t;s+=1){let o=this.mem.read32(n);n+=4;let l=this.mem.read32(n);n+=4,!(l<=0)&&(this.ensureWriteCapacity(i,i.position+l),i.contents.set(new Uint8Array(this.mem.buffer,o,l),i.position),i.position+=l,i.size=Math.max(i.size,i.position),r+=l)}return this.writeU32(a,r),this.isTraceEnabled?.()!==!1&&this.trace(`fd_write(fd=${_}, bytes=${r})`),U}fd_close(_){let n=this.syntheticFileHandles.delete(_),t=n?U:this.memfs.exports.fd_close(_);if(!n&&t===U&&_===this.memfs.stdinDescriptor&&(this.memfs.stdinDescriptor=null),this.readFileHandles.has(_))return this.readFileHandles.delete(_),this.isTraceEnabled?.()!==!1&&this.trace(`fd_close_read(fd=${_}, close=${t})`),t;let a=this.writeFileHandles.get(_);if(a){this.writeFileHandles.delete(_);let i=a.contents.subarray(0,a.size);this.storeFileContents(a.path,i);let r=this.atomicOutputTarget(a.path);return r&&(this.storeFileContents(r,i),(this.useJsReadOverlay||this.useJsSourceReadOverlay)&&this.temporaryOutputs.add(a.path)),this.isTraceEnabled?.()!==!1&&this.trace(`fd_close_write(fd=${_}, path=${JSON.stringify(a.path)}, size=${a.size}, close=${t}, target=${JSON.stringify(r)})`),U}return!n&&t===U&&(_===1||_===2)&&this.memfs.flushOutput?.(_),t}debugEvaluate(_){let n=this.debugSession;if(!n)throw new Error("unavailable");let t=[...n.frames].reverse().find(s=>s.functionId===n.currentFunctionId),a=n.currentLine,i=[...n.variableMetadata[n.currentFunctionId]||[]].reverse().filter(s=>a>=s.fromLine&&a<=s.toLine),r=[...n.globalVariableMetadata||[]].reverse().filter(s=>a>=s.fromLine&&a<=s.toLine);return Za(_,s=>{let o=(u,f)=>{let p=u.dimensions?.length?u.dimensions:u.length?[u.length]:[],c=Number(f);if(!Number.isFinite(c)||c<=0||!p.length||!u.elementKind&&!u.structFields?.length)throw new Error("unavailable");this.mem?.check?.();let b=u.structFields?.length&&u.structSize?u.structSize:u.elementKind==="double"?8:u.elementKind==="bool"||u.elementKind==="char"?1:4,v=(h,T)=>{if(h==="bool")return!!this.mem.read8(T);if(h==="char"){let w=this.mem.read8(T);return w>=32&&w<=126?String.fromCharCode(w):w}return h==="float"?this.mem.readFloat32(T):h==="double"?this.mem.readFloat64(T):this.mem.readInt32(T)},y=h=>({__debugExpressionKind:"object",has:T=>!!u.structFields?.some(w=>w.name===T),get:T=>{let w=u.structFields?.find(g=>g.name===T);if(!w)throw new Error("unavailable");return v(w.kind,h+w.offset)},keys:()=>u.structFields?.map(T=>T.name)||[]}),E=(h,T)=>({__debugExpressionKind:"array",length:T[0],truncated:T[0]>8,get:w=>{if(!Number.isInteger(w)||w<0||w>=T[0])throw new Error("unavailable");if(T.length>1){let g=T.slice(1).reduce((x,A)=>x*A,1)*b;return E(h+w*g,T.slice(1))}if(u.structFields?.length&&u.structSize)return y(h+w*u.structSize);if(!u.elementKind)throw new Error("unavailable");return v(u.elementKind,h+w*b)},keys:()=>Array.from({length:Math.min(T[0],8)},(w,g)=>g)});return E(c,p)},l=(u,f)=>{if(f==null||f==="?")throw new Error("unavailable");return u.kind==="array"?o(u,f):Ja(f)},m=i.find(u=>u.name===s);if(m)return l(m,t?.values.get(m.slot));let d=r.find(u=>u.name===s);if(d)return l(d,n.globalValues.get(d.slot));throw new Error("unavailable")})}pauseDebugSession(_,n,t,a){let i=_.buffer;if(!i&&!_.commands)return U;_.currentFunctionId=n,_.currentLine=t;let r=[..._.frames].reverse().find(c=>c.functionId===n);r&&(r.line=t),_.pauseOnEntry=!1,_.stepArmed=!1,_.nextLineArmed=!1,_.nextLineDepth=0,_.stepOutArmed=!1,this.isTraceEnabled?.()!==!1&&this.trace(`pause(function=${n}, line=${t}, reason=${a})`);let s=_.variableMetadata[n]?.flatMap(c=>{if(t<c.fromLine||t>c.toLine)return[];if(c.kind==="array"){this.mem?.check?.();let v=Number(r?.values.get(c.slot)??Number.NaN),y=c.dimensions?.length?c.dimensions:c.length?[c.length]:[];if(!Number.isFinite(v)||v<=0||!y.length||!c.elementKind&&!c.structFields?.length)return[{name:c.name,value:"?"}];if(c.structFields?.length&&c.structSize){let w=Math.min(y[0],8),g=[];for(let x=0;x<w;x+=1){let A=[];for(let S of c.structFields){let N=v+x*c.structSize+S.offset;if(S.kind==="bool"){A.push(`${S.name}: ${this.mem.read8(N)?"true":"false"}`);continue}if(S.kind==="char"){let L=this.mem.read8(N);A.push(`${S.name}: ${L>=32&&L<=126?`'${String.fromCharCode(L)}'`:`${L}`}`);continue}if(S.kind==="float"){A.push(`${S.name}: ${this.mem.readFloat32(N)}`);continue}if(S.kind==="double"){A.push(`${S.name}: ${this.mem.readFloat64(N)}`);continue}A.push(`${S.name}: ${this.mem.readInt32(N)}`)}g.push(`{${A.join(", ")}}`)}return[{name:c.name,value:`[${g.join(", ")}${y[0]>w?", ...":""}]`}]}if(!c.elementKind)return[{name:c.name,value:"?"}];let E=c.elementKind==="double"?8:c.elementKind==="bool"||c.elementKind==="char"?1:4;if(y.length===2){let w=Math.min(y[0],4),g=Math.min(y[1],8),x=[];for(let A=0;A<w;A+=1){let S=[];for(let N=0;N<g;N+=1){let L=v+(A*y[1]+N)*E;if(c.elementKind==="bool"){S.push(this.mem.read8(L)?"true":"false");continue}if(c.elementKind==="char"){let D=this.mem.read8(L);S.push(D>=32&&D<=126?`'${String.fromCharCode(D)}'`:`${D}`);continue}if(c.elementKind==="float"){S.push(`${this.mem.readFloat32(L)}`);continue}if(c.elementKind==="double"){S.push(`${this.mem.readFloat64(L)}`);continue}S.push(`${this.mem.readInt32(L)}`)}x.push(`[${S.join(", ")}${y[1]>g?", ...":""}]`)}return[{name:c.name,value:`[${x.join(", ")}${y[0]>w?", ...":""}]`}]}let h=Math.min(y[0],8),T=[];for(let w=0;w<h;w+=1){let g=v+w*E;if(c.elementKind==="bool"){T.push(this.mem.read8(g)?"true":"false");continue}if(c.elementKind==="char"){let x=this.mem.read8(g);T.push(x>=32&&x<=126?`'${String.fromCharCode(x)}'`:`${x}`);continue}if(c.elementKind==="float"){T.push(`${this.mem.readFloat32(g)}`);continue}if(c.elementKind==="double"){T.push(`${this.mem.readFloat64(g)}`);continue}T.push(`${this.mem.readInt32(g)}`)}return[{name:c.name,value:`[${T.join(", ")}${y[0]>h?", ...":""}]`}]}let b=r?.values.get(c.slot)??"?";return[{name:c.name,value:b}]})||[],o=new Set(s.map(c=>c.name)),l=(_.globalVariableMetadata||[]).flatMap(c=>{if(o.has(c.name))return[];if(t<c.fromLine||t>c.toLine)return[];if(c.kind==="array"){this.mem?.check?.();let v=Number(_.globalValues?.get(c.slot)??Number.NaN),y=c.dimensions?.length?c.dimensions:c.length?[c.length]:[];if(!Number.isFinite(v)||v<=0||!y.length||!c.elementKind&&!c.structFields?.length)return[{name:c.name,value:"?"}];if(c.structFields?.length&&c.structSize){let w=Math.min(y[0],8),g=[];for(let x=0;x<w;x+=1){let A=[];for(let S of c.structFields){let N=v+x*c.structSize+S.offset;if(S.kind==="bool"){A.push(`${S.name}: ${this.mem.read8(N)?"true":"false"}`);continue}if(S.kind==="char"){let L=this.mem.read8(N);A.push(`${S.name}: ${L>=32&&L<=126?`'${String.fromCharCode(L)}'`:`${L}`}`);continue}if(S.kind==="float"){A.push(`${S.name}: ${this.mem.readFloat32(N)}`);continue}if(S.kind==="double"){A.push(`${S.name}: ${this.mem.readFloat64(N)}`);continue}A.push(`${S.name}: ${this.mem.readInt32(N)}`)}g.push(`{${A.join(", ")}}`)}return[{name:c.name,value:`[${g.join(", ")}${y[0]>w?", ...":""}]`}]}if(!c.elementKind)return[{name:c.name,value:"?"}];let E=c.elementKind==="double"?8:c.elementKind==="bool"||c.elementKind==="char"?1:4;if(y.length===2){let w=Math.min(y[0],4),g=Math.min(y[1],8),x=[];for(let A=0;A<w;A+=1){let S=[];for(let N=0;N<g;N+=1){let L=v+(A*y[1]+N)*E;if(c.elementKind==="bool"){S.push(this.mem.read8(L)?"true":"false");continue}if(c.elementKind==="char"){let D=this.mem.read8(L);S.push(D>=32&&D<=126?`'${String.fromCharCode(D)}'`:`${D}`);continue}if(c.elementKind==="float"){S.push(`${this.mem.readFloat32(L)}`);continue}if(c.elementKind==="double"){S.push(`${this.mem.readFloat64(L)}`);continue}S.push(`${this.mem.readInt32(L)}`)}x.push(`[${S.join(", ")}${y[1]>g?", ...":""}]`)}return[{name:c.name,value:`[${x.join(", ")}${y[0]>w?", ...":""}]`}]}let h=Math.min(y[0],8),T=[];for(let w=0;w<h;w+=1){let g=v+w*E;if(c.elementKind==="bool"){T.push(this.mem.read8(g)?"true":"false");continue}if(c.elementKind==="char"){let x=this.mem.read8(g);T.push(x>=32&&x<=126?`'${String.fromCharCode(x)}'`:`${x}`);continue}if(c.elementKind==="float"){T.push(`${this.mem.readFloat32(g)}`);continue}if(c.elementKind==="double"){T.push(`${this.mem.readFloat64(g)}`);continue}T.push(`${this.mem.readInt32(g)}`)}return[{name:c.name,value:`[${T.join(", ")}${y[0]>h?", ...":""}]`}]}let b=_.globalValues?.get(c.slot)??"?";return[{name:c.name,value:b}]})||[],m=new Map(s.map(c=>[c.name,c])),d=new Map(l.map(c=>[c.name,c]));for(let c of m.keys())d.delete(c);let u=c=>{try{return c?this.debugEvaluate(c):"?"}catch(b){return b instanceof Error&&b.message==="unavailable"?"?":"error"}},f=c=>(_.resumeSkipActive=!0,_.resumeSkipFunctionId=_.currentFunctionId,_.resumeSkipLine=_.currentLine,c==="stepInto"&&(_.stepArmed=!0),c==="nextLine"&&(_.nextLineArmed=!0,_.nextLineFunctionId=_.currentFunctionId,_.nextLineLine=_.currentLine,_.nextLineDepth=_.callDepth),c==="stepOut"&&(_.stepOutArmed=!0,_.stepOutDepth=Math.max(0,_.callDepth-1)),U),p=_.commands?.waitForResume(u);if(_.onPause?.({type:"pause",line:t,reason:a,locals:[...m.values(),...d.values()],callStack:[..._.frames].reverse().map(c=>({functionName:c.functionName,line:c.line}))}),p)return p.then(f);if(!i)return U;for(;;){if(_.interruptBuffer?.[0]===2)throw new Rn;let c=Atomics.load(i,0);if(Atomics.load(i,1)||Atomics.wait(i,0,c,100),_.interruptBuffer?.[0]===2)throw new Rn;let b=Atomics.exchange(i,1,0);if(b===1)return f("continue");if(b===2)return f("stepInto");if(b===3)return f("nextLine");if(b===4)return f("stepOut");if(b===5){let v=_.watchBuffer?ir(_.watchBuffer):"";_.watchResultBuffer&&tr([u(v??"")],_.watchResultBuffer)}}}__wasm_idle_debug_enter(_,n){let t=this.debugSession;return!t||!t.buffer&&!t.commands?U:(t.callDepth+=1,t.currentFunctionId=_,t.currentLine=n,t.frames.push({functionId:_,functionName:t.functionMetadata[_]||`fn_${_}`,line:n,values:new Map}),this.isTraceEnabled?.()!==!1&&this.trace(`enter(function=${_}, line=${n}, depth=${t.callDepth})`),t.pauseOnEntry?this.pauseDebugSession(t,_,n,"entry"):t.stepArmed?this.pauseDebugSession(t,_,n,"step"):U)}__wasm_idle_debug_leave(_){let n=this.debugSession;if(!n||!n.buffer&&!n.commands)return U;this.isTraceEnabled?.()!==!1&&this.trace(`leave(function=${_}, depth=${n.callDepth})`),n.nextLineArmed&&_===n.nextLineFunctionId&&n.callDepth<=(n.nextLineDepth??n.callDepth)&&(n.nextLineArmed=!1,n.nextLineDepth=0,n.stepArmed=!0),n.callDepth=Math.max(0,n.callDepth-1),n.currentFunctionId===_&&(n.currentFunctionId=0);for(let t=n.frames.length-1;t>=0;t-=1)if(n.frames[t]?.functionId===_){n.frames.splice(t,1);break}return U}__wasm_idle_debug_value_num(_,n,t){let a=this.debugSession;if(!a||!a.buffer&&!a.commands)return U;if(_===0)return a.globalValues.set(n,Number.isInteger(t)?String(t):`${t}`),U;for(let i=a.frames.length-1;i>=0;i-=1){let r=a.frames[i];if(r?.functionId===_){r.values.set(n,Number.isInteger(t)?String(t):`${t}`);break}}return U}__wasm_idle_debug_value_bool(_,n,t){let a=this.debugSession;if(!a||!a.buffer&&!a.commands)return U;if(_===0)return a.globalValues.set(n,t?"true":"false"),U;for(let i=a.frames.length-1;i>=0;i-=1){let r=a.frames[i];if(r?.functionId===_){r.values.set(n,t?"true":"false");break}}return U}__wasm_idle_debug_value_addr(_,n,t){let a=this.debugSession;if(!a||!a.buffer&&!a.commands)return U;if(_===0)return a.globalValues.set(n,String(t>>>0)),U;for(let i=a.frames.length-1;i>=0;i-=1){let r=a.frames[i];if(r?.functionId===_){r.values.set(n,String(t>>>0));break}}return U}__wasm_idle_debug_value_text(_,n,t,a){let i=this.debugSession;if(!i||!i.buffer&&!i.commands)return U;this.mem?.check?.();let r=this.mem?.readStrR?this.mem.readStrR(t,a):"?";if(_===0)return i.globalValues.set(n,r),U;for(let s=i.frames.length-1;s>=0;s-=1){let o=i.frames[s];if(o?.functionId===_){o.values.set(n,r);break}}return U}__wasm_idle_debug_line(_,n){let t=this.debugSession;if(!t||!t.buffer&&!t.commands)return U;let a=t.commands?.checkpoint();return a?a.then(()=>this.checkDebugLine(t,_,n)):this.checkDebugLine(t,_,n)}checkDebugLine(_,n,t){let a=_.buffer?Atomics.load(_.buffer,2):0;if(_.buffer&&a!==_.breakpointVersion){let r=Math.max(0,Atomics.load(_.buffer,3)),s=new Set;for(let o=0;o<r&&o+4<_.buffer.length;o+=1){let l=Atomics.load(_.buffer,o+4);l>0&&s.add(l)}_.breakpoints=s,_.breakpointVersion=a}if(_.resumeSkipActive){if(n===_.resumeSkipFunctionId&&t===_.resumeSkipLine)return U;_.resumeSkipActive=!1,_.resumeSkipFunctionId=0,_.resumeSkipLine=0}let i="";return _.pauseOnEntry?i="entry":_.commands?.pauseRequested?i="pause":(_.commands?.breakpoints??_.breakpoints).has(t)?i="breakpoint":_.stepArmed?i="step":_.nextLineArmed&&_.callDepth<=(_.nextLineDepth??_.callDepth)&&n===_.nextLineFunctionId&&t!==_.nextLineLine?i="nextLine":_.stepOutArmed&&_.callDepth<=_.stepOutDepth&&(i="stepOut"),i?this.pauseDebugSession(_,n,t,i):U}strings;processStrings(){return this.strings??=fe(()=>(this.mem.check(),this.mem.buffer),this.argv||[],Object.entries(this.environ||{}).map(([_,n])=>_+"="+n))}environ_sizes_get(_,n){return this.processStrings().environ_sizes_get(_,n)}environ_get(_,n){return this.processStrings().environ_get(_,n)}args_sizes_get(_,n){return this.processStrings().args_sizes_get(_,n)}args_get(_,n){return this.processStrings().args_get(_,n)}random_get(_,n){let t=new Uint8Array(this.mem.buffer,_,n);for(let a=0;a<n;++a)t[a]=Math.random()*256|0}clock_time_get(_,n,t){this.mem.check();let a=_===1&&typeof performance<"u"?performance.now():Date.now(),i=BigInt(Math.floor(a*1e6));return this.mem.view.setBigUint64(t,i,!0),this.isTraceEnabled?.()!==!1&&this.trace(`clock_time_get(clock=${_}, ns=${i})`),U}poll_oneoff(){throw new Ae("wasi_unstable","poll_oneoff")}fd_filestat_set_times(){return this.isTraceEnabled?.()!==!1&&this.trace("fd_filestat_set_times()"),U}path_filestat_set_times(){return this.isTraceEnabled?.()!==!1&&this.trace("path_filestat_set_times()"),U}sock_accept(){return this.isTraceEnabled?.()!==!1&&this.trace("sock_accept() unsupported"),lt}sock_recv(){return this.isTraceEnabled?.()!==!1&&this.trace("sock_recv() unsupported"),lt}sock_send(){return this.isTraceEnabled?.()!==!1&&this.trace("sock_send() unsupported"),lt}sock_shutdown(){return this.isTraceEnabled?.()!==!1&&this.trace("sock_shutdown() unsupported"),lt}path_link(_,n,t,a,i,r,s){this.mem.check();let o=this.mem.readStrR(t,a).replace(/^\/+/,"").replace(/^\.\//,""),l=this.mem.readStrR(r,s).replace(/^\/+/,"").replace(/^\.\//,"");return this.isTraceEnabled?.()!==!1&&this.trace(`path_link(source=${JSON.stringify(o)}, target=${JSON.stringify(l)})`),this.storeFileContents(l,new Uint8Array(this.memfs.getFileContents(o))),U}path_rename(_,n,t,a,i,r){this.mem.check();let s=this.mem.readStrR(n,t).replace(/^\/+/,"").replace(/^\.\//,""),o=this.mem.readStrR(i,r).replace(/^\/+/,"").replace(/^\.\//,"");return this.isTraceEnabled?.()!==!1&&this.trace(`path_rename(source=${JSON.stringify(s)}, target=${JSON.stringify(o)})`),this.memfs.renameFile(s,o)?U:Ln}};var cr="wasm32-wasi";var ur=["-fobjc-runtime=gnustep-2.0","-fblocks"];var mo="-std=gnu++20",co="-std=gnu11";function fr(e){return/\.(?:c|C|cc|cpp|cxx)$/.test(e)}function uo(e,_,n){return e===_&&(n==="OBJC"||!fr(e))?n:e.endsWith(".c")?"C":"CPP"}var fo=new Set(["-I","-isystem","-iquote","-idirafter","-include","-include-pch","-imacros","-isysroot","--sysroot","-resource-dir","-D","-U","-o","-L","-l","-B","-target","--target","-Xclang","-Xpreprocessor","-Xassembler","-Xlinker","-mllvm","-MF","-MT","-MQ","-u","-T","-z","-framework","-F","-iframework","-isystem-after","-include-pth","-gcc-toolchain","--gcc-toolchain","-arch"]);function po(e){return fo.has(e)}function bo(e){if(e==="c"||e==="c-header"||e==="cpp-output")return"C";if(e==="c++"||e==="c++-header"||e==="c++-cpp-output")return"CPP"}function dt(e,_,n,t){let a=e.filter(l=>l.path===_||fr(l.path)),i,r=!1,s;for(let l=0;l<t.length;l++){let m=t[l];if(typeof m!="string"||m.startsWith("@"))r=!0,i=void 0;else if(po(m))l++;else if(/^--?std=/.test(m))s=m.includes("++")?"CPP":"C";else if(m.startsWith("-x")){let d=m.slice(2)||t[++l];r=!0,i=d==="objective-c"?"OBJC":bo(d)}}!r&&s===n&&(i=n);let o=a.map(l=>({...l,language:i??(a.length===1||r&&l.path===_?n:uo(l.path,_,n))}));return{units:o,cOnly:!r&&n==="C"&&o.every(l=>l.language==="C")}}function pr(e){return(e||"").trim().toUpperCase().replaceAll(/\s+/g,"")}function ho(e){let _=/^(?:CPP|C\+\+|GNU\+\+|GNUC\+\+)?(98|03|11|14|17|20|23|26)$/.exec(pr(e));return _?`-std=gnu++${_[1]}`:mo}function dr(e){switch(pr(e)){case"89":case"90":case"C89":case"C90":case"GNU89":case"GNU90":case"GNUC89":case"GNUC90":return"-std=gnu89";case"99":case"C99":case"GNU99":case"GNUC99":return"-std=gnu99";case"11":case"C11":case"GNU11":case"GNUC11":return"-std=gnu11";case"17":case"18":case"C17":case"C18":case"GNU17":case"GNU18":case"GNUC17":case"GNUC18":return"-std=gnu17";case"23":case"2X":case"C23":case"C2X":case"GNU23":case"GNU2X":case"GNUC23":case"GNUC2X":return"-std=gnu23";case"2Y":case"C2Y":case"GNU2Y":case"GNUC2Y":return"-std=gnu2y";default:return co}}function br(e,_){return e==="C"?{languageArg:"c",standardArg:dr(_.cVersion)}:e==="OBJC"?{languageArg:"objective-c",standardArg:dr(_.cVersion)}:{languageArg:e==="OBJCXX"?"objective-c++":"c++",standardArg:ho(_.cppVersion)}}function hr(e){return e==="CPP"?["-D_LIBCPP_REMOVE_TRANSITIVE_INCLUDES"]:[]}function vr(e,_="",n){return[...["CPP","OBJCXX"].includes(e)?[`${_}/include/c++/v1`,`${_}/include/wasm32-wasi/c++/v1`]:[],...n?[`${n.replace(/\/+$/,"")}/include`]:[],`${_}/include/wasm32-wasi`,`${_}/include`]}var vo=String.raw`#ifndef WASM_CLANG_EXT_PB_DS_TREE_POLICY_HPP
#define WASM_CLANG_EXT_PB_DS_TREE_POLICY_HPP

#include <cstddef>

namespace __gnu_pbds {

struct null_type {};
struct rb_tree_tag {};
struct splay_tree_tag {};
struct ov_tree_tag {};

template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn, typename Allocator>
class null_node_update {
public:
	typedef Node_CItr node_const_iterator;
	typedef Node_Itr node_iterator;
	typedef Cmp_Fn cmp_fn;
	typedef Allocator allocator_type;
};

template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn, typename Allocator>
class tree_order_statistics_node_update {
public:
	typedef Node_CItr node_const_iterator;
	typedef Node_Itr node_iterator;
	typedef Cmp_Fn cmp_fn;
	typedef Allocator allocator_type;
};

} // namespace __gnu_pbds

#endif
`,To=String.raw`#ifndef WASM_CLANG_EXT_PB_DS_ASSOC_CONTAINER_HPP
#define WASM_CLANG_EXT_PB_DS_ASSOC_CONTAINER_HPP

#include <algorithm>
#include <cstddef>
#include <functional>
#include <iterator>
#include <map>
#include <memory>
#include <set>
#include <type_traits>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <ext/pb_ds/tree_policy.hpp>

namespace __gnu_pbds {

namespace detail {

template <typename Allocator, typename Value>
struct rebind_allocator {
	typedef typename std::allocator_traits<Allocator>::template rebind_alloc<Value> type;
};

template <typename Iterator>
Iterator advance_to_order(Iterator first, Iterator last, std::size_t order) {
	if (order >= static_cast<std::size_t>(std::distance(first, last))) return last;
	std::advance(
		first,
		static_cast<typename std::iterator_traits<Iterator>::difference_type>(order)
	);
	return first;
}

template <
	typename Key,
	typename Mapped,
	typename Hash_Fn,
	typename Eq_Fn,
	typename Allocator
>
struct hash_table_selector {
	typedef std::pair<const Key, Mapped> value_type;
	typedef typename rebind_allocator<Allocator, value_type>::type allocator_type;
	typedef std::unordered_map<Key, Mapped, Hash_Fn, Eq_Fn, allocator_type> type;
};

template <typename Key, typename Hash_Fn, typename Eq_Fn, typename Allocator>
struct hash_table_selector<Key, null_type, Hash_Fn, Eq_Fn, Allocator> {
	typedef typename rebind_allocator<Allocator, Key>::type allocator_type;
	typedef std::unordered_set<Key, Hash_Fn, Eq_Fn, allocator_type> type;
};

} // namespace detail

template <
	typename Key,
	typename Mapped,
	typename Cmp_Fn = std::less<Key>,
	typename Tag = rb_tree_tag,
	template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn_, typename Allocator_>
	class Node_Update = null_node_update,
	typename Allocator = std::allocator<char>
>
class tree {
public:
	typedef Key key_type;
	typedef Mapped mapped_type;
	typedef std::pair<const Key, Mapped> value_type;
	typedef Cmp_Fn cmp_fn;
	typedef Tag container_category;
	typedef Allocator allocator_type;
	typedef std::size_t size_type;

private:
	typedef typename detail::rebind_allocator<Allocator, value_type>::type value_allocator_type;
	typedef std::map<Key, Mapped, Cmp_Fn, value_allocator_type> container_type;

public:
	typedef typename container_type::iterator iterator;
	typedef typename container_type::const_iterator const_iterator;
	typedef typename container_type::iterator point_iterator;
	typedef typename container_type::const_iterator const_point_iterator;
	typedef typename container_type::reverse_iterator reverse_iterator;
	typedef typename container_type::const_reverse_iterator const_reverse_iterator;

	tree() = default;
	explicit tree(const Cmp_Fn& compare) : values_(compare) {}

	template <typename InputIt>
	tree(InputIt first, InputIt last) : values_(first, last) {}

	bool empty() const { return values_.empty(); }
	size_type size() const { return values_.size(); }
	size_type max_size() const { return values_.max_size(); }

	iterator begin() { return values_.begin(); }
	const_iterator begin() const { return values_.begin(); }
	const_iterator cbegin() const { return values_.cbegin(); }
	iterator end() { return values_.end(); }
	const_iterator end() const { return values_.end(); }
	const_iterator cend() const { return values_.cend(); }
	reverse_iterator rbegin() { return values_.rbegin(); }
	const_reverse_iterator rbegin() const { return values_.rbegin(); }
	reverse_iterator rend() { return values_.rend(); }
	const_reverse_iterator rend() const { return values_.rend(); }

	std::pair<iterator, bool> insert(const value_type& value) { return values_.insert(value); }
	std::pair<iterator, bool> insert(value_type&& value) { return values_.insert(std::move(value)); }

	template <typename InputIt>
	void insert(InputIt first, InputIt last) {
		values_.insert(first, last);
	}

	mapped_type& operator[](const key_type& key) { return values_[key]; }
	mapped_type& at(const key_type& key) { return values_.at(key); }
	const mapped_type& at(const key_type& key) const { return values_.at(key); }

	iterator find(const key_type& key) { return values_.find(key); }
	const_iterator find(const key_type& key) const { return values_.find(key); }
	bool contains(const key_type& key) const { return values_.find(key) != values_.end(); }
	size_type count(const key_type& key) const { return values_.count(key); }

	iterator lower_bound(const key_type& key) { return values_.lower_bound(key); }
	const_iterator lower_bound(const key_type& key) const { return values_.lower_bound(key); }
	iterator upper_bound(const key_type& key) { return values_.upper_bound(key); }
	const_iterator upper_bound(const key_type& key) const { return values_.upper_bound(key); }

	size_type erase(const key_type& key) { return values_.erase(key); }
	iterator erase(const_iterator position) { return values_.erase(position); }
	iterator erase(const_iterator first, const_iterator last) { return values_.erase(first, last); }
	void clear() { values_.clear(); }
	void swap(tree& other) { values_.swap(other.values_); }

	iterator find_by_order(size_type order) {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	const_iterator find_by_order(size_type order) const {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	size_type order_of_key(const key_type& key) const {
		return static_cast<size_type>(std::distance(values_.begin(), values_.lower_bound(key)));
	}

	void join(tree& other) {
		values_.insert(other.values_.begin(), other.values_.end());
		other.values_.clear();
	}

	void split(const key_type& key, tree& other) {
		iterator first = values_.upper_bound(key);
		other.values_.insert(first, values_.end());
		values_.erase(first, values_.end());
	}

private:
	container_type values_;
};

template <
	typename Key,
	typename Cmp_Fn,
	typename Tag,
	template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn_, typename Allocator_>
	class Node_Update,
	typename Allocator
>
class tree<Key, null_type, Cmp_Fn, Tag, Node_Update, Allocator> {
public:
	typedef Key key_type;
	typedef null_type mapped_type;
	typedef Key value_type;
	typedef Cmp_Fn cmp_fn;
	typedef Tag container_category;
	typedef Allocator allocator_type;
	typedef std::size_t size_type;

private:
	typedef typename detail::rebind_allocator<Allocator, value_type>::type value_allocator_type;
	typedef std::set<Key, Cmp_Fn, value_allocator_type> container_type;

public:
	typedef typename container_type::iterator iterator;
	typedef typename container_type::const_iterator const_iterator;
	typedef typename container_type::iterator point_iterator;
	typedef typename container_type::const_iterator const_point_iterator;
	typedef typename container_type::reverse_iterator reverse_iterator;
	typedef typename container_type::const_reverse_iterator const_reverse_iterator;

	tree() = default;
	explicit tree(const Cmp_Fn& compare) : values_(compare) {}

	template <typename InputIt>
	tree(InputIt first, InputIt last) : values_(first, last) {}

	bool empty() const { return values_.empty(); }
	size_type size() const { return values_.size(); }
	size_type max_size() const { return values_.max_size(); }

	iterator begin() { return values_.begin(); }
	const_iterator begin() const { return values_.begin(); }
	const_iterator cbegin() const { return values_.cbegin(); }
	iterator end() { return values_.end(); }
	const_iterator end() const { return values_.end(); }
	const_iterator cend() const { return values_.cend(); }
	reverse_iterator rbegin() { return values_.rbegin(); }
	const_reverse_iterator rbegin() const { return values_.rbegin(); }
	reverse_iterator rend() { return values_.rend(); }
	const_reverse_iterator rend() const { return values_.rend(); }

	std::pair<iterator, bool> insert(const value_type& value) { return values_.insert(value); }
	std::pair<iterator, bool> insert(value_type&& value) { return values_.insert(std::move(value)); }

	template <typename InputIt>
	void insert(InputIt first, InputIt last) {
		values_.insert(first, last);
	}

	iterator find(const key_type& key) { return values_.find(key); }
	const_iterator find(const key_type& key) const { return values_.find(key); }
	bool contains(const key_type& key) const { return values_.find(key) != values_.end(); }
	size_type count(const key_type& key) const { return values_.count(key); }

	iterator lower_bound(const key_type& key) { return values_.lower_bound(key); }
	const_iterator lower_bound(const key_type& key) const { return values_.lower_bound(key); }
	iterator upper_bound(const key_type& key) { return values_.upper_bound(key); }
	const_iterator upper_bound(const key_type& key) const { return values_.upper_bound(key); }

	size_type erase(const key_type& key) { return values_.erase(key); }
	iterator erase(const_iterator position) { return values_.erase(position); }
	iterator erase(const_iterator first, const_iterator last) { return values_.erase(first, last); }
	void clear() { values_.clear(); }
	void swap(tree& other) { values_.swap(other.values_); }

	iterator find_by_order(size_type order) {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	const_iterator find_by_order(size_type order) const {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	size_type order_of_key(const key_type& key) const {
		return static_cast<size_type>(std::distance(values_.begin(), values_.lower_bound(key)));
	}

	void join(tree& other) {
		values_.insert(other.values_.begin(), other.values_.end());
		other.values_.clear();
	}

	void split(const key_type& key, tree& other) {
		iterator first = values_.upper_bound(key);
		other.values_.insert(first, values_.end());
		values_.erase(first, values_.end());
	}

private:
	container_type values_;
};

template <
	typename Key,
	typename Mapped,
	typename Hash_Fn = std::hash<Key>,
	typename Eq_Fn = std::equal_to<Key>,
	typename Comb_Hash_Fn = void,
	typename Resize_Policy = void,
	bool Store_Hash = false,
	typename Allocator = std::allocator<char>
>
using gp_hash_table = typename detail::hash_table_selector<
	Key,
	Mapped,
	Hash_Fn,
	Eq_Fn,
	Allocator
>::type;

template <
	typename Key,
	typename Mapped,
	typename Hash_Fn = std::hash<Key>,
	typename Eq_Fn = std::equal_to<Key>,
	typename Comb_Hash_Fn = void,
	typename Resize_Policy = void,
	bool Store_Hash = false,
	typename Allocator = std::allocator<char>
>
using cc_hash_table = typename detail::hash_table_selector<
	Key,
	Mapped,
	Hash_Fn,
	Eq_Fn,
	Allocator
>::type;

} // namespace __gnu_pbds

#endif
`,xo=String.raw`#ifndef WASM_CLANG_EXT_PB_DS_HASH_POLICY_HPP
#define WASM_CLANG_EXT_PB_DS_HASH_POLICY_HPP

#include <cstddef>

namespace __gnu_pbds {

template <typename Size_Type = std::size_t>
class direct_mask_range_hashing {
public:
	typedef Size_Type size_type;
};

template <typename Size_Type = std::size_t>
class direct_mod_range_hashing {
public:
	typedef Size_Type size_type;
};

template <typename Size_Type = std::size_t>
class linear_probe_fn {
public:
	typedef Size_Type size_type;
};

template <typename Size_Type = std::size_t>
class quadratic_probe_fn {
public:
	typedef Size_Type size_type;
};

class hash_exponential_size_policy {};
class hash_prime_size_policy {};

template <bool External_Load_Access = false, typename Size_Type = std::size_t>
class hash_load_check_resize_trigger {
public:
	typedef Size_Type size_type;
	explicit hash_load_check_resize_trigger(float = 0.125, float = 0.5) {}
};

template <bool External_Load_Access = false, typename Size_Type = std::size_t>
class cc_hash_max_collision_check_resize_trigger {
public:
	typedef Size_Type size_type;
	explicit cc_hash_max_collision_check_resize_trigger(float = 0.5) {}
};

template <
	typename Size_Policy = hash_exponential_size_policy,
	typename Trigger_Policy = hash_load_check_resize_trigger<>,
	bool External_Size_Access = false,
	typename Size_Type = std::size_t
>
class hash_standard_resize_policy {
public:
	typedef Size_Type size_type;
	hash_standard_resize_policy() = default;
	explicit hash_standard_resize_policy(const Size_Policy&) {}
	hash_standard_resize_policy(const Size_Policy&, const Trigger_Policy&) {}
};

} // namespace __gnu_pbds

#endif
`,go=String.raw`#ifndef WASM_CLANG_EXT_PB_DS_PRIORITY_QUEUE_HPP
#define WASM_CLANG_EXT_PB_DS_PRIORITY_QUEUE_HPP

#include <algorithm>
#include <cstddef>
#include <functional>
#include <memory>
#include <queue>
#include <utility>
#include <vector>

namespace __gnu_pbds {

struct pairing_heap_tag {};
struct binary_heap_tag {};
struct binomial_heap_tag {};
struct rc_binomial_heap_tag {};
struct thin_heap_tag {};

namespace detail {

template <typename Allocator, typename Value>
struct priority_queue_rebind_allocator {
	typedef typename std::allocator_traits<Allocator>::template rebind_alloc<Value> type;
};

} // namespace detail

template <
	typename Value_Type,
	typename Cmp_Fn = std::less<Value_Type>,
	typename Tag = pairing_heap_tag,
	typename Allocator = std::allocator<char>
>
class priority_queue {
public:
	typedef Value_Type value_type;
	typedef Cmp_Fn cmp_fn;
	typedef Tag container_category;
	typedef Allocator allocator_type;
	typedef std::size_t size_type;
	typedef value_type& reference;
	typedef const value_type& const_reference;

private:
	typedef typename detail::priority_queue_rebind_allocator<Allocator, value_type>::type value_allocator_type;
	typedef std::vector<value_type, value_allocator_type> container_type;

public:
	typedef typename container_type::iterator point_iterator;
	typedef typename container_type::const_iterator const_point_iterator;

	priority_queue() : values_(), compare_() {
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	explicit priority_queue(const Cmp_Fn& compare) : values_(), compare_(compare) {
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	template <typename InputIt>
	priority_queue(InputIt first, InputIt last) : values_(first, last), compare_() {
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	bool empty() const { return values_.empty(); }
	size_type size() const { return values_.size(); }
	const_reference top() const { return values_.front(); }
	void clear() { values_.clear(); }
	void swap(priority_queue& other) {
		values_.swap(other.values_);
		std::swap(compare_, other.compare_);
	}

	point_iterator push(const_reference value) {
		values_.push_back(value);
		std::push_heap(values_.begin(), values_.end(), compare_);
		return values_.empty() ? values_.end() : values_.begin();
	}

	void pop() {
		std::pop_heap(values_.begin(), values_.end(), compare_);
		values_.pop_back();
	}

	void modify(point_iterator position, const_reference value) {
		if (position == values_.end()) return;
		*position = value;
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	void erase(point_iterator position) {
		if (position == values_.end()) return;
		values_.erase(position);
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	void join(priority_queue& other) {
		values_.insert(values_.end(), other.values_.begin(), other.values_.end());
		other.values_.clear();
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

private:
	container_type values_;
	Cmp_Fn compare_;
};

} // namespace __gnu_pbds

#endif
`,wo=String.raw`#ifndef WASM_CLANG_EXT_ROPE
#define WASM_CLANG_EXT_ROPE

#include <algorithm>
#include <cstddef>
#include <iosfwd>
#include <iterator>
#include <memory>
#include <ostream>
#include <string>
#include <utility>

namespace __gnu_cxx {

template <typename CharT, typename Alloc = std::allocator<CharT>>
class rope {
public:
	typedef CharT value_type;
	typedef Alloc allocator_type;
	typedef std::basic_string<CharT, std::char_traits<CharT>, Alloc> string_type;
	typedef typename string_type::traits_type traits_type;
	typedef typename string_type::size_type size_type;
	typedef typename string_type::difference_type difference_type;
	typedef typename string_type::reference reference;
	typedef typename string_type::const_reference const_reference;
	typedef typename string_type::iterator iterator;
	typedef typename string_type::const_iterator const_iterator;

	static const size_type npos = string_type::npos;

	rope() = default;
	rope(const rope&) = default;
	rope(rope&&) = default;
	rope& operator=(const rope&) = default;
	rope& operator=(rope&&) = default;

	rope(const CharT* value) : data_(value ? value : empty_c_str()) {}
	rope(const CharT* value, size_type count) : data_(value, count) {}
	rope(size_type count, CharT value) : data_(count, value) {}
	rope(const string_type& value) : data_(value) {}
	rope(string_type&& value) : data_(std::move(value)) {}

	template <typename InputIt>
	rope(InputIt first, InputIt last) : data_(first, last) {}

	bool empty() const { return data_.empty(); }
	size_type size() const { return data_.size(); }
	size_type length() const { return data_.length(); }
	size_type max_size() const { return data_.max_size(); }
	void clear() { data_.clear(); }

	const CharT* c_str() const { return data_.c_str(); }
	const string_type& str() const { return data_; }

	iterator begin() { return data_.begin(); }
	const_iterator begin() const { return data_.begin(); }
	const_iterator cbegin() const { return data_.cbegin(); }
	iterator end() { return data_.end(); }
	const_iterator end() const { return data_.end(); }
	const_iterator cend() const { return data_.cend(); }

	reference operator[](size_type index) { return data_[index]; }
	const_reference operator[](size_type index) const { return data_[index]; }
	reference at(size_type index) { return data_.at(index); }
	const_reference at(size_type index) const { return data_.at(index); }
	reference mutable_reference_at(size_type index) { return data_.at(index); }

	void push_back(CharT value) { data_.push_back(value); }
	void pop_back() { data_.pop_back(); }

	rope& append(const rope& value) {
		data_.append(value.data_);
		return *this;
	}

	rope& append(const CharT* value) {
		data_.append(value ? value : empty_c_str());
		return *this;
	}

	rope& append(const CharT* value, size_type count) {
		data_.append(value, count);
		return *this;
	}

	rope& append(size_type count, CharT value) {
		data_.append(count, value);
		return *this;
	}

	rope& insert(size_type position, const rope& value) {
		data_.insert(position, value.data_);
		return *this;
	}

	rope& insert(size_type position, const CharT* value) {
		data_.insert(position, value ? value : empty_c_str());
		return *this;
	}

	rope& insert(size_type position, const CharT* value, size_type count) {
		data_.insert(position, value, count);
		return *this;
	}

	rope& insert(size_type position, size_type count, CharT value) {
		data_.insert(position, count, value);
		return *this;
	}

	rope& erase(size_type position = 0, size_type count = npos) {
		data_.erase(position, count);
		return *this;
	}

	rope& replace(size_type position, size_type count, const rope& value) {
		data_.replace(position, count, value.data_);
		return *this;
	}

	rope& replace(size_type position, size_type count, const CharT* value) {
		data_.replace(position, count, value ? value : empty_c_str());
		return *this;
	}

	rope substr(size_type position = 0, size_type count = npos) const {
		return rope(data_.substr(position, count));
	}

	size_type copy(size_type position, size_type count, CharT* target) const {
		if (position > data_.size()) return 0;
		const size_type copied = std::min(count, data_.size() - position);
		traits_type::copy(target, data_.data() + position, copied);
		return copied;
	}

	int compare(const rope& value) const { return data_.compare(value.data_); }

	rope& operator+=(const rope& value) { return append(value); }
	rope& operator+=(const CharT* value) { return append(value); }
	rope& operator+=(CharT value) {
		push_back(value);
		return *this;
	}

private:
	static const CharT* empty_c_str() {
		static const CharT empty[1] = {};
		return empty;
	}

	string_type data_;
};

template <typename CharT, typename Alloc>
rope<CharT, Alloc> operator+(rope<CharT, Alloc> left, const rope<CharT, Alloc>& right) {
	left += right;
	return left;
}

template <typename CharT, typename Alloc>
bool operator==(const rope<CharT, Alloc>& left, const rope<CharT, Alloc>& right) {
	return left.compare(right) == 0;
}

template <typename CharT, typename Alloc>
bool operator!=(const rope<CharT, Alloc>& left, const rope<CharT, Alloc>& right) {
	return !(left == right);
}

template <typename CharT, typename Alloc>
bool operator<(const rope<CharT, Alloc>& left, const rope<CharT, Alloc>& right) {
	return left.compare(right) < 0;
}

template <typename CharT, typename Alloc>
std::basic_ostream<CharT>& operator<<(
	std::basic_ostream<CharT>& output,
	const rope<CharT, Alloc>& value
) {
	return output << value.str();
}

typedef rope<char> crope;
typedef rope<wchar_t> wrope;

} // namespace __gnu_cxx

#endif
`,yo=String.raw`#ifndef WASM_CLANG_SETJMP_H
#define WASM_CLANG_SETJMP_H

#ifdef __cplusplus
extern "C" {
#endif

typedef long jmp_buf[32];
int setjmp(jmp_buf);
__attribute__((noreturn)) void longjmp(jmp_buf, int);

#ifdef __cplusplus
}
#endif

#endif
`,Ao=String.raw`#ifndef WASM_CLANG_BITS_STDCPP_H
#define WASM_CLANG_BITS_STDCPP_H

#include <algorithm>
#include <array>
#include <bitset>
#include <cassert>
#include <cctype>
#include <cerrno>
#include <cfloat>
#include <climits>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <deque>
#include <functional>
#include <iomanip>
#include <iostream>
#include <iterator>
#include <limits>
#include <list>
#include <map>
#include <memory>
#include <numeric>
#include <queue>
#include <set>
#include <sstream>
#include <stack>
#include <string>
#include <string_view>
#include <tuple>
#include <type_traits>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>

#endif
`,Eo=String.raw`#ifndef WASM_CLANG_BITS_EXTCXX_H
#define WASM_CLANG_BITS_EXTCXX_H

#include <bits/stdc++.h>
#include <ext/hash_map>
#include <ext/hash_set>
#include <ext/rope>
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/hash_policy.hpp>
#include <ext/pb_ds/priority_queue.hpp>
#include <ext/pb_ds/tree_policy.hpp>

#endif
`,So=[{path:"include/setjmp.h",contents:yo},{path:"include/bits/stdc++.h",contents:Ao},{path:"include/bits/extc++.h",contents:Eo},{path:"include/c++/v1/ext/rope",contents:wo},{path:"include/c++/v1/ext/pb_ds/tree_policy.hpp",contents:vo},{path:"include/c++/v1/ext/pb_ds/assoc_container.hpp",contents:To},{path:"include/c++/v1/ext/pb_ds/hash_policy.hpp",contents:xo},{path:"include/c++/v1/ext/pb_ds/priority_queue.hpp",contents:go}];function Tr(e){e.addDirectory("include/c++/v1/ext/pb_ds"),e.addDirectory("include/bits");for(let _ of So)e.addFile(_.path,_.contents)}var xr=Object.freeze({"builtins.h":`/*===---- builtins.h - Standard header for extra builtins -----------------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

/// Some legacy compilers have builtin definitions in a file named builtins.h.
/// This header file has been added to allow compatibility with code that was
/// written for those compilers. Code may have an include line for this file
/// and to avoid an error an empty file with this name is provided.
#ifndef __BUILTINS_H
#define __BUILTINS_H

#if defined(__MVS__) && __has_include_next(<builtins.h>)
#include_next <builtins.h>
#endif /* __MVS__ */
#endif /* __BUILTINS_H */
`,"float.h":`/*===---- float.h - Characteristics of floating point types ----------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#if defined(__MVS__) && __has_include_next(<float.h>)
#include <__float_header_macro.h>
#include_next <float.h>
#else

#if !defined(__need_infinity_nan)
#define __need_float_float
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
#define __need_infinity_nan
#endif
#include <__float_header_macro.h>
#endif

#ifdef __need_float_float
/* If we're on MinGW, fall back to the system's float.h, which might have
 * additional definitions provided for Windows.
 * For more details see http://msdn.microsoft.com/en-us/library/y0ybw9fy.aspx
 *
 * Also fall back on AIX to allow additional definitions and
 * implementation-defined values.
 */
#if (defined(__MINGW32__) || defined(_MSC_VER) || defined(_AIX)) &&            \\
    __STDC_HOSTED__ && __has_include_next(<float.h>)

#  include_next <float.h>

#endif

#include <__float_float.h>
#undef __need_float_float
#endif

#ifdef __need_infinity_nan
#include <__float_infinity_nan.h>
#undef __need_infinity_nan
#endif

#endif /* __MVS__ */
`,"__float_float.h":`/*===---- __float_float.h --------------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_FLOAT_FLOAT_H
#define __CLANG_FLOAT_FLOAT_H

#if (defined(__MINGW32__) || defined(_MSC_VER) || defined(_AIX)) &&            \\
    __STDC_HOSTED__

/* Undefine anything that we'll be redefining below. */
#  undef FLT_EVAL_METHOD
#  undef FLT_ROUNDS
#  undef FLT_RADIX
#  undef FLT_MANT_DIG
#  undef DBL_MANT_DIG
#  undef LDBL_MANT_DIG
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201103L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#    undef DECIMAL_DIG
#  endif
#  undef FLT_DIG
#  undef DBL_DIG
#  undef LDBL_DIG
#  undef FLT_MIN_EXP
#  undef DBL_MIN_EXP
#  undef LDBL_MIN_EXP
#  undef FLT_MIN_10_EXP
#  undef DBL_MIN_10_EXP
#  undef LDBL_MIN_10_EXP
#  undef FLT_MAX_EXP
#  undef DBL_MAX_EXP
#  undef LDBL_MAX_EXP
#  undef FLT_MAX_10_EXP
#  undef DBL_MAX_10_EXP
#  undef LDBL_MAX_10_EXP
#  undef FLT_MAX
#  undef DBL_MAX
#  undef LDBL_MAX
#  undef FLT_EPSILON
#  undef DBL_EPSILON
#  undef LDBL_EPSILON
#  undef FLT_MIN
#  undef DBL_MIN
#  undef LDBL_MIN
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201703L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#    undef FLT_TRUE_MIN
#    undef DBL_TRUE_MIN
#    undef LDBL_TRUE_MIN
#    undef FLT_DECIMAL_DIG
#    undef DBL_DECIMAL_DIG
#    undef LDBL_DECIMAL_DIG
#    undef FLT_HAS_SUBNORM
#    undef DBL_HAS_SUBNORM
#    undef LDBL_HAS_SUBNORM
#  endif
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
#    undef FLT_NORM_MAX
#    undef DBL_NORM_MAX
#    undef LDBL_NORM_MAX
#endif
#endif

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
#  undef FLT_SNAN
#  undef DBL_SNAN
#  undef LDBL_SNAN
#endif

/* Characteristics of floating point types, C99 5.2.4.2.2 */

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    (defined(__cplusplus) && __cplusplus >= 201103L)
#define FLT_EVAL_METHOD __FLT_EVAL_METHOD__
#endif
#define FLT_ROUNDS (__builtin_flt_rounds())
#define FLT_RADIX __FLT_RADIX__

#define FLT_MANT_DIG __FLT_MANT_DIG__
#define DBL_MANT_DIG __DBL_MANT_DIG__
#define LDBL_MANT_DIG __LDBL_MANT_DIG__

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201103L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#  define DECIMAL_DIG __DECIMAL_DIG__
#endif

#define FLT_DIG __FLT_DIG__
#define DBL_DIG __DBL_DIG__
#define LDBL_DIG __LDBL_DIG__

#define FLT_MIN_EXP __FLT_MIN_EXP__
#define DBL_MIN_EXP __DBL_MIN_EXP__
#define LDBL_MIN_EXP __LDBL_MIN_EXP__

#define FLT_MIN_10_EXP __FLT_MIN_10_EXP__
#define DBL_MIN_10_EXP __DBL_MIN_10_EXP__
#define LDBL_MIN_10_EXP __LDBL_MIN_10_EXP__

#define FLT_MAX_EXP __FLT_MAX_EXP__
#define DBL_MAX_EXP __DBL_MAX_EXP__
#define LDBL_MAX_EXP __LDBL_MAX_EXP__

#define FLT_MAX_10_EXP __FLT_MAX_10_EXP__
#define DBL_MAX_10_EXP __DBL_MAX_10_EXP__
#define LDBL_MAX_10_EXP __LDBL_MAX_10_EXP__

#define FLT_MAX __FLT_MAX__
#define DBL_MAX __DBL_MAX__
#define LDBL_MAX __LDBL_MAX__

#define FLT_EPSILON __FLT_EPSILON__
#define DBL_EPSILON __DBL_EPSILON__
#define LDBL_EPSILON __LDBL_EPSILON__

#define FLT_MIN __FLT_MIN__
#define DBL_MIN __DBL_MIN__
#define LDBL_MIN __LDBL_MIN__

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201703L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#  define FLT_TRUE_MIN __FLT_DENORM_MIN__
#  define DBL_TRUE_MIN __DBL_DENORM_MIN__
#  define LDBL_TRUE_MIN __LDBL_DENORM_MIN__
#  define FLT_DECIMAL_DIG __FLT_DECIMAL_DIG__
#  define DBL_DECIMAL_DIG __DBL_DECIMAL_DIG__
#  define LDBL_DECIMAL_DIG __LDBL_DECIMAL_DIG__
#  define FLT_HAS_SUBNORM __FLT_HAS_DENORM__
#  define DBL_HAS_SUBNORM __DBL_HAS_DENORM__
#  define LDBL_HAS_SUBNORM __LDBL_HAS_DENORM__
#endif

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
   /* C23 5.2.5.3.2p28 */
#  define FLT_SNAN (__builtin_nansf(""))
#  define DBL_SNAN (__builtin_nans(""))
#  define LDBL_SNAN (__builtin_nansl(""))

   /* C23 5.2.5.3.3p32 */
#  define FLT_NORM_MAX __FLT_NORM_MAX__
#  define DBL_NORM_MAX __DBL_NORM_MAX__
#  define LDBL_NORM_MAX __LDBL_NORM_MAX__
#endif

#ifdef __STDC_WANT_IEC_60559_TYPES_EXT__
#  define FLT16_MANT_DIG    __FLT16_MANT_DIG__
#  define FLT16_DECIMAL_DIG __FLT16_DECIMAL_DIG__
#  define FLT16_DIG         __FLT16_DIG__
#  define FLT16_MIN_EXP     __FLT16_MIN_EXP__
#  define FLT16_MIN_10_EXP  __FLT16_MIN_10_EXP__
#  define FLT16_MAX_EXP     __FLT16_MAX_EXP__
#  define FLT16_MAX_10_EXP  __FLT16_MAX_10_EXP__
#  define FLT16_MAX         __FLT16_MAX__
#  define FLT16_EPSILON     __FLT16_EPSILON__
#  define FLT16_MIN         __FLT16_MIN__
#  define FLT16_TRUE_MIN    __FLT16_TRUE_MIN__
#endif /* __STDC_WANT_IEC_60559_TYPES_EXT__ */

#endif /* __CLANG_FLOAT_FLOAT_H */
`,"__float_header_macro.h":`/*===---- __float_header_macro.h -------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_FLOAT_H
#define __CLANG_FLOAT_H
#endif /* __CLANG_FLOAT_H */
`,"__float_infinity_nan.h":`/*===---- __float_infinity_nan.h -------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_FLOAT_INFINITY_NAN_H
#define __CLANG_FLOAT_INFINITY_NAN_H

/* C23 5.2.5.3.3p29-30 */
#undef INFINITY
#undef NAN

#define INFINITY (__builtin_inff())
#define NAN (__builtin_nanf(""))

#endif /* __CLANG_FLOAT_INFINITY_NAN_H */
`,"inttypes.h":`/*===---- inttypes.h - Standard header for integer printf macros ----------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

#ifndef __CLANG_INTTYPES_H
// AIX system headers need inttypes.h to be re-enterable while _STD_TYPES_T
// is defined until an inclusion of it without _STD_TYPES_T occurs, in which
// case the header guard macro is defined.
#if !defined(_AIX) || !defined(_STD_TYPES_T)
#define __CLANG_INTTYPES_H
#endif
#if defined(__MVS__) && __has_include_next(<inttypes.h>)
#include_next <inttypes.h>
#else

#if defined(_MSC_VER) && _MSC_VER < 1800
#error MSVC does not have inttypes.h prior to Visual Studio 2013
#endif

#include_next <inttypes.h>

#if defined(_MSC_VER) && _MSC_VER < 1900
/* MSVC headers define int32_t as int, but PRIx32 as "lx" instead of "x".
 * This triggers format warnings, so fix it up here. */
#undef PRId32
#undef PRIdLEAST32
#undef PRIdFAST32
#undef PRIi32
#undef PRIiLEAST32
#undef PRIiFAST32
#undef PRIo32
#undef PRIoLEAST32
#undef PRIoFAST32
#undef PRIu32
#undef PRIuLEAST32
#undef PRIuFAST32
#undef PRIx32
#undef PRIxLEAST32
#undef PRIxFAST32
#undef PRIX32
#undef PRIXLEAST32
#undef PRIXFAST32

#undef SCNd32
#undef SCNdLEAST32
#undef SCNdFAST32
#undef SCNi32
#undef SCNiLEAST32
#undef SCNiFAST32
#undef SCNo32
#undef SCNoLEAST32
#undef SCNoFAST32
#undef SCNu32
#undef SCNuLEAST32
#undef SCNuFAST32
#undef SCNx32
#undef SCNxLEAST32
#undef SCNxFAST32

#define PRId32 "d"
#define PRIdLEAST32 "d"
#define PRIdFAST32 "d"
#define PRIi32 "i"
#define PRIiLEAST32 "i"
#define PRIiFAST32 "i"
#define PRIo32 "o"
#define PRIoLEAST32 "o"
#define PRIoFAST32 "o"
#define PRIu32 "u"
#define PRIuLEAST32 "u"
#define PRIuFAST32 "u"
#define PRIx32 "x"
#define PRIxLEAST32 "x"
#define PRIxFAST32 "x"
#define PRIX32 "X"
#define PRIXLEAST32 "X"
#define PRIXFAST32 "X"

#define SCNd32 "d"
#define SCNdLEAST32 "d"
#define SCNdFAST32 "d"
#define SCNi32 "i"
#define SCNiLEAST32 "i"
#define SCNiFAST32 "i"
#define SCNo32 "o"
#define SCNoLEAST32 "o"
#define SCNoFAST32 "o"
#define SCNu32 "u"
#define SCNuLEAST32 "u"
#define SCNuFAST32 "u"
#define SCNx32 "x"
#define SCNxLEAST32 "x"
#define SCNxFAST32 "x"
#endif

#endif /* __MVS__ */
#endif /* __CLANG_INTTYPES_H */
`,"iso646.h":`/*===---- iso646.h - Standard header for alternate spellings of operators---===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __ISO646_H
#define __ISO646_H
#if defined(__MVS__) && __has_include_next(<iso646.h>)
#include_next <iso646.h>
#else

#ifndef __cplusplus
#define and    &&
#define and_eq &=
#define bitand &
#define bitor  |
#define compl  ~
#define not    !
#define not_eq !=
#define or     ||
#define or_eq  |=
#define xor    ^
#define xor_eq ^=
#endif

#endif /* __MVS__ */
#endif /* __ISO646_H */
`,"limits.h":`/*===---- limits.h - Standard header for integer sizes --------------------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

#ifndef __CLANG_LIMITS_H
#define __CLANG_LIMITS_H

#if defined(__MVS__) && __has_include_next(<limits.h>)
#include_next <limits.h>
#else

/* The system's limits.h may, in turn, try to #include_next GCC's limits.h.
   Avert this #include_next madness. */
#if defined __GNUC__ && !defined _GCC_LIMITS_H_
#define _GCC_LIMITS_H_
#endif

/* System headers include a number of constants from POSIX in <limits.h>.
   Include it if we're hosted. */
#if __STDC_HOSTED__ && __has_include_next(<limits.h>)
#include_next <limits.h>
#endif

/* Many system headers try to "help us out" by defining these.  No really, we
   know how big each datatype is. */
#undef  SCHAR_MIN
#undef  SCHAR_MAX
#undef  UCHAR_MAX
#undef  SHRT_MIN
#undef  SHRT_MAX
#undef  USHRT_MAX
#undef  INT_MIN
#undef  INT_MAX
#undef  UINT_MAX
#undef  LONG_MIN
#undef  LONG_MAX
#undef  ULONG_MAX

#undef  CHAR_BIT
#undef  CHAR_MIN
#undef  CHAR_MAX

/* C90/99 5.2.4.2.1 */
#define SCHAR_MAX __SCHAR_MAX__
#define SHRT_MAX  __SHRT_MAX__
#define INT_MAX   __INT_MAX__
#define LONG_MAX  __LONG_MAX__

#define SCHAR_MIN (-__SCHAR_MAX__-1)
#define SHRT_MIN  (-__SHRT_MAX__ -1)
#define INT_MIN   (-__INT_MAX__  -1)
#define LONG_MIN  (-__LONG_MAX__ -1L)

#define UCHAR_MAX (__SCHAR_MAX__*2  +1)
#if __SHRT_WIDTH__ < __INT_WIDTH__
#define USHRT_MAX (__SHRT_MAX__ * 2 + 1)
#else
#define USHRT_MAX (__SHRT_MAX__ * 2U + 1U)
#endif
#define UINT_MAX  (__INT_MAX__  *2U +1U)
#define ULONG_MAX (__LONG_MAX__ *2UL+1UL)

#ifndef MB_LEN_MAX
#define MB_LEN_MAX 1
#endif

#define CHAR_BIT  __CHAR_BIT__

/* C23 5.2.4.2.1 */
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define BOOL_WIDTH   __BOOL_WIDTH__
#define CHAR_WIDTH   CHAR_BIT
#define SCHAR_WIDTH  CHAR_BIT
#define UCHAR_WIDTH  CHAR_BIT
#define USHRT_WIDTH  __SHRT_WIDTH__
#define SHRT_WIDTH   __SHRT_WIDTH__
#define UINT_WIDTH   __INT_WIDTH__
#define INT_WIDTH    __INT_WIDTH__
#define ULONG_WIDTH  __LONG_WIDTH__
#define LONG_WIDTH   __LONG_WIDTH__
#define ULLONG_WIDTH __LLONG_WIDTH__
#define LLONG_WIDTH  __LLONG_WIDTH__

#define BITINT_MAXWIDTH __BITINT_MAXWIDTH__
#endif

#ifdef __CHAR_UNSIGNED__  /* -funsigned-char */
#define CHAR_MIN 0
#define CHAR_MAX UCHAR_MAX
#else
#define CHAR_MIN SCHAR_MIN
#define CHAR_MAX __SCHAR_MAX__
#endif

/* C99 5.2.4.2.1: Added long long.
   C++11 18.3.3.2: same contents as the Standard C Library header <limits.h>.
 */
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    (defined(__cplusplus) && __cplusplus >= 201103L)

#undef  LLONG_MIN
#undef  LLONG_MAX
#undef  ULLONG_MAX

#define LLONG_MAX  __LONG_LONG_MAX__
#define LLONG_MIN  (-__LONG_LONG_MAX__-1LL)
#define ULLONG_MAX (__LONG_LONG_MAX__*2ULL+1ULL)
#endif

/* LONG_LONG_MIN/LONG_LONG_MAX/ULONG_LONG_MAX are a GNU extension. Android's
   bionic also defines them. It's too bad that we don't have something like
   #pragma poison that could be used to deprecate a macro - the code should just
   use LLONG_MAX and friends.
 */
#if (defined(__GNU_LIBRARY__) ? defined(__USE_GNU)                             \\
                              : !defined(__STRICT_ANSI__)) ||                  \\
    defined(__BIONIC__)

#undef   LONG_LONG_MIN
#undef   LONG_LONG_MAX
#undef   ULONG_LONG_MAX

#define LONG_LONG_MAX  __LONG_LONG_MAX__
#define LONG_LONG_MIN  (-__LONG_LONG_MAX__-1LL)
#define ULONG_LONG_MAX (__LONG_LONG_MAX__*2ULL+1ULL)
#endif

#endif /* __MVS__ */
#endif /* __CLANG_LIMITS_H */
`,"stdalign.h":`/*===---- stdalign.h - Standard header for alignment ------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDALIGN_H
#define __STDALIGN_H

#if defined(__cplusplus) ||                                                    \\
    (defined(__STDC_VERSION__) && __STDC_VERSION__ < 202311L)
#ifndef __cplusplus
#define alignas _Alignas
#define alignof _Alignof
#endif

#define __alignas_is_defined 1
#define __alignof_is_defined 1
#endif /* __STDC_VERSION__ */

#endif /* __STDALIGN_H */
`,"stdarg.h":`/*===---- stdarg.h - Variable argument handling ----------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * This header is designed to be included multiple times. If any of the __need_
 * macros are defined, then only that subset of interfaces are provided. This
 * can be useful for POSIX headers that need to not expose all of stdarg.h, but
 * need to use some of its interfaces. Otherwise this header provides all of
 * the expected interfaces.
 *
 * When clang modules are enabled, this header is a textual header to support
 * the multiple include behavior. As such, it doesn't directly declare anything
 * so that it doesn't add duplicate declarations to all of its includers'
 * modules.
 */
#if defined(__MVS__) && __has_include_next(<stdarg.h>)
#undef __need___va_list
#undef __need_va_list
#undef __need_va_arg
#undef __need___va_copy
#undef __need_va_copy
#include <__stdarg_header_macro.h>
#include_next <stdarg.h>

#else
#if !defined(__need___va_list) && !defined(__need_va_list) &&                  \\
    !defined(__need_va_arg) && !defined(__need___va_copy) &&                   \\
    !defined(__need_va_copy)
#define __need___va_list
#define __need_va_list
#define __need_va_arg
#define __need___va_copy
/* GCC always defines __va_copy, but does not define va_copy unless in c99 mode
 * or -ansi is not specified, since it was not part of C90.
 */
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    (defined(__cplusplus) && __cplusplus >= 201103L) ||                        \\
    !defined(__STRICT_ANSI__)
#define __need_va_copy
#endif
#include <__stdarg_header_macro.h>
#endif

#ifdef __need___va_list
#include <__stdarg___gnuc_va_list.h>
#undef __need___va_list
#endif /* defined(__need___va_list) */

#ifdef __need_va_list
#include <__stdarg_va_list.h>
#undef __need_va_list
#endif /* defined(__need_va_list) */

#ifdef __need_va_arg
#include <__stdarg_va_arg.h>
#undef __need_va_arg
#endif /* defined(__need_va_arg) */

#ifdef __need___va_copy
#include <__stdarg___va_copy.h>
#undef __need___va_copy
#endif /* defined(__need___va_copy) */

#ifdef __need_va_copy
#include <__stdarg_va_copy.h>
#undef __need_va_copy
#endif /* defined(__need_va_copy) */

#endif /* __MVS__ */
`,"__stdarg___gnuc_va_list.h":`/*===---- __stdarg___gnuc_va_list.h - Definition of __gnuc_va_list ---------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __GNUC_VA_LIST
#define __GNUC_VA_LIST
typedef __builtin_va_list __gnuc_va_list;
#endif
`,"__stdarg___va_copy.h":`/*===---- __stdarg___va_copy.h - Definition of __va_copy -------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __va_copy
#define __va_copy(d, s) __builtin_va_copy(d, s)
#endif
`,"__stdarg_header_macro.h":`/*===---- __stdarg_header_macro.h ------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDARG_H
#define __STDARG_H
#endif
`,"__stdarg_va_arg.h":`/*===---- __stdarg_va_arg.h - Definitions of va_start, va_arg, va_end-------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef va_arg

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
/* C23 uses a special builtin. */
#define va_start(...) __builtin_c23_va_start(__VA_ARGS__)
#else
/* Versions before C23 do require the second parameter. */
#define va_start(ap, param) __builtin_va_start(ap, param)
#endif
#define va_end(ap) __builtin_va_end(ap)
#define va_arg(ap, type) __builtin_va_arg(ap, type)

#endif
`,"__stdarg_va_copy.h":`/*===---- __stdarg_va_copy.h - Definition of va_copy------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef va_copy
#define va_copy(dest, src) __builtin_va_copy(dest, src)
#endif
`,"__stdarg_va_list.h":`/*===---- __stdarg_va_list.h - Definition of va_list -----------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef _VA_LIST
#define _VA_LIST
typedef __builtin_va_list va_list;
#endif
`,"stdatomic.h":`/*===---- stdatomic.h - Standard header for atomic types and operations -----===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_STDATOMIC_H
#define __CLANG_STDATOMIC_H

/* If we're hosted, fall back to the system's stdatomic.h. FreeBSD, for
 * example, already has a Clang-compatible stdatomic.h header.
 *
 * Exclude the MSVC path as well as the MSVC header as of the 14.31.30818
 * explicitly disallows \`stdatomic.h\` in the C mode via an \`#error\`.  Fallback
 * to the clang resource header until that is fully supported.  The
 * \`stdatomic.h\` header requires C++23 or newer.
 */
#if __STDC_HOSTED__ &&                                                         \\
    __has_include_next(<stdatomic.h>) &&                                       \\
    (!defined(_MSC_VER) || (defined(__cplusplus) && __cplusplus >= 202002L))
# include_next <stdatomic.h>
#else

#include <stddef.h>
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/* 7.17.1 Introduction */

#define ATOMIC_BOOL_LOCK_FREE       __CLANG_ATOMIC_BOOL_LOCK_FREE
#define ATOMIC_CHAR_LOCK_FREE       __CLANG_ATOMIC_CHAR_LOCK_FREE
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define ATOMIC_CHAR8_T_LOCK_FREE    __CLANG_ATOMIC_CHAR8_T_LOCK_FREE
#endif
#define ATOMIC_CHAR16_T_LOCK_FREE   __CLANG_ATOMIC_CHAR16_T_LOCK_FREE
#define ATOMIC_CHAR32_T_LOCK_FREE   __CLANG_ATOMIC_CHAR32_T_LOCK_FREE
#define ATOMIC_WCHAR_T_LOCK_FREE    __CLANG_ATOMIC_WCHAR_T_LOCK_FREE
#define ATOMIC_SHORT_LOCK_FREE      __CLANG_ATOMIC_SHORT_LOCK_FREE
#define ATOMIC_INT_LOCK_FREE        __CLANG_ATOMIC_INT_LOCK_FREE
#define ATOMIC_LONG_LOCK_FREE       __CLANG_ATOMIC_LONG_LOCK_FREE
#define ATOMIC_LLONG_LOCK_FREE      __CLANG_ATOMIC_LLONG_LOCK_FREE
#define ATOMIC_POINTER_LOCK_FREE    __CLANG_ATOMIC_POINTER_LOCK_FREE

/* 7.17.2 Initialization */
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ < 202311L) ||               \\
    defined(__cplusplus)
/* ATOMIC_VAR_INIT was removed in C23, but still remains in C++23. */
#define ATOMIC_VAR_INIT(value) (value)
#endif

#if ((defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201710L &&              \\
      __STDC_VERSION__ < 202311L) ||                                           \\
     (defined(__cplusplus) && __cplusplus >= 202002L)) &&                      \\
    !defined(_CLANG_DISABLE_CRT_DEPRECATION_WARNINGS)
/* ATOMIC_VAR_INIT was deprecated in C17 and C++20. */
#pragma clang deprecated(ATOMIC_VAR_INIT)
#endif
#define atomic_init __c11_atomic_init

/* 7.17.3 Order and consistency */

typedef enum memory_order {
  memory_order_relaxed = __ATOMIC_RELAXED,
  memory_order_consume = __ATOMIC_CONSUME,
  memory_order_acquire = __ATOMIC_ACQUIRE,
  memory_order_release = __ATOMIC_RELEASE,
  memory_order_acq_rel = __ATOMIC_ACQ_REL,
  memory_order_seq_cst = __ATOMIC_SEQ_CST
} memory_order;

#define kill_dependency(y) (y)

/* 7.17.4 Fences */

/* These should be provided by the libc implementation. */
void atomic_thread_fence(memory_order);
void atomic_signal_fence(memory_order);

#define atomic_thread_fence(order) __c11_atomic_thread_fence(order)
#define atomic_signal_fence(order) __c11_atomic_signal_fence(order)

/* 7.17.5 Lock-free property */

#define atomic_is_lock_free(obj) __c11_atomic_is_lock_free(sizeof(*(obj)))

/* 7.17.6 Atomic integer types */

#ifdef __cplusplus
typedef _Atomic(bool)               atomic_bool;
#else
typedef _Atomic(_Bool)              atomic_bool;
#endif
typedef _Atomic(char)               atomic_char;
typedef _Atomic(signed char)        atomic_schar;
typedef _Atomic(unsigned char)      atomic_uchar;
typedef _Atomic(short)              atomic_short;
typedef _Atomic(unsigned short)     atomic_ushort;
typedef _Atomic(int)                atomic_int;
typedef _Atomic(unsigned int)       atomic_uint;
typedef _Atomic(long)               atomic_long;
typedef _Atomic(unsigned long)      atomic_ulong;
typedef _Atomic(long long)          atomic_llong;
typedef _Atomic(unsigned long long) atomic_ullong;
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
typedef _Atomic(unsigned char)      atomic_char8_t;
#endif
typedef _Atomic(uint_least16_t)     atomic_char16_t;
typedef _Atomic(uint_least32_t)     atomic_char32_t;
typedef _Atomic(wchar_t)            atomic_wchar_t;
typedef _Atomic(int_least8_t)       atomic_int_least8_t;
typedef _Atomic(uint_least8_t)      atomic_uint_least8_t;
typedef _Atomic(int_least16_t)      atomic_int_least16_t;
typedef _Atomic(uint_least16_t)     atomic_uint_least16_t;
typedef _Atomic(int_least32_t)      atomic_int_least32_t;
typedef _Atomic(uint_least32_t)     atomic_uint_least32_t;
typedef _Atomic(int_least64_t)      atomic_int_least64_t;
typedef _Atomic(uint_least64_t)     atomic_uint_least64_t;
typedef _Atomic(int_fast8_t)        atomic_int_fast8_t;
typedef _Atomic(uint_fast8_t)       atomic_uint_fast8_t;
typedef _Atomic(int_fast16_t)       atomic_int_fast16_t;
typedef _Atomic(uint_fast16_t)      atomic_uint_fast16_t;
typedef _Atomic(int_fast32_t)       atomic_int_fast32_t;
typedef _Atomic(uint_fast32_t)      atomic_uint_fast32_t;
typedef _Atomic(int_fast64_t)       atomic_int_fast64_t;
typedef _Atomic(uint_fast64_t)      atomic_uint_fast64_t;
typedef _Atomic(intptr_t)           atomic_intptr_t;
typedef _Atomic(uintptr_t)          atomic_uintptr_t;
typedef _Atomic(size_t)             atomic_size_t;
typedef _Atomic(ptrdiff_t)          atomic_ptrdiff_t;
typedef _Atomic(intmax_t)           atomic_intmax_t;
typedef _Atomic(uintmax_t)          atomic_uintmax_t;

/* 7.17.7 Operations on atomic types */

#define atomic_store(object, desired) __c11_atomic_store(object, desired, __ATOMIC_SEQ_CST)
#define atomic_store_explicit __c11_atomic_store

#define atomic_load(object) __c11_atomic_load(object, __ATOMIC_SEQ_CST)
#define atomic_load_explicit __c11_atomic_load

#define atomic_exchange(object, desired) __c11_atomic_exchange(object, desired, __ATOMIC_SEQ_CST)
#define atomic_exchange_explicit __c11_atomic_exchange

#define atomic_compare_exchange_strong(object, expected, desired) __c11_atomic_compare_exchange_strong(object, expected, desired, __ATOMIC_SEQ_CST, __ATOMIC_SEQ_CST)
#define atomic_compare_exchange_strong_explicit __c11_atomic_compare_exchange_strong

#define atomic_compare_exchange_weak(object, expected, desired) __c11_atomic_compare_exchange_weak(object, expected, desired, __ATOMIC_SEQ_CST, __ATOMIC_SEQ_CST)
#define atomic_compare_exchange_weak_explicit __c11_atomic_compare_exchange_weak

#define atomic_fetch_add(object, operand) __c11_atomic_fetch_add(object, operand, __ATOMIC_SEQ_CST)
#define atomic_fetch_add_explicit __c11_atomic_fetch_add

#define atomic_fetch_sub(object, operand) __c11_atomic_fetch_sub(object, operand, __ATOMIC_SEQ_CST)
#define atomic_fetch_sub_explicit __c11_atomic_fetch_sub

#define atomic_fetch_or(object, operand) __c11_atomic_fetch_or(object, operand, __ATOMIC_SEQ_CST)
#define atomic_fetch_or_explicit __c11_atomic_fetch_or

#define atomic_fetch_xor(object, operand) __c11_atomic_fetch_xor(object, operand, __ATOMIC_SEQ_CST)
#define atomic_fetch_xor_explicit __c11_atomic_fetch_xor

#define atomic_fetch_and(object, operand) __c11_atomic_fetch_and(object, operand, __ATOMIC_SEQ_CST)
#define atomic_fetch_and_explicit __c11_atomic_fetch_and

/* 7.17.8 Atomic flag type and operations */

typedef struct atomic_flag { atomic_bool _Value; } atomic_flag;

#ifdef __cplusplus
#define ATOMIC_FLAG_INIT {false}
#else
#define ATOMIC_FLAG_INIT { 0 }
#endif

/* These should be provided by the libc implementation. */
#ifdef __cplusplus
bool atomic_flag_test_and_set(volatile atomic_flag *);
bool atomic_flag_test_and_set_explicit(volatile atomic_flag *, memory_order);
#else
_Bool atomic_flag_test_and_set(volatile atomic_flag *);
_Bool atomic_flag_test_and_set_explicit(volatile atomic_flag *, memory_order);
#endif
void atomic_flag_clear(volatile atomic_flag *);
void atomic_flag_clear_explicit(volatile atomic_flag *, memory_order);

#define atomic_flag_test_and_set(object) __c11_atomic_exchange(&(object)->_Value, 1, __ATOMIC_SEQ_CST)
#define atomic_flag_test_and_set_explicit(object, order) __c11_atomic_exchange(&(object)->_Value, 1, order)

#define atomic_flag_clear(object) __c11_atomic_store(&(object)->_Value, 0, __ATOMIC_SEQ_CST)
#define atomic_flag_clear_explicit(object, order) __c11_atomic_store(&(object)->_Value, 0, order)

#ifdef __cplusplus
}
#endif

#endif /* __STDC_HOSTED__ */
#endif /* __CLANG_STDATOMIC_H */

`,"stdbool.h":`/*===---- stdbool.h - Standard header for booleans -------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDBOOL_H
#define __STDBOOL_H

#define __bool_true_false_are_defined 1

#if defined(__MVS__) && __has_include_next(<stdbool.h>)
#include_next <stdbool.h>
#else

#if defined(__STDC_VERSION__) && __STDC_VERSION__ > 201710L
/* FIXME: We should be issuing a deprecation warning here, but cannot yet due
 * to system headers which include this header file unconditionally.
 */
#elif !defined(__cplusplus)
#define bool _Bool
#define true 1
#define false 0
#elif defined(__GNUC__) && !defined(__STRICT_ANSI__)
/* Define _Bool as a GNU extension. */
#define _Bool bool
#if defined(__cplusplus) && __cplusplus < 201103L
/* For C++98, define bool, false, true as a GNU extension. */
#define bool bool
#define false false
#define true true
#endif
#endif

#endif /* __MVS__ */
#endif /* __STDBOOL_H */
`,"stdcountof.h":`/*===---- stdcountof.h - Standard header for countof -----------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDCOUNTOF_H
#define __STDCOUNTOF_H

#define countof _Countof

#endif /* __STDCOUNTOF_H */
`,"stdckdint.h":`/*===---- stdckdint.h - Standard header for checking integer----------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDCKDINT_H
#define __STDCKDINT_H

/* If we're hosted, fall back to the system's stdckdint.h. FreeBSD, for
 * example, already has a Clang-compatible stdckdint.h header.
 *
 * The \`stdckdint.h\` header requires C 23 or newer.
 */
#if __STDC_HOSTED__ && __has_include_next(<stdckdint.h>)
#include_next <stdckdint.h>
#else

/* C23 7.20.1 Defines several macros for performing checked integer arithmetic*/

#define __STDC_VERSION_STDCKDINT_H__ 202311L

// Both A and B shall be any integer type other than "plain" char, bool, a bit-
// precise integer type, or an enumerated type, and they need not be the same.

// R shall be a modifiable lvalue of any integer type other than "plain" char,
// bool, a bit-precise integer type, or an enumerated type. It shouldn't be
// short type, either. Otherwise, it may be unable to hold two the result of
// operating two 'int's.

// A diagnostic message will be produced if A or B are not suitable integer
// types, or if R is not a modifiable lvalue of a suitable integer type or R
// is short type.
#define ckd_add(R, A, B) __builtin_add_overflow((A), (B), (R))
#define ckd_sub(R, A, B) __builtin_sub_overflow((A), (B), (R))
#define ckd_mul(R, A, B) __builtin_mul_overflow((A), (B), (R))

#endif /* __STDC_HOSTED__ */
#endif /* __STDCKDINT_H */
`,"stddef.h":`/*===---- stddef.h - Basic type definitions --------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * This header is designed to be included multiple times. If any of the __need_
 * macros are defined, then only that subset of interfaces are provided. This
 * can be useful for POSIX headers that need to not expose all of stddef.h, but
 * need to use some of its interfaces. Otherwise this header provides all of
 * the expected interfaces.
 *
 * When clang modules are enabled, this header is a textual header to support
 * the multiple include behavior. As such, it doesn't directly declare anything
 * so that it doesn't add duplicate declarations to all of its includers'
 * modules.
 */
#if defined(__MVS__) && __has_include_next(<stddef.h>)
#undef __need_ptrdiff_t
#undef __need_size_t
#undef __need_rsize_t
#undef __need_wchar_t
#undef __need_NULL
#undef __need_nullptr_t
#undef __need_unreachable
#undef __need_max_align_t
#undef __need_offsetof
#undef __need_wint_t
#include <__stddef_header_macro.h>
#include_next <stddef.h>

#else

#if !defined(__need_ptrdiff_t) && !defined(__need_size_t) &&                   \\
    !defined(__need_rsize_t) && !defined(__need_wchar_t) &&                    \\
    !defined(__need_NULL) && !defined(__need_nullptr_t) &&                     \\
    !defined(__need_unreachable) && !defined(__need_max_align_t) &&            \\
    !defined(__need_offsetof) && !defined(__need_wint_t)
#define __need_ptrdiff_t
#define __need_size_t
/* ISO9899:2011 7.20 (C11 Annex K): Define rsize_t if __STDC_WANT_LIB_EXT1__ is
 * enabled. */
#if defined(__STDC_WANT_LIB_EXT1__) && __STDC_WANT_LIB_EXT1__ >= 1
#define __need_rsize_t
#endif
#define __need_wchar_t
#if !defined(__STDDEF_H) || __has_feature(modules)
/*
 * __stddef_null.h is special when building without modules: if __need_NULL is
 * set, then it will unconditionally redefine NULL. To avoid stepping on client
 * definitions of NULL, __need_NULL should only be set the first time this
 * header is included, that is when __STDDEF_H is not defined. However, when
 * building with modules, this header is a textual header and needs to
 * unconditionally include __stdef_null.h to support multiple submodules
 * exporting _Builtin_stddef.null. Take module SM with submodules A and B, whose
 * headers both include stddef.h When SM.A builds, __STDDEF_H will be defined.
 * When SM.B builds, the definition from SM.A will leak when building without
 * local submodule visibility. stddef.h wouldn't include __stddef_null.h, and
 * SM.B wouldn't import _Builtin_stddef.null, and SM.B's \`export *\` wouldn't
 * export NULL as expected. When building with modules, always include
 * __stddef_null.h so that everything works as expected.
 */
#define __need_NULL
#endif
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    defined(__cplusplus)
#define __need_nullptr_t
#endif
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define __need_unreachable
#endif
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L) ||              \\
    (defined(__cplusplus) && __cplusplus >= 201103L)
#define __need_max_align_t
#endif
#define __need_offsetof
/* wint_t is provided by <wchar.h> and not <stddef.h>. It's here
 * for compatibility, but must be explicitly requested. Therefore
 * __need_wint_t is intentionally not defined here. */
#include <__stddef_header_macro.h>
#endif

#if defined(__need_ptrdiff_t)
#include <__stddef_ptrdiff_t.h>
#undef __need_ptrdiff_t
#endif /* defined(__need_ptrdiff_t) */

#if defined(__need_size_t)
#include <__stddef_size_t.h>
#undef __need_size_t
#endif /*defined(__need_size_t) */

#if defined(__need_rsize_t)
#include <__stddef_rsize_t.h>
#undef __need_rsize_t
#endif /* defined(__need_rsize_t) */

#if defined(__need_wchar_t)
#include <__stddef_wchar_t.h>
#undef __need_wchar_t
#endif /* defined(__need_wchar_t) */

#if defined(__need_NULL)
#include <__stddef_null.h>
#undef __need_NULL
#endif /* defined(__need_NULL) */

#if defined(__need_nullptr_t)
#include <__stddef_nullptr_t.h>
#undef __need_nullptr_t
#endif /* defined(__need_nullptr_t) */

#if defined(__need_unreachable)
#include <__stddef_unreachable.h>
#undef __need_unreachable
#endif /* defined(__need_unreachable) */

#if defined(__need_max_align_t)
#include <__stddef_max_align_t.h>
#undef __need_max_align_t
#endif /* defined(__need_max_align_t) */

#if defined(__need_offsetof)
#include <__stddef_offsetof.h>
#undef __need_offsetof
#endif /* defined(__need_offsetof) */

/* Some C libraries expect to see a wint_t here. Others (notably MinGW) will use
__WINT_TYPE__ directly; accommodate both by requiring __need_wint_t */
#if defined(__need_wint_t)
#include <__stddef_wint_t.h>
#undef __need_wint_t
#endif /* __need_wint_t */

#endif /* __MVS__ */
`,"stddefer.h":`/*===---- stddefer.h - Standard header for 'defer' -------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_STDDEFER_H
#define __CLANG_STDDEFER_H

/* Provide 'defer' if '_Defer' is supported. */
#ifdef __STDC_DEFER_TS25755__
#define __STDC_VERSION_STDDEFER_H__ 202602L
#define defer _Defer
#endif

#endif /* __CLANG_STDDEFER_H */
`,"__stddef_header_macro.h":`/*===---- __stddef_header_macro.h ------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDDEF_H
#define __STDDEF_H
#endif
`,"__stddef_max_align_t.h":`/*===---- __stddef_max_align_t.h - Definition of max_align_t ---------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_MAX_ALIGN_T_DEFINED
#define __CLANG_MAX_ALIGN_T_DEFINED

#if defined(_MSC_VER)
typedef double max_align_t;
#elif defined(__APPLE__)
typedef long double max_align_t;
#else
// Define 'max_align_t' to match the GCC definition.
typedef struct {
  long long __clang_max_align_nonce1
      __attribute__((__aligned__(__alignof__(long long))));
  long double __clang_max_align_nonce2
      __attribute__((__aligned__(__alignof__(long double))));
} max_align_t;
#endif

#endif
`,"__stddef_null.h":`/*===---- __stddef_null.h - Definition of NULL -----------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#if !defined(NULL) || !__building_module(_Builtin_stddef)

/* linux/stddef.h will define NULL to 0. glibc (and other) headers then define
 * __need_NULL and rely on stddef.h to redefine NULL to the correct value again.
 * Modules don't support redefining macros like that, but support that pattern
 * in the non-modules case.
 */
#undef NULL

#ifdef __cplusplus
#if !defined(__MINGW32__) && !defined(_MSC_VER)
#define NULL __null
#else
#define NULL 0
#endif
#else
#define NULL ((void*)0)
#endif

#endif
`,"__stddef_nullptr_t.h":`/*===---- __stddef_nullptr_t.h - Definition of nullptr_t -------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(_NULLPTR_T) ||                                                    \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define _NULLPTR_T

#ifdef __cplusplus
#if defined(_MSC_EXTENSIONS) && defined(_NATIVE_NULLPTR_SUPPORTED)
namespace std {
typedef decltype(nullptr) nullptr_t;
}
using ::std::nullptr_t;
#endif
#elif defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
typedef typeof(nullptr) nullptr_t;
#endif

#endif
`,"__stddef_offsetof.h":`/*===---- __stddef_offsetof.h - Definition of offsetof ---------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(offsetof) ||                                                      \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define offsetof(t, d) __builtin_offsetof(t, d)
#endif
`,"__stddef_ptrdiff_t.h":`/*===---- __stddef_ptrdiff_t.h - Definition of ptrdiff_t -------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(_PTRDIFF_T) ||                                                    \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define _PTRDIFF_T

typedef __PTRDIFF_TYPE__ ptrdiff_t;

#endif
`,"__stddef_rsize_t.h":`/*===---- __stddef_rsize_t.h - Definition of rsize_t -----------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(_RSIZE_T) ||                                                      \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define _RSIZE_T

typedef __SIZE_TYPE__ rsize_t;

#endif
`,"__stddef_size_t.h":`/*===---- __stddef_size_t.h - Definition of size_t -------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(_SIZE_T) ||                                                       \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define _SIZE_T

typedef __SIZE_TYPE__ size_t;

#endif
`,"__stddef_unreachable.h":`/*===---- __stddef_unreachable.h - Definition of unreachable ---------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __cplusplus

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(unreachable) ||                                                   \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define unreachable() __builtin_unreachable()
#endif

#endif
`,"__stddef_wchar_t.h":`/*===---- __stddef_wchar.h - Definition of wchar_t -------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#if !defined(__cplusplus) || (defined(_MSC_VER) && !_NATIVE_WCHAR_T_DEFINED)

/*
 * When -fbuiltin-headers-in-system-modules is set this is a non-modular header
 * and needs to behave as if it was textual.
 */
#if !defined(_WCHAR_T) ||                                                      \\
    (__has_feature(modules) && !__building_module(_Builtin_stddef))
#define _WCHAR_T

#ifdef _MSC_EXTENSIONS
#define _WCHAR_T_DEFINED
#endif

typedef __WCHAR_TYPE__ wchar_t;

#endif

#endif
`,"__stddef_wint_t.h":`/*===---- __stddef_wint.h - Definition of wint_t ---------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef _WINT_T
#define _WINT_T

typedef __WINT_TYPE__ wint_t;

#endif
`,"stdint.h":`/*===---- stdint.h - Standard header for sized integer types --------------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

#ifndef __CLANG_STDINT_H
// AIX system headers need stdint.h to be re-enterable while _STD_TYPES_T
// is defined until an inclusion of it without _STD_TYPES_T occurs, in which
// case the header guard macro is defined.
#if !defined(_AIX) || !defined(_STD_TYPES_T) || !defined(__STDC_HOSTED__)
#define __CLANG_STDINT_H
#endif

#if defined(__MVS__) && __has_include_next(<stdint.h>)
#include_next <stdint.h>
#else

/* If we're hosted, fall back to the system's stdint.h, which might have
 * additional definitions.
 */
#if __STDC_HOSTED__ && __has_include_next(<stdint.h>)

// C99 7.18.3 Limits of other integer types
//
//  Footnote 219, 220: C++ implementations should define these macros only when
//  __STDC_LIMIT_MACROS is defined before <stdint.h> is included.
//
//  Footnote 222: C++ implementations should define these macros only when
//  __STDC_CONSTANT_MACROS is defined before <stdint.h> is included.
//
// C++11 [cstdint.syn]p2:
//
//  The macros defined by <cstdint> are provided unconditionally. In particular,
//  the symbols __STDC_LIMIT_MACROS and __STDC_CONSTANT_MACROS (mentioned in
//  footnotes 219, 220, and 222 in the C standard) play no role in C++.
//
// C11 removed the problematic footnotes.
//
// Work around this inconsistency by always defining those macros in C++ mode,
// so that a C library implementation which follows the C99 standard can be
// used in C++.
# ifdef __cplusplus
#  if !defined(__STDC_LIMIT_MACROS)
#   define __STDC_LIMIT_MACROS
#   define __STDC_LIMIT_MACROS_DEFINED_BY_CLANG
#  endif
#  if !defined(__STDC_CONSTANT_MACROS)
#   define __STDC_CONSTANT_MACROS
#   define __STDC_CONSTANT_MACROS_DEFINED_BY_CLANG
#  endif
# endif

# include_next <stdint.h>

# ifdef __STDC_LIMIT_MACROS_DEFINED_BY_CLANG
#  undef __STDC_LIMIT_MACROS
#  undef __STDC_LIMIT_MACROS_DEFINED_BY_CLANG
# endif
# ifdef __STDC_CONSTANT_MACROS_DEFINED_BY_CLANG
#  undef __STDC_CONSTANT_MACROS
#  undef __STDC_CONSTANT_MACROS_DEFINED_BY_CLANG
# endif

#else

/* C99 7.18.1.1 Exact-width integer types.
 * C99 7.18.1.2 Minimum-width integer types.
 * C99 7.18.1.3 Fastest minimum-width integer types.
 *
 * The standard requires that exact-width type be defined for 8-, 16-, 32-, and
 * 64-bit types if they are implemented. Other exact width types are optional.
 * This implementation defines an exact-width types for every integer width
 * that is represented in the standard integer types.
 *
 * The standard also requires minimum-width types be defined for 8-, 16-, 32-,
 * and 64-bit widths regardless of whether there are corresponding exact-width
 * types.
 *
 * To accommodate targets that are missing types that are exactly 8, 16, 32, or
 * 64 bits wide, this implementation takes an approach of cascading
 * redefinitions, redefining __int_leastN_t to successively smaller exact-width
 * types. It is therefore important that the types are defined in order of
 * descending widths.
 *
 * We currently assume that the minimum-width types and the fastest
 * minimum-width types are the same. This is allowed by the standard, but is
 * suboptimal.
 *
 * In violation of the standard, some targets do not implement a type that is
 * wide enough to represent all of the required widths (8-, 16-, 32-, 64-bit).
 * To accommodate these targets, a required minimum-width type is only
 * defined if there exists an exact-width type of equal or greater width.
 */

#ifdef __INT64_TYPE__
# ifndef __int8_t_defined /* glibc sys/types.h also defines int64_t*/
typedef __INT64_TYPE__ int64_t;
# endif /* __int8_t_defined */
typedef __UINT64_TYPE__ uint64_t;
# undef __int_least64_t
# define __int_least64_t int64_t
# undef __uint_least64_t
# define __uint_least64_t uint64_t
# undef __int_least32_t
# define __int_least32_t int64_t
# undef __uint_least32_t
# define __uint_least32_t uint64_t
# undef __int_least16_t
# define __int_least16_t int64_t
# undef __uint_least16_t
# define __uint_least16_t uint64_t
# undef __int_least8_t
# define __int_least8_t int64_t
# undef __uint_least8_t
# define __uint_least8_t uint64_t
#endif /* __INT64_TYPE__ */

#ifdef __int_least64_t
typedef __int_least64_t int_least64_t;
typedef __uint_least64_t uint_least64_t;
typedef __int_least64_t int_fast64_t;
typedef __uint_least64_t uint_fast64_t;
#endif /* __int_least64_t */

#ifdef __INT56_TYPE__
typedef __INT56_TYPE__ int56_t;
typedef __UINT56_TYPE__ uint56_t;
typedef int56_t int_least56_t;
typedef uint56_t uint_least56_t;
typedef int56_t int_fast56_t;
typedef uint56_t uint_fast56_t;
# undef __int_least32_t
# define __int_least32_t int56_t
# undef __uint_least32_t
# define __uint_least32_t uint56_t
# undef __int_least16_t
# define __int_least16_t int56_t
# undef __uint_least16_t
# define __uint_least16_t uint56_t
# undef __int_least8_t
# define __int_least8_t int56_t
# undef __uint_least8_t
# define __uint_least8_t uint56_t
#endif /* __INT56_TYPE__ */


#ifdef __INT48_TYPE__
typedef __INT48_TYPE__ int48_t;
typedef __UINT48_TYPE__ uint48_t;
typedef int48_t int_least48_t;
typedef uint48_t uint_least48_t;
typedef int48_t int_fast48_t;
typedef uint48_t uint_fast48_t;
# undef __int_least32_t
# define __int_least32_t int48_t
# undef __uint_least32_t
# define __uint_least32_t uint48_t
# undef __int_least16_t
# define __int_least16_t int48_t
# undef __uint_least16_t
# define __uint_least16_t uint48_t
# undef __int_least8_t
# define __int_least8_t int48_t
# undef __uint_least8_t
# define __uint_least8_t uint48_t
#endif /* __INT48_TYPE__ */


#ifdef __INT40_TYPE__
typedef __INT40_TYPE__ int40_t;
typedef __UINT40_TYPE__ uint40_t;
typedef int40_t int_least40_t;
typedef uint40_t uint_least40_t;
typedef int40_t int_fast40_t;
typedef uint40_t uint_fast40_t;
# undef __int_least32_t
# define __int_least32_t int40_t
# undef __uint_least32_t
# define __uint_least32_t uint40_t
# undef __int_least16_t
# define __int_least16_t int40_t
# undef __uint_least16_t
# define __uint_least16_t uint40_t
# undef __int_least8_t
# define __int_least8_t int40_t
# undef __uint_least8_t
# define __uint_least8_t uint40_t
#endif /* __INT40_TYPE__ */


#ifdef __INT32_TYPE__

# ifndef __int8_t_defined /* glibc sys/types.h also defines int32_t*/
typedef __INT32_TYPE__ int32_t;
# endif /* __int8_t_defined */

# ifndef __uint32_t_defined  /* more glibc compatibility */
# define __uint32_t_defined
typedef __UINT32_TYPE__ uint32_t;
# endif /* __uint32_t_defined */

# undef __int_least32_t
# define __int_least32_t int32_t
# undef __uint_least32_t
# define __uint_least32_t uint32_t
# undef __int_least16_t
# define __int_least16_t int32_t
# undef __uint_least16_t
# define __uint_least16_t uint32_t
# undef __int_least8_t
# define __int_least8_t int32_t
# undef __uint_least8_t
# define __uint_least8_t uint32_t
#endif /* __INT32_TYPE__ */

#ifdef __int_least32_t
typedef __int_least32_t int_least32_t;
typedef __uint_least32_t uint_least32_t;
typedef __int_least32_t int_fast32_t;
typedef __uint_least32_t uint_fast32_t;
#endif /* __int_least32_t */

#ifdef __INT24_TYPE__
typedef __INT24_TYPE__ int24_t;
typedef __UINT24_TYPE__ uint24_t;
typedef int24_t int_least24_t;
typedef uint24_t uint_least24_t;
typedef int24_t int_fast24_t;
typedef uint24_t uint_fast24_t;
# undef __int_least16_t
# define __int_least16_t int24_t
# undef __uint_least16_t
# define __uint_least16_t uint24_t
# undef __int_least8_t
# define __int_least8_t int24_t
# undef __uint_least8_t
# define __uint_least8_t uint24_t
#endif /* __INT24_TYPE__ */

#ifdef __INT16_TYPE__
#ifndef __int8_t_defined /* glibc sys/types.h also defines int16_t*/
typedef __INT16_TYPE__ int16_t;
#endif /* __int8_t_defined */
typedef __UINT16_TYPE__ uint16_t;
# undef __int_least16_t
# define __int_least16_t int16_t
# undef __uint_least16_t
# define __uint_least16_t uint16_t
# undef __int_least8_t
# define __int_least8_t int16_t
# undef __uint_least8_t
# define __uint_least8_t uint16_t
#endif /* __INT16_TYPE__ */

#ifdef __int_least16_t
typedef __int_least16_t int_least16_t;
typedef __uint_least16_t uint_least16_t;
typedef __int_least16_t int_fast16_t;
typedef __uint_least16_t uint_fast16_t;
#endif /* __int_least16_t */


#ifdef __INT8_TYPE__
#ifndef __int8_t_defined  /* glibc sys/types.h also defines int8_t*/
typedef __INT8_TYPE__ int8_t;
#endif /* __int8_t_defined */
typedef __UINT8_TYPE__ uint8_t;
# undef __int_least8_t
# define __int_least8_t int8_t
# undef __uint_least8_t
# define __uint_least8_t uint8_t
#endif /* __INT8_TYPE__ */

#ifdef __int_least8_t
typedef __int_least8_t int_least8_t;
typedef __uint_least8_t uint_least8_t;
typedef __int_least8_t int_fast8_t;
typedef __uint_least8_t uint_fast8_t;
#endif /* __int_least8_t */

/* prevent glibc sys/types.h from defining conflicting types */
#ifndef __int8_t_defined
# define __int8_t_defined
#endif /* __int8_t_defined */

/* C99 7.18.1.4 Integer types capable of holding object pointers.
 */
#define __stdint_join3(a,b,c) a ## b ## c

#ifndef _INTPTR_T
#ifndef __intptr_t_defined
typedef __INTPTR_TYPE__ intptr_t;
#define __intptr_t_defined
#define _INTPTR_T
#endif
#endif

#ifndef _UINTPTR_T
typedef __UINTPTR_TYPE__ uintptr_t;
#define _UINTPTR_T
#endif

/* C99 7.18.1.5 Greatest-width integer types.
 */
typedef __INTMAX_TYPE__  intmax_t;
typedef __UINTMAX_TYPE__ uintmax_t;

/* C99 7.18.4 Macros for minimum-width integer constants.
 *
 * The standard requires that integer constant macros be defined for all the
 * minimum-width types defined above. As 8-, 16-, 32-, and 64-bit minimum-width
 * types are required, the corresponding integer constant macros are defined
 * here. This implementation also defines minimum-width types for every other
 * integer width that the target implements, so corresponding macros are
 * defined below, too.
 *
 * Note that C++ should not check __STDC_CONSTANT_MACROS here, contrary to the
 * claims of the C standard (see C++ 18.3.1p2, [cstdint.syn]).
 */

#ifdef __int_least64_t
#define INT64_C(v) __INT64_C(v)
#define UINT64_C(v) __UINT64_C(v)
#endif /* __int_least64_t */


#ifdef __INT56_TYPE__
#define INT56_C(v) __INT56_C(v)
#define UINT56_C(v) __UINT56_C(v)
#endif /* __INT56_TYPE__ */


#ifdef __INT48_TYPE__
#define INT48_C(v) __INT48_C(v)
#define UINT48_C(v) __UINT48_C(v)
#endif /* __INT48_TYPE__ */


#ifdef __INT40_TYPE__
#define INT40_C(v) __INT40_C(v)
#define UINT40_C(v) __UINT40_C(v)
#endif /* __INT40_TYPE__ */


#ifdef __int_least32_t
#define INT32_C(v) __INT32_C(v)
#define UINT32_C(v) __UINT32_C(v)
#endif /* __int_least32_t */


#ifdef __INT24_TYPE__
#define INT24_C(v) __INT24_C(v)
#define UINT24_C(v) __UINT24_C(v)
#endif /* __INT24_TYPE__ */


#ifdef __int_least16_t
#define INT16_C(v) __INT16_C(v)
#define UINT16_C(v) __UINT16_C(v)
#endif /* __int_least16_t */


#ifdef __int_least8_t
#define INT8_C(v) __INT8_C(v)
#define UINT8_C(v) __UINT8_C(v)
#endif /* __int_least8_t */


/* C99 7.18.2.1 Limits of exact-width integer types.
 * C99 7.18.2.2 Limits of minimum-width integer types.
 * C99 7.18.2.3 Limits of fastest minimum-width integer types.
 *
 * The presence of limit macros are completely optional in C99.  This
 * implementation defines limits for all of the types (exact- and
 * minimum-width) that it defines above, using the limits of the minimum-width
 * type for any types that do not have exact-width representations.
 *
 * As in the type definitions, this section takes an approach of
 * successive-shrinking to determine which limits to use for the standard (8,
 * 16, 32, 64) bit widths when they don't have exact representations. It is
 * therefore important that the definitions be kept in order of decending
 * widths.
 *
 * Note that C++ should not check __STDC_LIMIT_MACROS here, contrary to the
 * claims of the C standard (see C++ 18.3.1p2, [cstdint.syn]).
 */

#ifdef __INT64_TYPE__
# define INT64_MAX           INT64_C( 9223372036854775807)
# define INT64_MIN         (-INT64_C( 9223372036854775807)-1)
# define UINT64_MAX         UINT64_C(18446744073709551615)

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT64_WIDTH         64
# define INT64_WIDTH          UINT64_WIDTH

# define __UINT_LEAST64_WIDTH UINT64_WIDTH
# undef __UINT_LEAST32_WIDTH
# define __UINT_LEAST32_WIDTH UINT64_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT64_WIDTH
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX UINT64_MAX
#endif /* __STDC_VERSION__ */

# define __INT_LEAST64_MIN   INT64_MIN
# define __INT_LEAST64_MAX   INT64_MAX
# define __UINT_LEAST64_MAX UINT64_MAX
# undef __INT_LEAST32_MIN
# define __INT_LEAST32_MIN   INT64_MIN
# undef __INT_LEAST32_MAX
# define __INT_LEAST32_MAX   INT64_MAX
# undef __UINT_LEAST32_MAX
# define __UINT_LEAST32_MAX UINT64_MAX
# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT64_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT64_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT64_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT64_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT64_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT64_MAX
#endif /* __INT64_TYPE__ */

#ifdef __INT_LEAST64_MIN
# define INT_LEAST64_MIN   __INT_LEAST64_MIN
# define INT_LEAST64_MAX   __INT_LEAST64_MAX
# define UINT_LEAST64_MAX __UINT_LEAST64_MAX
# define INT_FAST64_MIN    __INT_LEAST64_MIN
# define INT_FAST64_MAX    __INT_LEAST64_MAX
# define UINT_FAST64_MAX  __UINT_LEAST64_MAX

#if defined(__STDC_VERSION__) &&  __STDC_VERSION__ >= 202311L
# define UINT_LEAST64_WIDTH __UINT_LEAST64_WIDTH
# define INT_LEAST64_WIDTH  UINT_LEAST64_WIDTH
# define UINT_FAST64_WIDTH  __UINT_LEAST64_WIDTH
# define INT_FAST64_WIDTH   UINT_FAST64_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT_LEAST64_MIN */


#ifdef __INT56_TYPE__
# define INT56_MAX           INT56_C(36028797018963967)
# define INT56_MIN         (-INT56_C(36028797018963967)-1)
# define UINT56_MAX         UINT56_C(72057594037927935)
# define INT_LEAST56_MIN     INT56_MIN
# define INT_LEAST56_MAX     INT56_MAX
# define UINT_LEAST56_MAX   UINT56_MAX
# define INT_FAST56_MIN      INT56_MIN
# define INT_FAST56_MAX      INT56_MAX
# define UINT_FAST56_MAX    UINT56_MAX

# undef __INT_LEAST32_MIN
# define __INT_LEAST32_MIN   INT56_MIN
# undef __INT_LEAST32_MAX
# define __INT_LEAST32_MAX   INT56_MAX
# undef __UINT_LEAST32_MAX
# define __UINT_LEAST32_MAX UINT56_MAX
# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT56_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT56_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT56_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT56_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT56_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT56_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT56_WIDTH         56
# define INT56_WIDTH          UINT56_WIDTH
# define UINT_LEAST56_WIDTH   UINT56_WIDTH
# define INT_LEAST56_WIDTH    UINT_LEAST56_WIDTH
# define UINT_FAST56_WIDTH    UINT56_WIDTH
# define INT_FAST56_WIDTH     UINT_FAST56_WIDTH
# undef __UINT_LEAST32_WIDTH
# define __UINT_LEAST32_WIDTH UINT56_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT56_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH  UINT56_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT56_TYPE__ */


#ifdef __INT48_TYPE__
# define INT48_MAX           INT48_C(140737488355327)
# define INT48_MIN         (-INT48_C(140737488355327)-1)
# define UINT48_MAX         UINT48_C(281474976710655)
# define INT_LEAST48_MIN     INT48_MIN
# define INT_LEAST48_MAX     INT48_MAX
# define UINT_LEAST48_MAX   UINT48_MAX
# define INT_FAST48_MIN      INT48_MIN
# define INT_FAST48_MAX      INT48_MAX
# define UINT_FAST48_MAX    UINT48_MAX

# undef __INT_LEAST32_MIN
# define __INT_LEAST32_MIN   INT48_MIN
# undef __INT_LEAST32_MAX
# define __INT_LEAST32_MAX   INT48_MAX
# undef __UINT_LEAST32_MAX
# define __UINT_LEAST32_MAX UINT48_MAX
# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT48_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT48_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT48_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT48_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT48_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT48_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define UINT48_WIDTH         48
#define INT48_WIDTH          UINT48_WIDTH
#define UINT_LEAST48_WIDTH   UINT48_WIDTH
#define INT_LEAST48_WIDTH    UINT_LEAST48_WIDTH
#define UINT_FAST48_WIDTH    UINT48_WIDTH
#define INT_FAST48_WIDTH     UINT_FAST48_WIDTH
#undef __UINT_LEAST32_WIDTH
#define __UINT_LEAST32_WIDTH UINT48_WIDTH
# undef __UINT_LEAST16_WIDTH
#define __UINT_LEAST16_WIDTH UINT48_WIDTH
# undef __UINT_LEAST8_WIDTH
#define __UINT_LEAST8_WIDTH  UINT48_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT48_TYPE__ */


#ifdef __INT40_TYPE__
# define INT40_MAX           INT40_C(549755813887)
# define INT40_MIN         (-INT40_C(549755813887)-1)
# define UINT40_MAX         UINT40_C(1099511627775)
# define INT_LEAST40_MIN     INT40_MIN
# define INT_LEAST40_MAX     INT40_MAX
# define UINT_LEAST40_MAX   UINT40_MAX
# define INT_FAST40_MIN      INT40_MIN
# define INT_FAST40_MAX      INT40_MAX
# define UINT_FAST40_MAX    UINT40_MAX

# undef __INT_LEAST32_MIN
# define __INT_LEAST32_MIN   INT40_MIN
# undef __INT_LEAST32_MAX
# define __INT_LEAST32_MAX   INT40_MAX
# undef __UINT_LEAST32_MAX
# define __UINT_LEAST32_MAX UINT40_MAX
# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT40_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT40_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT40_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT40_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT40_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT40_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT40_WIDTH         40
# define INT40_WIDTH          UINT40_WIDTH
# define UINT_LEAST40_WIDTH   UINT40_WIDTH
# define INT_LEAST40_WIDTH    UINT_LEAST40_WIDTH
# define UINT_FAST40_WIDTH    UINT40_WIDTH
# define INT_FAST40_WIDTH     UINT_FAST40_WIDTH
# undef __UINT_LEAST32_WIDTH
# define __UINT_LEAST32_WIDTH UINT40_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT40_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH  UINT40_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT40_TYPE__ */


#ifdef __INT32_TYPE__
# define INT32_MAX           INT32_C(2147483647)
# define INT32_MIN         (-INT32_C(2147483647)-1)
# define UINT32_MAX         UINT32_C(4294967295)

# undef __INT_LEAST32_MIN
# define __INT_LEAST32_MIN   INT32_MIN
# undef __INT_LEAST32_MAX
# define __INT_LEAST32_MAX   INT32_MAX
# undef __UINT_LEAST32_MAX
# define __UINT_LEAST32_MAX UINT32_MAX
# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT32_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT32_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT32_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT32_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT32_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT32_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT32_WIDTH         32
# define INT32_WIDTH          UINT32_WIDTH
# undef __UINT_LEAST32_WIDTH
# define __UINT_LEAST32_WIDTH UINT32_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT32_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH  UINT32_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT32_TYPE__ */

#ifdef __INT_LEAST32_MIN
# define INT_LEAST32_MIN   __INT_LEAST32_MIN
# define INT_LEAST32_MAX   __INT_LEAST32_MAX
# define UINT_LEAST32_MAX __UINT_LEAST32_MAX
# define INT_FAST32_MIN    __INT_LEAST32_MIN
# define INT_FAST32_MAX    __INT_LEAST32_MAX
# define UINT_FAST32_MAX  __UINT_LEAST32_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT_LEAST32_WIDTH __UINT_LEAST32_WIDTH
# define INT_LEAST32_WIDTH  UINT_LEAST32_WIDTH
# define UINT_FAST32_WIDTH  __UINT_LEAST32_WIDTH
# define INT_FAST32_WIDTH   UINT_FAST32_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT_LEAST32_MIN */


#ifdef __INT24_TYPE__
# define INT24_MAX           INT24_C(8388607)
# define INT24_MIN         (-INT24_C(8388607)-1)
# define UINT24_MAX         UINT24_C(16777215)
# define INT_LEAST24_MIN     INT24_MIN
# define INT_LEAST24_MAX     INT24_MAX
# define UINT_LEAST24_MAX   UINT24_MAX
# define INT_FAST24_MIN      INT24_MIN
# define INT_FAST24_MAX      INT24_MAX
# define UINT_FAST24_MAX    UINT24_MAX

# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT24_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT24_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT24_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT24_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT24_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT24_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT24_WIDTH         24
# define INT24_WIDTH          UINT24_WIDTH
# define UINT_LEAST24_WIDTH   UINT24_WIDTH
# define INT_LEAST24_WIDTH    UINT_LEAST24_WIDTH
# define UINT_FAST24_WIDTH    UINT24_WIDTH
# define INT_FAST24_WIDTH     UINT_FAST24_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT24_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH  UINT24_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT24_TYPE__ */


#ifdef __INT16_TYPE__
#define INT16_MAX            INT16_C(32767)
#define INT16_MIN          (-INT16_C(32767)-1)
#define UINT16_MAX          UINT16_C(65535)

# undef __INT_LEAST16_MIN
# define __INT_LEAST16_MIN   INT16_MIN
# undef __INT_LEAST16_MAX
# define __INT_LEAST16_MAX   INT16_MAX
# undef __UINT_LEAST16_MAX
# define __UINT_LEAST16_MAX UINT16_MAX
# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT16_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT16_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT16_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT16_WIDTH         16
# define INT16_WIDTH          UINT16_WIDTH
# undef __UINT_LEAST16_WIDTH
# define __UINT_LEAST16_WIDTH UINT16_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH  UINT16_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT16_TYPE__ */

#ifdef __INT_LEAST16_MIN
# define INT_LEAST16_MIN   __INT_LEAST16_MIN
# define INT_LEAST16_MAX   __INT_LEAST16_MAX
# define UINT_LEAST16_MAX __UINT_LEAST16_MAX
# define INT_FAST16_MIN    __INT_LEAST16_MIN
# define INT_FAST16_MAX    __INT_LEAST16_MAX
# define UINT_FAST16_MAX  __UINT_LEAST16_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT_LEAST16_WIDTH __UINT_LEAST16_WIDTH
# define INT_LEAST16_WIDTH  UINT_LEAST16_WIDTH
# define UINT_FAST16_WIDTH  __UINT_LEAST16_WIDTH
# define INT_FAST16_WIDTH   UINT_FAST16_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT_LEAST16_MIN */


#ifdef __INT8_TYPE__
# define INT8_MAX            INT8_C(127)
# define INT8_MIN          (-INT8_C(127)-1)
# define UINT8_MAX          UINT8_C(255)

# undef __INT_LEAST8_MIN
# define __INT_LEAST8_MIN    INT8_MIN
# undef __INT_LEAST8_MAX
# define __INT_LEAST8_MAX    INT8_MAX
# undef __UINT_LEAST8_MAX
# define __UINT_LEAST8_MAX  UINT8_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT8_WIDTH         8
# define INT8_WIDTH          UINT8_WIDTH
# undef __UINT_LEAST8_WIDTH
# define __UINT_LEAST8_WIDTH UINT8_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT8_TYPE__ */

#ifdef __INT_LEAST8_MIN
# define INT_LEAST8_MIN   __INT_LEAST8_MIN
# define INT_LEAST8_MAX   __INT_LEAST8_MAX
# define UINT_LEAST8_MAX __UINT_LEAST8_MAX
# define INT_FAST8_MIN    __INT_LEAST8_MIN
# define INT_FAST8_MAX    __INT_LEAST8_MAX
# define UINT_FAST8_MAX  __UINT_LEAST8_MAX

#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
# define UINT_LEAST8_WIDTH __UINT_LEAST8_WIDTH
# define INT_LEAST8_WIDTH  UINT_LEAST8_WIDTH
# define UINT_FAST8_WIDTH  __UINT_LEAST8_WIDTH
# define INT_FAST8_WIDTH   UINT_FAST8_WIDTH
#endif /* __STDC_VERSION__ */
#endif /* __INT_LEAST8_MIN */

/* Some utility macros */
#define  __INTN_MIN(n)  __stdint_join3( INT, n, _MIN)
#define  __INTN_MAX(n)  __stdint_join3( INT, n, _MAX)
#define __UINTN_MAX(n)  __stdint_join3(UINT, n, _MAX)
#define  __INTN_C(n, v) __stdint_join3( INT, n, _C(v))
#define __UINTN_C(n, v) __stdint_join3(UINT, n, _C(v))

/* C99 7.18.2.4 Limits of integer types capable of holding object pointers. */
/* C99 7.18.3 Limits of other integer types. */

#define  INTPTR_MIN  (-__INTPTR_MAX__-1)
#define  INTPTR_MAX    __INTPTR_MAX__
#define UINTPTR_MAX   __UINTPTR_MAX__
#define PTRDIFF_MIN (-__PTRDIFF_MAX__-1)
#define PTRDIFF_MAX   __PTRDIFF_MAX__
#define    SIZE_MAX      __SIZE_MAX__

/* C23 7.22.2.4 Width of integer types capable of holding object pointers. */
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
/* NB: The C standard requires that these be the same value, but the compiler
   exposes separate internal width macros. */
#define INTPTR_WIDTH  __INTPTR_WIDTH__
#define UINTPTR_WIDTH __UINTPTR_WIDTH__
#endif

/* ISO9899:2011 7.20 (C11 Annex K): Define RSIZE_MAX if __STDC_WANT_LIB_EXT1__
 * is enabled. */
#if defined(__STDC_WANT_LIB_EXT1__) && __STDC_WANT_LIB_EXT1__ >= 1
#define   RSIZE_MAX            (SIZE_MAX >> 1)
#endif

/* C99 7.18.2.5 Limits of greatest-width integer types. */
#define  INTMAX_MIN (-__INTMAX_MAX__-1)
#define  INTMAX_MAX   __INTMAX_MAX__
#define UINTMAX_MAX  __UINTMAX_MAX__

/* C23 7.22.2.5 Width of greatest-width integer types. */
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
/* NB: The C standard requires that these be the same value, but the compiler
   exposes separate internal width macros. */
#define INTMAX_WIDTH __INTMAX_WIDTH__
#define UINTMAX_WIDTH __UINTMAX_WIDTH__
#endif

/* C99 7.18.3 Limits of other integer types. */
#define SIG_ATOMIC_MIN __INTN_MIN(__SIG_ATOMIC_WIDTH__)
#define SIG_ATOMIC_MAX __INTN_MAX(__SIG_ATOMIC_WIDTH__)
#ifdef __WINT_UNSIGNED__
# define WINT_MIN       __UINTN_C(__WINT_WIDTH__, 0)
# define WINT_MAX       __UINTN_MAX(__WINT_WIDTH__)
#else
# define WINT_MIN       __INTN_MIN(__WINT_WIDTH__)
# define WINT_MAX       __INTN_MAX(__WINT_WIDTH__)
#endif

#ifndef WCHAR_MAX
# define WCHAR_MAX __WCHAR_MAX__
#endif
#ifndef WCHAR_MIN
# if __WCHAR_MAX__ == __INTN_MAX(__WCHAR_WIDTH__)
#  define WCHAR_MIN __INTN_MIN(__WCHAR_WIDTH__)
# else
#  define WCHAR_MIN __UINTN_C(__WCHAR_WIDTH__, 0)
# endif
#endif

/* 7.18.4.2 Macros for greatest-width integer constants. */
#define  INTMAX_C(v) __INTMAX_C(v)
#define UINTMAX_C(v) __UINTMAX_C(v)

/* C23 7.22.3.x Width of other integer types. */
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define PTRDIFF_WIDTH    __PTRDIFF_WIDTH__
#define SIG_ATOMIC_WIDTH __SIG_ATOMIC_WIDTH__
#define SIZE_WIDTH       __SIZE_WIDTH__
#define WCHAR_WIDTH      __WCHAR_WIDTH__
#define WINT_WIDTH       __WINT_WIDTH__
#endif

#endif /* __STDC_HOSTED__ */
#endif /* __MVS__ */
#endif /* __CLANG_STDINT_H */
`,"stdnoreturn.h":`/*===---- stdnoreturn.h - Standard header for noreturn macro ---------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDNORETURN_H
#define __STDNORETURN_H

#if defined(__MVS__) && __has_include_next(<stdnoreturn.h>)
#include_next <stdnoreturn.h>
#else

#define noreturn _Noreturn
#define __noreturn_is_defined 1

#endif /* __MVS__ */

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ > 201710L) &&               \\
    !defined(_CLANG_DISABLE_CRT_DEPRECATION_WARNINGS)
/* The noreturn macro is deprecated in C23. We do not mark it as such because
   including the header file in C23 is also deprecated and we do not want to
   issue a confusing diagnostic for code which includes <stdnoreturn.h>
   followed by code that writes [[noreturn]]. The issue with such code is not
   with the attribute, or the use of 'noreturn', but the inclusion of the
   header. */
/* FIXME: We should be issuing a deprecation warning here, but cannot yet due
 * to system headers which include this header file unconditionally.
 */
#endif

#endif /* __STDNORETURN_H */
`,"tgmath.h":`/*===---- tgmath.h - Standard header for type generic math ----------------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

#ifndef __CLANG_TGMATH_H
#define __CLANG_TGMATH_H

/* C99 7.22 Type-generic math <tgmath.h>. */
#include <math.h>

/*
 * Allow additional definitions and implementation-defined values on Apple
 * platforms. This is done after #include <math.h> to avoid depcycle conflicts
 * between libcxx and darwin in C++ modules builds.
 */
#if defined(__APPLE__) && __STDC_HOSTED__ && __has_include_next(<tgmath.h>)
#  include_next <tgmath.h>
#else

/* C++ handles type genericity with overloading in math.h. */
#ifndef __cplusplus
#include <complex.h>

#define _TG_ATTRSp __attribute__((__overloadable__))
#define _TG_ATTRS __attribute__((__overloadable__, __always_inline__))

// promotion

typedef void _Argument_type_is_not_arithmetic;
static _Argument_type_is_not_arithmetic __tg_promote(...)
  __attribute__((__unavailable__,__overloadable__));
static double               _TG_ATTRSp __tg_promote(int);
static double               _TG_ATTRSp __tg_promote(unsigned int);
static double               _TG_ATTRSp __tg_promote(long);
static double               _TG_ATTRSp __tg_promote(unsigned long);
static double               _TG_ATTRSp __tg_promote(long long);
static double               _TG_ATTRSp __tg_promote(unsigned long long);
static float                _TG_ATTRSp __tg_promote(float);
static double               _TG_ATTRSp __tg_promote(double);
static long double          _TG_ATTRSp __tg_promote(long double);
static float _Complex       _TG_ATTRSp __tg_promote(float _Complex);
static double _Complex      _TG_ATTRSp __tg_promote(double _Complex);
static long double _Complex _TG_ATTRSp __tg_promote(long double _Complex);

#define __tg_promote1(__x)           (__typeof__(__tg_promote(__x)))
#define __tg_promote2(__x, __y)      (__typeof__(__tg_promote(__x) + \\
                                                 __tg_promote(__y)))
#define __tg_promote3(__x, __y, __z) (__typeof__(__tg_promote(__x) + \\
                                                 __tg_promote(__y) + \\
                                                 __tg_promote(__z)))

// acos

static float
    _TG_ATTRS
    __tg_acos(float __x) {return acosf(__x);}

static double
    _TG_ATTRS
    __tg_acos(double __x) {return acos(__x);}

static long double
    _TG_ATTRS
    __tg_acos(long double __x) {return acosl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_acos(float _Complex __x) {return cacosf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_acos(double _Complex __x) {return cacos(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_acos(long double _Complex __x) {return cacosl(__x);}

#undef acos
#define acos(__x) __tg_acos(__tg_promote1((__x))(__x))

// asin

static float
    _TG_ATTRS
    __tg_asin(float __x) {return asinf(__x);}

static double
    _TG_ATTRS
    __tg_asin(double __x) {return asin(__x);}

static long double
    _TG_ATTRS
    __tg_asin(long double __x) {return asinl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_asin(float _Complex __x) {return casinf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_asin(double _Complex __x) {return casin(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_asin(long double _Complex __x) {return casinl(__x);}

#undef asin
#define asin(__x) __tg_asin(__tg_promote1((__x))(__x))

// atan

static float
    _TG_ATTRS
    __tg_atan(float __x) {return atanf(__x);}

static double
    _TG_ATTRS
    __tg_atan(double __x) {return atan(__x);}

static long double
    _TG_ATTRS
    __tg_atan(long double __x) {return atanl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_atan(float _Complex __x) {return catanf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_atan(double _Complex __x) {return catan(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_atan(long double _Complex __x) {return catanl(__x);}

#undef atan
#define atan(__x) __tg_atan(__tg_promote1((__x))(__x))

// acosh

static float
    _TG_ATTRS
    __tg_acosh(float __x) {return acoshf(__x);}

static double
    _TG_ATTRS
    __tg_acosh(double __x) {return acosh(__x);}

static long double
    _TG_ATTRS
    __tg_acosh(long double __x) {return acoshl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_acosh(float _Complex __x) {return cacoshf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_acosh(double _Complex __x) {return cacosh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_acosh(long double _Complex __x) {return cacoshl(__x);}

#undef acosh
#define acosh(__x) __tg_acosh(__tg_promote1((__x))(__x))

// asinh

static float
    _TG_ATTRS
    __tg_asinh(float __x) {return asinhf(__x);}

static double
    _TG_ATTRS
    __tg_asinh(double __x) {return asinh(__x);}

static long double
    _TG_ATTRS
    __tg_asinh(long double __x) {return asinhl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_asinh(float _Complex __x) {return casinhf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_asinh(double _Complex __x) {return casinh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_asinh(long double _Complex __x) {return casinhl(__x);}

#undef asinh
#define asinh(__x) __tg_asinh(__tg_promote1((__x))(__x))

// atanh

static float
    _TG_ATTRS
    __tg_atanh(float __x) {return atanhf(__x);}

static double
    _TG_ATTRS
    __tg_atanh(double __x) {return atanh(__x);}

static long double
    _TG_ATTRS
    __tg_atanh(long double __x) {return atanhl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_atanh(float _Complex __x) {return catanhf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_atanh(double _Complex __x) {return catanh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_atanh(long double _Complex __x) {return catanhl(__x);}

#undef atanh
#define atanh(__x) __tg_atanh(__tg_promote1((__x))(__x))

// cos

static float
    _TG_ATTRS
    __tg_cos(float __x) {return cosf(__x);}

static double
    _TG_ATTRS
    __tg_cos(double __x) {return cos(__x);}

static long double
    _TG_ATTRS
    __tg_cos(long double __x) {return cosl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_cos(float _Complex __x) {return ccosf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_cos(double _Complex __x) {return ccos(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_cos(long double _Complex __x) {return ccosl(__x);}

#undef cos
#define cos(__x) __tg_cos(__tg_promote1((__x))(__x))

// sin

static float
    _TG_ATTRS
    __tg_sin(float __x) {return sinf(__x);}

static double
    _TG_ATTRS
    __tg_sin(double __x) {return sin(__x);}

static long double
    _TG_ATTRS
    __tg_sin(long double __x) {return sinl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_sin(float _Complex __x) {return csinf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_sin(double _Complex __x) {return csin(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_sin(long double _Complex __x) {return csinl(__x);}

#undef sin
#define sin(__x) __tg_sin(__tg_promote1((__x))(__x))

// tan

static float
    _TG_ATTRS
    __tg_tan(float __x) {return tanf(__x);}

static double
    _TG_ATTRS
    __tg_tan(double __x) {return tan(__x);}

static long double
    _TG_ATTRS
    __tg_tan(long double __x) {return tanl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_tan(float _Complex __x) {return ctanf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_tan(double _Complex __x) {return ctan(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_tan(long double _Complex __x) {return ctanl(__x);}

#undef tan
#define tan(__x) __tg_tan(__tg_promote1((__x))(__x))

// cosh

static float
    _TG_ATTRS
    __tg_cosh(float __x) {return coshf(__x);}

static double
    _TG_ATTRS
    __tg_cosh(double __x) {return cosh(__x);}

static long double
    _TG_ATTRS
    __tg_cosh(long double __x) {return coshl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_cosh(float _Complex __x) {return ccoshf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_cosh(double _Complex __x) {return ccosh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_cosh(long double _Complex __x) {return ccoshl(__x);}

#undef cosh
#define cosh(__x) __tg_cosh(__tg_promote1((__x))(__x))

// sinh

static float
    _TG_ATTRS
    __tg_sinh(float __x) {return sinhf(__x);}

static double
    _TG_ATTRS
    __tg_sinh(double __x) {return sinh(__x);}

static long double
    _TG_ATTRS
    __tg_sinh(long double __x) {return sinhl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_sinh(float _Complex __x) {return csinhf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_sinh(double _Complex __x) {return csinh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_sinh(long double _Complex __x) {return csinhl(__x);}

#undef sinh
#define sinh(__x) __tg_sinh(__tg_promote1((__x))(__x))

// tanh

static float
    _TG_ATTRS
    __tg_tanh(float __x) {return tanhf(__x);}

static double
    _TG_ATTRS
    __tg_tanh(double __x) {return tanh(__x);}

static long double
    _TG_ATTRS
    __tg_tanh(long double __x) {return tanhl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_tanh(float _Complex __x) {return ctanhf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_tanh(double _Complex __x) {return ctanh(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_tanh(long double _Complex __x) {return ctanhl(__x);}

#undef tanh
#define tanh(__x) __tg_tanh(__tg_promote1((__x))(__x))

// exp

static float
    _TG_ATTRS
    __tg_exp(float __x) {return expf(__x);}

static double
    _TG_ATTRS
    __tg_exp(double __x) {return exp(__x);}

static long double
    _TG_ATTRS
    __tg_exp(long double __x) {return expl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_exp(float _Complex __x) {return cexpf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_exp(double _Complex __x) {return cexp(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_exp(long double _Complex __x) {return cexpl(__x);}

#undef exp
#define exp(__x) __tg_exp(__tg_promote1((__x))(__x))

// log

static float
    _TG_ATTRS
    __tg_log(float __x) {return logf(__x);}

static double
    _TG_ATTRS
    __tg_log(double __x) {return log(__x);}

static long double
    _TG_ATTRS
    __tg_log(long double __x) {return logl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_log(float _Complex __x) {return clogf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_log(double _Complex __x) {return clog(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_log(long double _Complex __x) {return clogl(__x);}

#undef log
#define log(__x) __tg_log(__tg_promote1((__x))(__x))

// pow

static float
    _TG_ATTRS
    __tg_pow(float __x, float __y) {return powf(__x, __y);}

static double
    _TG_ATTRS
    __tg_pow(double __x, double __y) {return pow(__x, __y);}

static long double
    _TG_ATTRS
    __tg_pow(long double __x, long double __y) {return powl(__x, __y);}

static float _Complex
    _TG_ATTRS
    __tg_pow(float _Complex __x, float _Complex __y) {return cpowf(__x, __y);}

static double _Complex
    _TG_ATTRS
    __tg_pow(double _Complex __x, double _Complex __y) {return cpow(__x, __y);}

static long double _Complex
    _TG_ATTRS
    __tg_pow(long double _Complex __x, long double _Complex __y)
    {return cpowl(__x, __y);}

#undef pow
#define pow(__x, __y) __tg_pow(__tg_promote2((__x), (__y))(__x), \\
                               __tg_promote2((__x), (__y))(__y))

// sqrt

static float
    _TG_ATTRS
    __tg_sqrt(float __x) {return sqrtf(__x);}

static double
    _TG_ATTRS
    __tg_sqrt(double __x) {return sqrt(__x);}

static long double
    _TG_ATTRS
    __tg_sqrt(long double __x) {return sqrtl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_sqrt(float _Complex __x) {return csqrtf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_sqrt(double _Complex __x) {return csqrt(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_sqrt(long double _Complex __x) {return csqrtl(__x);}

#undef sqrt
#define sqrt(__x) __tg_sqrt(__tg_promote1((__x))(__x))

// fabs

static float
    _TG_ATTRS
    __tg_fabs(float __x) {return fabsf(__x);}

static double
    _TG_ATTRS
    __tg_fabs(double __x) {return fabs(__x);}

static long double
    _TG_ATTRS
    __tg_fabs(long double __x) {return fabsl(__x);}

static float
    _TG_ATTRS
    __tg_fabs(float _Complex __x) {return cabsf(__x);}

static double
    _TG_ATTRS
    __tg_fabs(double _Complex __x) {return cabs(__x);}

static long double
    _TG_ATTRS
    __tg_fabs(long double _Complex __x) {return cabsl(__x);}

#undef fabs
#define fabs(__x) __tg_fabs(__tg_promote1((__x))(__x))

// atan2

static float
    _TG_ATTRS
    __tg_atan2(float __x, float __y) {return atan2f(__x, __y);}

static double
    _TG_ATTRS
    __tg_atan2(double __x, double __y) {return atan2(__x, __y);}

static long double
    _TG_ATTRS
    __tg_atan2(long double __x, long double __y) {return atan2l(__x, __y);}

#undef atan2
#define atan2(__x, __y) __tg_atan2(__tg_promote2((__x), (__y))(__x), \\
                                   __tg_promote2((__x), (__y))(__y))

// cbrt

static float
    _TG_ATTRS
    __tg_cbrt(float __x) {return cbrtf(__x);}

static double
    _TG_ATTRS
    __tg_cbrt(double __x) {return cbrt(__x);}

static long double
    _TG_ATTRS
    __tg_cbrt(long double __x) {return cbrtl(__x);}

#undef cbrt
#define cbrt(__x) __tg_cbrt(__tg_promote1((__x))(__x))

// ceil

static float
    _TG_ATTRS
    __tg_ceil(float __x) {return ceilf(__x);}

static double
    _TG_ATTRS
    __tg_ceil(double __x) {return ceil(__x);}

static long double
    _TG_ATTRS
    __tg_ceil(long double __x) {return ceill(__x);}

#undef ceil
#define ceil(__x) __tg_ceil(__tg_promote1((__x))(__x))

// copysign

static float
    _TG_ATTRS
    __tg_copysign(float __x, float __y) {return copysignf(__x, __y);}

static double
    _TG_ATTRS
    __tg_copysign(double __x, double __y) {return copysign(__x, __y);}

static long double
    _TG_ATTRS
    __tg_copysign(long double __x, long double __y) {return copysignl(__x, __y);}

#undef copysign
#define copysign(__x, __y) __tg_copysign(__tg_promote2((__x), (__y))(__x), \\
                                         __tg_promote2((__x), (__y))(__y))

// erf

static float
    _TG_ATTRS
    __tg_erf(float __x) {return erff(__x);}

static double
    _TG_ATTRS
    __tg_erf(double __x) {return erf(__x);}

static long double
    _TG_ATTRS
    __tg_erf(long double __x) {return erfl(__x);}

#undef erf
#define erf(__x) __tg_erf(__tg_promote1((__x))(__x))

// erfc

static float
    _TG_ATTRS
    __tg_erfc(float __x) {return erfcf(__x);}

static double
    _TG_ATTRS
    __tg_erfc(double __x) {return erfc(__x);}

static long double
    _TG_ATTRS
    __tg_erfc(long double __x) {return erfcl(__x);}

#undef erfc
#define erfc(__x) __tg_erfc(__tg_promote1((__x))(__x))

// exp2

static float
    _TG_ATTRS
    __tg_exp2(float __x) {return exp2f(__x);}

static double
    _TG_ATTRS
    __tg_exp2(double __x) {return exp2(__x);}

static long double
    _TG_ATTRS
    __tg_exp2(long double __x) {return exp2l(__x);}

#undef exp2
#define exp2(__x) __tg_exp2(__tg_promote1((__x))(__x))

// expm1

static float
    _TG_ATTRS
    __tg_expm1(float __x) {return expm1f(__x);}

static double
    _TG_ATTRS
    __tg_expm1(double __x) {return expm1(__x);}

static long double
    _TG_ATTRS
    __tg_expm1(long double __x) {return expm1l(__x);}

#undef expm1
#define expm1(__x) __tg_expm1(__tg_promote1((__x))(__x))

// fdim

static float
    _TG_ATTRS
    __tg_fdim(float __x, float __y) {return fdimf(__x, __y);}

static double
    _TG_ATTRS
    __tg_fdim(double __x, double __y) {return fdim(__x, __y);}

static long double
    _TG_ATTRS
    __tg_fdim(long double __x, long double __y) {return fdiml(__x, __y);}

#undef fdim
#define fdim(__x, __y) __tg_fdim(__tg_promote2((__x), (__y))(__x), \\
                                 __tg_promote2((__x), (__y))(__y))

// floor

static float
    _TG_ATTRS
    __tg_floor(float __x) {return floorf(__x);}

static double
    _TG_ATTRS
    __tg_floor(double __x) {return floor(__x);}

static long double
    _TG_ATTRS
    __tg_floor(long double __x) {return floorl(__x);}

#undef floor
#define floor(__x) __tg_floor(__tg_promote1((__x))(__x))

// fma

static float
    _TG_ATTRS
    __tg_fma(float __x, float __y, float __z)
    {return fmaf(__x, __y, __z);}

static double
    _TG_ATTRS
    __tg_fma(double __x, double __y, double __z)
    {return fma(__x, __y, __z);}

static long double
    _TG_ATTRS
    __tg_fma(long double __x,long double __y, long double __z)
    {return fmal(__x, __y, __z);}

#undef fma
#define fma(__x, __y, __z)                                \\
        __tg_fma(__tg_promote3((__x), (__y), (__z))(__x), \\
                 __tg_promote3((__x), (__y), (__z))(__y), \\
                 __tg_promote3((__x), (__y), (__z))(__z))

// fmax

static float
    _TG_ATTRS
    __tg_fmax(float __x, float __y) {return fmaxf(__x, __y);}

static double
    _TG_ATTRS
    __tg_fmax(double __x, double __y) {return fmax(__x, __y);}

static long double
    _TG_ATTRS
    __tg_fmax(long double __x, long double __y) {return fmaxl(__x, __y);}

#undef fmax
#define fmax(__x, __y) __tg_fmax(__tg_promote2((__x), (__y))(__x), \\
                                 __tg_promote2((__x), (__y))(__y))

// fmin

static float
    _TG_ATTRS
    __tg_fmin(float __x, float __y) {return fminf(__x, __y);}

static double
    _TG_ATTRS
    __tg_fmin(double __x, double __y) {return fmin(__x, __y);}

static long double
    _TG_ATTRS
    __tg_fmin(long double __x, long double __y) {return fminl(__x, __y);}

#undef fmin
#define fmin(__x, __y) __tg_fmin(__tg_promote2((__x), (__y))(__x), \\
                                 __tg_promote2((__x), (__y))(__y))

// fmod

static float
    _TG_ATTRS
    __tg_fmod(float __x, float __y) {return fmodf(__x, __y);}

static double
    _TG_ATTRS
    __tg_fmod(double __x, double __y) {return fmod(__x, __y);}

static long double
    _TG_ATTRS
    __tg_fmod(long double __x, long double __y) {return fmodl(__x, __y);}

#undef fmod
#define fmod(__x, __y) __tg_fmod(__tg_promote2((__x), (__y))(__x), \\
                                 __tg_promote2((__x), (__y))(__y))

// frexp

static float
    _TG_ATTRS
    __tg_frexp(float __x, int* __y) {return frexpf(__x, __y);}

static double
    _TG_ATTRS
    __tg_frexp(double __x, int* __y) {return frexp(__x, __y);}

static long double
    _TG_ATTRS
    __tg_frexp(long double __x, int* __y) {return frexpl(__x, __y);}

#undef frexp
#define frexp(__x, __y) __tg_frexp(__tg_promote1((__x))(__x), __y)

// hypot

static float
    _TG_ATTRS
    __tg_hypot(float __x, float __y) {return hypotf(__x, __y);}

static double
    _TG_ATTRS
    __tg_hypot(double __x, double __y) {return hypot(__x, __y);}

static long double
    _TG_ATTRS
    __tg_hypot(long double __x, long double __y) {return hypotl(__x, __y);}

#undef hypot
#define hypot(__x, __y) __tg_hypot(__tg_promote2((__x), (__y))(__x), \\
                                   __tg_promote2((__x), (__y))(__y))

// ilogb

static int
    _TG_ATTRS
    __tg_ilogb(float __x) {return ilogbf(__x);}

static int
    _TG_ATTRS
    __tg_ilogb(double __x) {return ilogb(__x);}

static int
    _TG_ATTRS
    __tg_ilogb(long double __x) {return ilogbl(__x);}

#undef ilogb
#define ilogb(__x) __tg_ilogb(__tg_promote1((__x))(__x))

// ldexp

static float
    _TG_ATTRS
    __tg_ldexp(float __x, int __y) {return ldexpf(__x, __y);}

static double
    _TG_ATTRS
    __tg_ldexp(double __x, int __y) {return ldexp(__x, __y);}

static long double
    _TG_ATTRS
    __tg_ldexp(long double __x, int __y) {return ldexpl(__x, __y);}

#undef ldexp
#define ldexp(__x, __y) __tg_ldexp(__tg_promote1((__x))(__x), __y)

// lgamma

static float
    _TG_ATTRS
    __tg_lgamma(float __x) {return lgammaf(__x);}

static double
    _TG_ATTRS
    __tg_lgamma(double __x) {return lgamma(__x);}

static long double
    _TG_ATTRS
    __tg_lgamma(long double __x) {return lgammal(__x);}

#undef lgamma
#define lgamma(__x) __tg_lgamma(__tg_promote1((__x))(__x))

// llrint

static long long
    _TG_ATTRS
    __tg_llrint(float __x) {return llrintf(__x);}

static long long
    _TG_ATTRS
    __tg_llrint(double __x) {return llrint(__x);}

static long long
    _TG_ATTRS
    __tg_llrint(long double __x) {return llrintl(__x);}

#undef llrint
#define llrint(__x) __tg_llrint(__tg_promote1((__x))(__x))

// llround

static long long
    _TG_ATTRS
    __tg_llround(float __x) {return llroundf(__x);}

static long long
    _TG_ATTRS
    __tg_llround(double __x) {return llround(__x);}

static long long
    _TG_ATTRS
    __tg_llround(long double __x) {return llroundl(__x);}

#undef llround
#define llround(__x) __tg_llround(__tg_promote1((__x))(__x))

// log10

static float
    _TG_ATTRS
    __tg_log10(float __x) {return log10f(__x);}

static double
    _TG_ATTRS
    __tg_log10(double __x) {return log10(__x);}

static long double
    _TG_ATTRS
    __tg_log10(long double __x) {return log10l(__x);}

#undef log10
#define log10(__x) __tg_log10(__tg_promote1((__x))(__x))

// log1p

static float
    _TG_ATTRS
    __tg_log1p(float __x) {return log1pf(__x);}

static double
    _TG_ATTRS
    __tg_log1p(double __x) {return log1p(__x);}

static long double
    _TG_ATTRS
    __tg_log1p(long double __x) {return log1pl(__x);}

#undef log1p
#define log1p(__x) __tg_log1p(__tg_promote1((__x))(__x))

// log2

static float
    _TG_ATTRS
    __tg_log2(float __x) {return log2f(__x);}

static double
    _TG_ATTRS
    __tg_log2(double __x) {return log2(__x);}

static long double
    _TG_ATTRS
    __tg_log2(long double __x) {return log2l(__x);}

#undef log2
#define log2(__x) __tg_log2(__tg_promote1((__x))(__x))

// logb

static float
    _TG_ATTRS
    __tg_logb(float __x) {return logbf(__x);}

static double
    _TG_ATTRS
    __tg_logb(double __x) {return logb(__x);}

static long double
    _TG_ATTRS
    __tg_logb(long double __x) {return logbl(__x);}

#undef logb
#define logb(__x) __tg_logb(__tg_promote1((__x))(__x))

// lrint

static long
    _TG_ATTRS
    __tg_lrint(float __x) {return lrintf(__x);}

static long
    _TG_ATTRS
    __tg_lrint(double __x) {return lrint(__x);}

static long
    _TG_ATTRS
    __tg_lrint(long double __x) {return lrintl(__x);}

#undef lrint
#define lrint(__x) __tg_lrint(__tg_promote1((__x))(__x))

// lround

static long
    _TG_ATTRS
    __tg_lround(float __x) {return lroundf(__x);}

static long
    _TG_ATTRS
    __tg_lround(double __x) {return lround(__x);}

static long
    _TG_ATTRS
    __tg_lround(long double __x) {return lroundl(__x);}

#undef lround
#define lround(__x) __tg_lround(__tg_promote1((__x))(__x))

// nearbyint

static float
    _TG_ATTRS
    __tg_nearbyint(float __x) {return nearbyintf(__x);}

static double
    _TG_ATTRS
    __tg_nearbyint(double __x) {return nearbyint(__x);}

static long double
    _TG_ATTRS
    __tg_nearbyint(long double __x) {return nearbyintl(__x);}

#undef nearbyint
#define nearbyint(__x) __tg_nearbyint(__tg_promote1((__x))(__x))

// nextafter

static float
    _TG_ATTRS
    __tg_nextafter(float __x, float __y) {return nextafterf(__x, __y);}

static double
    _TG_ATTRS
    __tg_nextafter(double __x, double __y) {return nextafter(__x, __y);}

static long double
    _TG_ATTRS
    __tg_nextafter(long double __x, long double __y) {return nextafterl(__x, __y);}

#undef nextafter
#define nextafter(__x, __y) __tg_nextafter(__tg_promote2((__x), (__y))(__x), \\
                                           __tg_promote2((__x), (__y))(__y))

// nexttoward

static float
    _TG_ATTRS
    __tg_nexttoward(float __x, long double __y) {return nexttowardf(__x, __y);}

static double
    _TG_ATTRS
    __tg_nexttoward(double __x, long double __y) {return nexttoward(__x, __y);}

static long double
    _TG_ATTRS
    __tg_nexttoward(long double __x, long double __y) {return nexttowardl(__x, __y);}

#undef nexttoward
#define nexttoward(__x, __y) __tg_nexttoward(__tg_promote1((__x))(__x), (__y))

// remainder

static float
    _TG_ATTRS
    __tg_remainder(float __x, float __y) {return remainderf(__x, __y);}

static double
    _TG_ATTRS
    __tg_remainder(double __x, double __y) {return remainder(__x, __y);}

static long double
    _TG_ATTRS
    __tg_remainder(long double __x, long double __y) {return remainderl(__x, __y);}

#undef remainder
#define remainder(__x, __y) __tg_remainder(__tg_promote2((__x), (__y))(__x), \\
                                           __tg_promote2((__x), (__y))(__y))

// remquo

static float
    _TG_ATTRS
    __tg_remquo(float __x, float __y, int* __z)
    {return remquof(__x, __y, __z);}

static double
    _TG_ATTRS
    __tg_remquo(double __x, double __y, int* __z)
    {return remquo(__x, __y, __z);}

static long double
    _TG_ATTRS
    __tg_remquo(long double __x,long double __y, int* __z)
    {return remquol(__x, __y, __z);}

#undef remquo
#define remquo(__x, __y, __z)                         \\
        __tg_remquo(__tg_promote2((__x), (__y))(__x), \\
                    __tg_promote2((__x), (__y))(__y), \\
                    (__z))

// rint

static float
    _TG_ATTRS
    __tg_rint(float __x) {return rintf(__x);}

static double
    _TG_ATTRS
    __tg_rint(double __x) {return rint(__x);}

static long double
    _TG_ATTRS
    __tg_rint(long double __x) {return rintl(__x);}

#undef rint
#define rint(__x) __tg_rint(__tg_promote1((__x))(__x))

// round

static float
    _TG_ATTRS
    __tg_round(float __x) {return roundf(__x);}

static double
    _TG_ATTRS
    __tg_round(double __x) {return round(__x);}

static long double
    _TG_ATTRS
    __tg_round(long double __x) {return roundl(__x);}

#undef round
#define round(__x) __tg_round(__tg_promote1((__x))(__x))

// scalbn

static float
    _TG_ATTRS
    __tg_scalbn(float __x, int __y) {return scalbnf(__x, __y);}

static double
    _TG_ATTRS
    __tg_scalbn(double __x, int __y) {return scalbn(__x, __y);}

static long double
    _TG_ATTRS
    __tg_scalbn(long double __x, int __y) {return scalbnl(__x, __y);}

#undef scalbn
#define scalbn(__x, __y) __tg_scalbn(__tg_promote1((__x))(__x), __y)

// scalbln

static float
    _TG_ATTRS
    __tg_scalbln(float __x, long __y) {return scalblnf(__x, __y);}

static double
    _TG_ATTRS
    __tg_scalbln(double __x, long __y) {return scalbln(__x, __y);}

static long double
    _TG_ATTRS
    __tg_scalbln(long double __x, long __y) {return scalblnl(__x, __y);}

#undef scalbln
#define scalbln(__x, __y) __tg_scalbln(__tg_promote1((__x))(__x), __y)

// tgamma

static float
    _TG_ATTRS
    __tg_tgamma(float __x) {return tgammaf(__x);}

static double
    _TG_ATTRS
    __tg_tgamma(double __x) {return tgamma(__x);}

static long double
    _TG_ATTRS
    __tg_tgamma(long double __x) {return tgammal(__x);}

#undef tgamma
#define tgamma(__x) __tg_tgamma(__tg_promote1((__x))(__x))

// trunc

static float
    _TG_ATTRS
    __tg_trunc(float __x) {return truncf(__x);}

static double
    _TG_ATTRS
    __tg_trunc(double __x) {return trunc(__x);}

static long double
    _TG_ATTRS
    __tg_trunc(long double __x) {return truncl(__x);}

#undef trunc
#define trunc(__x) __tg_trunc(__tg_promote1((__x))(__x))

// carg

static float
    _TG_ATTRS
    __tg_carg(float __x) {return atan2f(0.F, __x);}

static double
    _TG_ATTRS
    __tg_carg(double __x) {return atan2(0., __x);}

static long double
    _TG_ATTRS
    __tg_carg(long double __x) {return atan2l(0.L, __x);}

static float
    _TG_ATTRS
    __tg_carg(float _Complex __x) {return cargf(__x);}

static double
    _TG_ATTRS
    __tg_carg(double _Complex __x) {return carg(__x);}

static long double
    _TG_ATTRS
    __tg_carg(long double _Complex __x) {return cargl(__x);}

#undef carg
#define carg(__x) __tg_carg(__tg_promote1((__x))(__x))

// cimag

static float
    _TG_ATTRS
    __tg_cimag(float __x) {return 0;}

static double
    _TG_ATTRS
    __tg_cimag(double __x) {return 0;}

static long double
    _TG_ATTRS
    __tg_cimag(long double __x) {return 0;}

static float
    _TG_ATTRS
    __tg_cimag(float _Complex __x) {return cimagf(__x);}

static double
    _TG_ATTRS
    __tg_cimag(double _Complex __x) {return cimag(__x);}

static long double
    _TG_ATTRS
    __tg_cimag(long double _Complex __x) {return cimagl(__x);}

#undef cimag
#define cimag(__x) __tg_cimag(__tg_promote1((__x))(__x))

// conj

static float _Complex
    _TG_ATTRS
    __tg_conj(float __x) {return __x;}

static double _Complex
    _TG_ATTRS
    __tg_conj(double __x) {return __x;}

static long double _Complex
    _TG_ATTRS
    __tg_conj(long double __x) {return __x;}

static float _Complex
    _TG_ATTRS
    __tg_conj(float _Complex __x) {return conjf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_conj(double _Complex __x) {return conj(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_conj(long double _Complex __x) {return conjl(__x);}

#undef conj
#define conj(__x) __tg_conj(__tg_promote1((__x))(__x))

// cproj

static float _Complex
    _TG_ATTRS
    __tg_cproj(float __x) {return cprojf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_cproj(double __x) {return cproj(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_cproj(long double __x) {return cprojl(__x);}

static float _Complex
    _TG_ATTRS
    __tg_cproj(float _Complex __x) {return cprojf(__x);}

static double _Complex
    _TG_ATTRS
    __tg_cproj(double _Complex __x) {return cproj(__x);}

static long double _Complex
    _TG_ATTRS
    __tg_cproj(long double _Complex __x) {return cprojl(__x);}

#undef cproj
#define cproj(__x) __tg_cproj(__tg_promote1((__x))(__x))

// creal

static float
    _TG_ATTRS
    __tg_creal(float __x) {return __x;}

static double
    _TG_ATTRS
    __tg_creal(double __x) {return __x;}

static long double
    _TG_ATTRS
    __tg_creal(long double __x) {return __x;}

static float
    _TG_ATTRS
    __tg_creal(float _Complex __x) {return crealf(__x);}

static double
    _TG_ATTRS
    __tg_creal(double _Complex __x) {return creal(__x);}

static long double
    _TG_ATTRS
    __tg_creal(long double _Complex __x) {return creall(__x);}

#undef creal
#define creal(__x) __tg_creal(__tg_promote1((__x))(__x))

#undef _TG_ATTRSp
#undef _TG_ATTRS

#endif /* __cplusplus */
#endif /* __has_include_next */
#endif /* __CLANG_TGMATH_H */
`,"unwind.h":`/*===---- unwind.h - Stack unwinding ----------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/* See "Data Definitions for libgcc_s" in the Linux Standard Base.*/

#ifndef __CLANG_UNWIND_H
#define __CLANG_UNWIND_H

#if defined(__APPLE__) && __has_include_next(<unwind.h>)
/* Darwin (from 11.x on) provide an unwind.h. If that's available,
 * use it. libunwind wraps some of its definitions in #ifdef _GNU_SOURCE,
 * so define that around the include.*/
# ifndef _GNU_SOURCE
#  define _SHOULD_UNDEFINE_GNU_SOURCE
#  define _GNU_SOURCE
# endif
// libunwind's unwind.h reflects the current visibility.  However, Mozilla
// builds with -fvisibility=hidden and relies on gcc's unwind.h to reset the
// visibility to default and export its contents.  gcc also allows users to
// override its override by #defining HIDE_EXPORTS (but note, this only obeys
// the user's -fvisibility setting; it doesn't hide any exports on its own).  We
// imitate gcc's header here:
# ifdef HIDE_EXPORTS
#  include_next <unwind.h>
# else
#  pragma GCC visibility push(default)
#  include_next <unwind.h>
#  pragma GCC visibility pop
# endif
# ifdef _SHOULD_UNDEFINE_GNU_SOURCE
#  undef _GNU_SOURCE
#  undef _SHOULD_UNDEFINE_GNU_SOURCE
# endif
#else

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/* It is a bit strange for a header to play with the visibility of the
   symbols it declares, but this matches gcc's behavior and some programs
   depend on it */
#ifndef HIDE_EXPORTS
#pragma GCC visibility push(default)
#endif

typedef uintptr_t _Unwind_Word __attribute__((__mode__(__unwind_word__)));
typedef intptr_t _Unwind_Sword __attribute__((__mode__(__unwind_word__)));
typedef uintptr_t _Unwind_Ptr;
typedef uintptr_t _Unwind_Internal_Ptr;
typedef uint64_t _Unwind_Exception_Class;

typedef intptr_t _sleb128_t;
typedef uintptr_t _uleb128_t;

struct _Unwind_Context;
#if defined(__arm__) && !(defined(__USING_SJLJ_EXCEPTIONS__) || \\
                          defined(__ARM_DWARF_EH__) || defined(__SEH__))
struct _Unwind_Control_Block;
typedef struct _Unwind_Control_Block _Unwind_Control_Block;
#define _Unwind_Exception _Unwind_Control_Block /* Alias */
#else
struct _Unwind_Exception;
typedef struct _Unwind_Exception _Unwind_Exception;
#endif
typedef enum {
  _URC_NO_REASON = 0,
#if defined(__arm__) && !defined(__USING_SJLJ_EXCEPTIONS__) && \\
    !defined(__ARM_DWARF_EH__) && !defined(__SEH__)
  _URC_OK = 0, /* used by ARM EHABI */
#endif
  _URC_FOREIGN_EXCEPTION_CAUGHT = 1,

  _URC_FATAL_PHASE2_ERROR = 2,
  _URC_FATAL_PHASE1_ERROR = 3,
  _URC_NORMAL_STOP = 4,

  _URC_END_OF_STACK = 5,
  _URC_HANDLER_FOUND = 6,
  _URC_INSTALL_CONTEXT = 7,
  _URC_CONTINUE_UNWIND = 8,
#if defined(__arm__) && !defined(__USING_SJLJ_EXCEPTIONS__) && \\
    !defined(__ARM_DWARF_EH__) && !defined(__SEH__)
  _URC_FAILURE = 9 /* used by ARM EHABI */
#endif
} _Unwind_Reason_Code;

typedef enum {
  _UA_SEARCH_PHASE = 1,
  _UA_CLEANUP_PHASE = 2,

  _UA_HANDLER_FRAME = 4,
  _UA_FORCE_UNWIND = 8,
  _UA_END_OF_STACK = 16 /* gcc extension to C++ ABI */
} _Unwind_Action;

typedef void (*_Unwind_Exception_Cleanup_Fn)(_Unwind_Reason_Code,
                                             _Unwind_Exception *);

#if defined(__arm__) && !(defined(__USING_SJLJ_EXCEPTIONS__) || \\
                          defined(__ARM_DWARF_EH__) || defined(__SEH__))
typedef struct _Unwind_Control_Block _Unwind_Control_Block;
typedef uint32_t _Unwind_EHT_Header;

struct _Unwind_Control_Block {
  uint64_t exception_class;
  void (*exception_cleanup)(_Unwind_Reason_Code, _Unwind_Control_Block *);
  /* unwinder cache (private fields for the unwinder's use) */
  struct {
    uint32_t reserved1; /* forced unwind stop function, 0 if not forced */
    uint32_t reserved2; /* personality routine */
    uint32_t reserved3; /* callsite */
    uint32_t reserved4; /* forced unwind stop argument */
    uint32_t reserved5;
  } unwinder_cache;
  /* propagation barrier cache (valid after phase 1) */
  struct {
    uint32_t sp;
    uint32_t bitpattern[5];
  } barrier_cache;
  /* cleanup cache (preserved over cleanup) */
  struct {
    uint32_t bitpattern[4];
  } cleanup_cache;
  /* personality cache (for personality's benefit) */
  struct {
    uint32_t fnstart;         /* function start address */
    _Unwind_EHT_Header *ehtp; /* pointer to EHT entry header word */
    uint32_t additional;      /* additional data */
    uint32_t reserved1;
  } pr_cache;
  long long int : 0; /* force alignment of next item to 8-byte boundary */
} __attribute__((__aligned__(8)));
#else
struct _Unwind_Exception {
  _Unwind_Exception_Class exception_class;
  _Unwind_Exception_Cleanup_Fn exception_cleanup;
#if !defined (__USING_SJLJ_EXCEPTIONS__) && defined (__SEH__)
  _Unwind_Word private_[6];
#else
  _Unwind_Word private_1;
  _Unwind_Word private_2;
#endif
  /* The Itanium ABI requires that _Unwind_Exception objects are "double-word
   * aligned".  GCC has interpreted this to mean "use the maximum useful
   * alignment for the target"; so do we. */
} __attribute__((__aligned__));
#endif

typedef _Unwind_Reason_Code (*_Unwind_Stop_Fn)(int, _Unwind_Action,
                                               _Unwind_Exception_Class,
                                               _Unwind_Exception *,
                                               struct _Unwind_Context *,
                                               void *);

typedef _Unwind_Reason_Code (*_Unwind_Personality_Fn)(int, _Unwind_Action,
                                                      _Unwind_Exception_Class,
                                                      _Unwind_Exception *,
                                                      struct _Unwind_Context *);
typedef _Unwind_Personality_Fn __personality_routine;

typedef _Unwind_Reason_Code (*_Unwind_Trace_Fn)(struct _Unwind_Context *,
                                                void *);

#if defined(__arm__) && !(defined(__USING_SJLJ_EXCEPTIONS__) ||                \\
                          defined(__ARM_DWARF_EH__) || defined(__SEH__))
typedef enum {
  _UVRSC_CORE = 0,        /* integer register */
  _UVRSC_VFP = 1,         /* vfp */
  _UVRSC_WMMXD = 3,       /* Intel WMMX data register */
  _UVRSC_WMMXC = 4,       /* Intel WMMX control register */
  _UVRSC_PSEUDO = 5       /* Special purpose pseudo register */
} _Unwind_VRS_RegClass;

typedef enum {
  _UVRSD_UINT32 = 0,
  _UVRSD_VFPX = 1,
  _UVRSD_UINT64 = 3,
  _UVRSD_FLOAT = 4,
  _UVRSD_DOUBLE = 5
} _Unwind_VRS_DataRepresentation;

typedef enum {
  _UVRSR_OK = 0,
  _UVRSR_NOT_IMPLEMENTED = 1,
  _UVRSR_FAILED = 2
} _Unwind_VRS_Result;

typedef uint32_t _Unwind_State;
#define _US_VIRTUAL_UNWIND_FRAME  ((_Unwind_State)0)
#define _US_UNWIND_FRAME_STARTING ((_Unwind_State)1)
#define _US_UNWIND_FRAME_RESUME   ((_Unwind_State)2)
#define _US_ACTION_MASK           ((_Unwind_State)3)
#define _US_FORCE_UNWIND          ((_Unwind_State)8)

_Unwind_VRS_Result _Unwind_VRS_Get(struct _Unwind_Context *__context,
  _Unwind_VRS_RegClass __regclass,
  uint32_t __regno,
  _Unwind_VRS_DataRepresentation __representation,
  void *__valuep);

_Unwind_VRS_Result _Unwind_VRS_Set(struct _Unwind_Context *__context,
  _Unwind_VRS_RegClass __regclass,
  uint32_t __regno,
  _Unwind_VRS_DataRepresentation __representation,
  void *__valuep);

static __inline__
_Unwind_Word _Unwind_GetGR(struct _Unwind_Context *__context, int __index) {
  _Unwind_Word __value;
  _Unwind_VRS_Get(__context, _UVRSC_CORE, __index, _UVRSD_UINT32, &__value);
  return __value;
}

static __inline__
void _Unwind_SetGR(struct _Unwind_Context *__context, int __index,
                   _Unwind_Word __value) {
  _Unwind_VRS_Set(__context, _UVRSC_CORE, __index, _UVRSD_UINT32, &__value);
}

static __inline__
_Unwind_Word _Unwind_GetIP(struct _Unwind_Context *__context) {
  _Unwind_Word __ip = _Unwind_GetGR(__context, 15);
  return __ip & ~(_Unwind_Word)(0x1); /* Remove thumb mode bit. */
}

static __inline__
void _Unwind_SetIP(struct _Unwind_Context *__context, _Unwind_Word __value) {
  _Unwind_Word __thumb_mode_bit = _Unwind_GetGR(__context, 15) & 0x1;
  _Unwind_SetGR(__context, 15, __value | __thumb_mode_bit);
}
#else
_Unwind_Word _Unwind_GetGR(struct _Unwind_Context *, int);
void _Unwind_SetGR(struct _Unwind_Context *, int, _Unwind_Word);

_Unwind_Word _Unwind_GetIP(struct _Unwind_Context *);
void _Unwind_SetIP(struct _Unwind_Context *, _Unwind_Word);
#endif


_Unwind_Word _Unwind_GetIPInfo(struct _Unwind_Context *, int *);

_Unwind_Word _Unwind_GetCFA(struct _Unwind_Context *);

_Unwind_Word _Unwind_GetBSP(struct _Unwind_Context *);

void *_Unwind_GetLanguageSpecificData(struct _Unwind_Context *);

_Unwind_Ptr _Unwind_GetRegionStart(struct _Unwind_Context *);

/* DWARF EH functions; currently not available on Darwin/ARM */
#if !defined(__APPLE__) || !defined(__arm__)
_Unwind_Reason_Code _Unwind_RaiseException(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_ForcedUnwind(_Unwind_Exception *, _Unwind_Stop_Fn,
                                         void *);
void _Unwind_DeleteException(_Unwind_Exception *);
void _Unwind_Resume(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_Resume_or_Rethrow(_Unwind_Exception *);

#endif

_Unwind_Reason_Code _Unwind_Backtrace(_Unwind_Trace_Fn, void *);

/* setjmp(3)/longjmp(3) stuff */
typedef struct SjLj_Function_Context *_Unwind_FunctionContext_t;

void _Unwind_SjLj_Register(_Unwind_FunctionContext_t);
void _Unwind_SjLj_Unregister(_Unwind_FunctionContext_t);
_Unwind_Reason_Code _Unwind_SjLj_RaiseException(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_SjLj_ForcedUnwind(_Unwind_Exception *,
                                              _Unwind_Stop_Fn, void *);
void _Unwind_SjLj_Resume(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_SjLj_Resume_or_Rethrow(_Unwind_Exception *);

void *_Unwind_FindEnclosingFunction(void *);

#ifdef __APPLE__

_Unwind_Ptr _Unwind_GetDataRelBase(struct _Unwind_Context *)
    __attribute__((__unavailable__));
_Unwind_Ptr _Unwind_GetTextRelBase(struct _Unwind_Context *)
    __attribute__((__unavailable__));

/* Darwin-specific functions */
void __register_frame(const void *);
void __deregister_frame(const void *);

struct dwarf_eh_bases {
  uintptr_t tbase;
  uintptr_t dbase;
  uintptr_t func;
};
void *_Unwind_Find_FDE(const void *, struct dwarf_eh_bases *);

void __register_frame_info_bases(const void *, void *, void *, void *)
  __attribute__((__unavailable__));
void __register_frame_info(const void *, void *) __attribute__((__unavailable__));
void __register_frame_info_table_bases(const void *, void*, void *, void *)
  __attribute__((__unavailable__));
void __register_frame_info_table(const void *, void *)
  __attribute__((__unavailable__));
void __register_frame_table(const void *) __attribute__((__unavailable__));
void __deregister_frame_info(const void *) __attribute__((__unavailable__));
void __deregister_frame_info_bases(const void *)__attribute__((__unavailable__));

#else

_Unwind_Ptr _Unwind_GetDataRelBase(struct _Unwind_Context *);
_Unwind_Ptr _Unwind_GetTextRelBase(struct _Unwind_Context *);

#endif


#ifndef HIDE_EXPORTS
#pragma GCC visibility pop
#endif

#ifdef __cplusplus
}
#endif

#endif

#endif /* __CLANG_UNWIND_H */
`,"varargs.h":`/*===---- varargs.h - Variable argument handling -------------------------------------===
*
* Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
* See https://llvm.org/LICENSE.txt for license information.
* SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
*
*===-----------------------------------------------------------------------===
*/
#ifndef __VARARGS_H
#define __VARARGS_H
#if defined(__MVS__) && __has_include_next(<varargs.h>)
#include_next <varargs.h>
#else
#error "Please use <stdarg.h> instead of <varargs.h>"
#endif /* __MVS__ */
#endif
`});var vi=Object.freeze({name:"clang",version:"22.1.8",revision:"ca7933e47d3a3451d81e72ac174dcb5aa28b59d1"}),Io="/lib/clang/22";function gr(e,_,n){if(_?.name!==vi.name||_.version!==vi.version||_.revision!==vi.revision||n!==Io)return!1;let t=new TextDecoder("utf-8",{fatal:!0}),a=[];for(let[r,s]of Object.entries(xr)){let o=`${n}/include/${r}`;try{let l=e.readFile(o);if(l!==null){if(t.decode(l)!==s)throw new Error(`Clang ${_.version} resource header differs from its pinned source: ${r}`)}else a.push([o,s])}catch(l){throw new Error(`Unable to inspect Clang ${_.version} resource header ${r}: ${l instanceof Error?l.message:String(l)}`,{cause:l})}}if(a.length)try{e.mkdirTree(`${n}/include`)}catch(r){throw new Error(`Unable to prepare Clang ${_.version} resource header directory: ${r instanceof Error?r.message:String(r)}`,{cause:r})}let i=new TextEncoder;for(let[r,s]of a)try{e.writeFile(r,i.encode(s))}catch(o){throw new Error(`Unable to install Clang ${_.version} resource header ${r.slice(r.lastIndexOf("/")+1)}: ${o instanceof Error?o.message:String(o)}`,{cause:o})}return!0}var Su=Object.freeze({name:"emscripten",version:"6.0.0",revision:"afa15e0c56d1292e073c2c91bafc1d5e0cdf0dd3"}),Iu=Object.freeze({name:"clang",version:"22.1.8",revision:"ca7933e47d3a3451d81e72ac174dcb5aa28b59d1"}),wr=Object.freeze(["-D__SSE__=1","-D__SSE2__=1","-D__SSE3__=1","-D__SSSE3__=1","-D__SSE4_1__=1","-D__SSE4_2__=1","-D__AVX__=1","-D__AVX2__=1"]),yr=Object.freeze({"immintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_immintrin_h__
#define __emscripten_immintrin_h__

#ifdef __SSE__
#include <xmmintrin.h>
#endif

#ifdef __SSE2__
#include <emmintrin.h>
#endif

#ifdef __SSE3__
#include <pmmintrin.h>
#endif

#ifdef __SSSE3__
#include <tmmintrin.h>
#endif

#ifdef __SSE4_1__
#include <smmintrin.h>
#endif

#ifdef __SSE4_2__
#include <nmmintrin.h>
#endif

#ifdef __AVX__
#include <avxintrin.h>
#endif

#ifdef __AVX2__
#include <avx2intrin.h>
#endif

#endif /* __emscripten_immintrin_h__ */
`,"xmmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_xmmintrin_h__
#define __emscripten_xmmintrin_h__

#include <wasm_simd128.h>

#include <limits.h>
#include <math.h>
#include <string.h>

#ifndef __SSE__
#error "SSE instruction set not enabled"
#endif

#ifdef WASM_SIMD_COMPAT_SLOW
#define DIAGNOSE_SLOW diagnose_if(1, "Instruction emulated via slow path.", "warning")
#else
#define DIAGNOSE_SLOW
#endif

// Emscripten SIMD support doesn't support MMX/float32x2/__m64.
// However, we support loading and storing 2-vectors, so
// recognize the type at least.
typedef float __m64 __attribute__((__vector_size__(8), __aligned__(8)));
typedef __f32x4 __m128;
typedef v128_t __m128i;

#define __f32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)                   \\
  ((v128_t)(__builtin_shufflevector((__f32x4)(__a), (__f32x4)(__b), __c0,   \\
                                    __c1, __c2, __c3)))

// This is defined as a macro because __builtin_shufflevector requires its
// mask argument to be a compile-time constant.
#define _mm_shuffle_ps(__a, __b, __mask) __extension__ ({ \\
  ((__m128)__f32x4_shuffle(__a, __b, \\
                           (((__mask) >> 0) & 0x3) + 0, \\
                           (((__mask) >> 2) & 0x3) + 0, \\
                           (((__mask) >> 4) & 0x3) + 4, \\
                           (((__mask) >> 6) & 0x3) + 4)); })

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_set_ps(float __z, float __y, float __x, float __w)
{
  return (__m128)wasm_f32x4_make(__w, __x, __y, __z);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_setr_ps(float __z, float __y, float __x, float __w)
{
  return (__m128)wasm_f32x4_make(__z, __y, __x, __w);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_set_ss(float __w)
{
  return (__m128)wasm_f32x4_make(__w, 0, 0, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_set_ps1(float __w)
{
  return (__m128)wasm_f32x4_splat(__w);
}

#define _mm_set1_ps _mm_set_ps1

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_setzero_ps(void)
{
  return (__m128)wasm_f32x4_const(0.f, 0.f, 0.f, 0.f);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_load_ps(const float *__p)
{
  return *(__m128*)__p;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_loadl_pi(__m128 __a, const void /*__m64*/ *__p)
{
  return (__m128)wasm_v128_load64_lane(__p, (v128_t)__a, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_loadh_pi(__m128 __a, const void /*__m64*/ *__p)
{
  return (__m128)wasm_v128_load64_lane(__p, (v128_t)__a, 1);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_loadr_ps(const float *__p)
{
  __m128 __v = _mm_load_ps(__p);
  return (__m128)__f32x4_shuffle(__v, __v, 3, 2, 1, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_loadu_ps(const float *__p)
{
  return (__m128)wasm_v128_load(__p);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_load_ps1(const float *__p)
{
  return (__m128)wasm_v32x4_load_splat(__p);
}
#define _mm_load1_ps _mm_load_ps1

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_load_ss(const float *__p)
{
  return (__m128)wasm_v128_load32_zero(__p);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_storel_pi(__m64 *__p, __m128 __a)
{
  wasm_v128_store64_lane((void*)__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_storeh_pi(__m64 *__p, __m128 __a)
{
  wasm_v128_store64_lane((void*)__p, (v128_t)__a, 1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_ps(float *__p, __m128 __a)
{
  *(__m128 *)__p = __a;
}
// No NTA cache hint available.
#define _mm_stream_ps _mm_store_ps

#define _MM_HINT_T0 3
#define _MM_HINT_T1 2
#define _MM_HINT_T2 1
#define _MM_HINT_NTA 0
// No prefetch available, dummy it out.
static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_prefetch(const void *__p, int __i)
{
  ((void)__p);
  ((void)__i);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_sfence(void)
{
  // Wasm/SharedArrayBuffer memory model is sequentially consistent.
  // Perhaps a future version of the spec can provide a related fence.
  __sync_synchronize();
}

#define _MM_SHUFFLE(w, z, y, x) (((w) << 6) | ((z) << 4) | ((y) << 2) | (x))

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storer_ps(float *__p, __m128 __a)
{
  _mm_store_ps(__p, _mm_shuffle_ps(__a, __a, _MM_SHUFFLE(0, 1, 2, 3)));
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_ps1(float *__p, __m128 __a)
{
  _mm_store_ps(__p, _mm_shuffle_ps(__a, __a, _MM_SHUFFLE(0, 0, 0, 0)));
}
#define _mm_store1_ps _mm_store_ps1

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_ss(float *__p, __m128 __a)
{
  wasm_v128_store32_lane((void*)__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_ps(float *__p, __m128 __a)
{
  struct __unaligned {
    __m128 __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __unaligned *)__p)->__v = __a;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_movemask_ps(__m128 __a)
{
  return (int)wasm_i32x4_bitmask((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_move_ss(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 4, 1, 2, 3);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_add_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_add_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_add_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sub_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sub_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_sub_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_mul_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_mul((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_mul_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_mul_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_div_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_div((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_div_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_div_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_min_ps(__m128 __a, __m128 __b)
{
//  return (__m128)wasm_f32x4_pmin((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs
  return (__m128)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f32x4_lt((v128_t)__a, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_min_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_min_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_max_ps(__m128 __a, __m128 __b)
{
//  return (__m128)wasm_f32x4_pmax((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs
  return (__m128)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f32x4_gt((v128_t)__a, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_max_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_max_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_rcp_ps(__m128 __a)
{
    return (__m128)wasm_f32x4_div((v128_t)_mm_set1_ps(1.0f), (v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_rcp_ss(__m128 __a)
{
  return _mm_move_ss(__a, _mm_rcp_ps(__a));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sqrt_ps(__m128 __a)
{
  return (__m128)wasm_f32x4_sqrt((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sqrt_ss(__m128 __a)
{
  return _mm_move_ss(__a, _mm_sqrt_ps(__a));
}

#define _mm_rsqrt_ps(__a) _mm_rcp_ps(_mm_sqrt_ps((__a)))

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_rsqrt_ss(__m128 __a)
{
  return _mm_move_ss(__a, _mm_rsqrt_ps(__a));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 2, 6, 3, 7);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 0, 4, 1, 5);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_movehl_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 6, 7, 2, 3);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_movelh_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 0, 1, 4, 5);
}

#define _MM_TRANSPOSE4_PS(row0, row1, row2, row3) \\
  do { \\
    __m128 __row0 = (row0); \\
    __m128 __row1 = (row1); \\
    __m128 __row2 = (row2); \\
    __m128 __row3 = (row3); \\
    __m128 __tmp0 = _mm_unpacklo_ps(__row0, __row1); \\
    __m128 __tmp1 = _mm_unpackhi_ps(__row0, __row1); \\
    __m128 __tmp2 = _mm_unpacklo_ps(__row2, __row3); \\
    __m128 __tmp3 = _mm_unpackhi_ps(__row2, __row3); \\
    (row0) = _mm_movelh_ps(__tmp0, __tmp2); \\
    (row1) = _mm_movehl_ps(__tmp2, __tmp0); \\
    (row2) = _mm_movelh_ps(__tmp1, __tmp3); \\
    (row3) = _mm_movehl_ps(__tmp3, __tmp1); \\
  } while (0)

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmplt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmple_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_le((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmple_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmple_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpeq_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpge_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_ge((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpge_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpge_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpgt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpord_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_and(wasm_f32x4_eq((v128_t)__a, (v128_t)__a),
                               wasm_f32x4_eq((v128_t)__b, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpord_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpord_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpunord_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_or(wasm_f32x4_ne((v128_t)__a, (v128_t)__a),
                              wasm_f32x4_ne((v128_t)__b, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpunord_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpunord_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_and_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_and((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_andnot_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_andnot((v128_t)__b, (v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_or_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_or((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_xor_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_xor((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpneq_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_ne((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpneq_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpneq_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnge_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmpge_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnge_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpnge_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpngt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmpgt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpngt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpngt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnle_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmple_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnle_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpnle_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnlt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmplt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnlt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpnlt_ps(__a, __b));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comieq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) == wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comige_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) >= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comigt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) > wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comile_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) <= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comilt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) < wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comineq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) != wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomieq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) == wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomige_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) >= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomigt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) > wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomile_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) <= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomilt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) < wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomineq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) != wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvtsi32_ss(__m128 __a, int __b)
{
  __f32x4 __v = (__f32x4)__a;
  __v[0] = (float)__b;
  return (__m128)__v;
}
#define _mm_cvt_si2ss _mm_cvtsi32_ss

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cvtss_si32(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  if (e < 2147483648.0f && e >= -2147483648.0f && (lrint(e) != 0 || fabsf(e) < 2.f))
    return lrint(e);
  else
    return (int)0x80000000;
}
#define _mm_cvt_ss2si _mm_cvtss_si32

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cvttss_si32(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  if (e < 2147483648.0f && e >= -2147483648.0f && (lrint(e) != 0 || fabsf(e) < 2.f))
    return (int)e;
  else
    return (int)0x80000000;
}
#define _mm_cvtt_ss2si _mm_cvttss_si32

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvtsi64_ss(__m128 __a, long long __b)
{
  __f32x4 __v = (__f32x4)__a;
  __v[0] = (float)__b;
  return (__m128)__v;
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvtss_si64(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  long long x = llrintf(e);
  if (e <= LLONG_MAX && e >= LLONG_MIN && (x != 0 || fabsf(e) < 2.f))
    return x;
  else
    return 0x8000000000000000LL;
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvttss_si64(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  long long x = llrintf(e);
  if (e <= LLONG_MAX && e >= LLONG_MIN && (x != 0 || fabsf(e) < 2.f))
    return (long long)e;
  else
    return 0x8000000000000000LL;
}

static __inline__ float __attribute__((__always_inline__, __nodebug__))
_mm_cvtss_f32(__m128 __a)
{
  return (float)((__f32x4)__a)[0];
}

#define _mm_malloc(__size, __align) memalign((__align), (__size))
#define _mm_free free

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_undefined()
{
  __m128 val;
  return val;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_undefined_ps()
{
  __m128 val;
  return val;
}

#define _MM_EXCEPT_MASK       0x003f
#define _MM_EXCEPT_INVALID    0x0001
#define _MM_EXCEPT_DENORM     0x0002
#define _MM_EXCEPT_DIV_ZERO   0x0004
#define _MM_EXCEPT_OVERFLOW   0x0008
#define _MM_EXCEPT_UNDERFLOW  0x0010
#define _MM_EXCEPT_INEXACT    0x0020

#define _MM_MASK_MASK         0x1f80
#define _MM_MASK_INVALID      0x0080
#define _MM_MASK_DENORM       0x0100
#define _MM_MASK_DIV_ZERO     0x0200
#define _MM_MASK_OVERFLOW     0x0400
#define _MM_MASK_UNDERFLOW    0x0800
#define _MM_MASK_INEXACT      0x1000

#define _MM_ROUND_MASK        0x6000
#define _MM_ROUND_NEAREST     0x0000
#define _MM_ROUND_DOWN        0x2000
#define _MM_ROUND_UP          0x4000
#define _MM_ROUND_TOWARD_ZERO 0x6000

#define _MM_FLUSH_ZERO_MASK   0x8000
#define _MM_FLUSH_ZERO_ON     0x8000
#define _MM_FLUSH_ZERO_OFF    0x0000

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_getcsr()
{
  return _MM_MASK_INEXACT | _MM_MASK_DENORM | _MM_MASK_DIV_ZERO | _MM_MASK_OVERFLOW | _MM_MASK_UNDERFLOW | _MM_MASK_INVALID
    | _MM_ROUND_NEAREST | _MM_FLUSH_ZERO_OFF;
}

#define _MM_GET_EXCEPTION_STATE() (_mm_getcsr() & _MM_EXCEPT_MASK)
#define _MM_GET_EXCEPTION_MASK() (_mm_getcsr() & _MM_MASK_MASK)
#define _MM_GET_ROUNDING_MODE() (_mm_getcsr() & _MM_ROUND_MASK)
#define _MM_GET_FLUSH_ZERO_MODE() (_mm_getcsr() & _MM_FLUSH_ZERO_MASK)

// Unavailable functions:
// void _MM_SET_EXCEPTION_STATE(unsigned int __a);
// void _MM_SET_EXCEPTION_MASK(unsigned int __a);
// void _MM_GET_ROUNDING_MODE(unsigned int __a);
// void _MM_GET_FLUSH_ZERO_MODE(unsigned int __a);

#endif /* __emscripten_xmmintrin_h__ */
`,"emmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_emmintrin_h__
#define __emscripten_emmintrin_h__

#ifndef __SSE2__
#error "SSE2 instruction set not enabled"
#endif

#include <xmmintrin.h>

// Alias different (functionally) equivalent intrinsics.
#define _mm_set_epi64x _mm_set_epi64
#define _mm_cvtsd_si64x _mm_cvtsd_si64
#define _mm_cvtsi128_si64x _mm_cvtsi128_si64
#define _mm_cvtsi64x_sd _mm_cvtsi64_sd
#define _mm_cvtsi64x_si128 _mm_cvtsi64_si128
#define _mm_cvttsd_si64x _mm_cvttsd_si64
#define _mm_store_pd1 _mm_store1_pd

typedef __f64x2 __m128d;

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_move_sd(__m128d __a, __m128d __b)
{
  return (__m128d){ __b[0], __a[1] };
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_add_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_add_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_add_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_sub_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_sub_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_sub_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_mul_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_mul((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_mul_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_mul_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_div_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_div((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_div_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_div_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_sqrt_pd(__m128d __a)
{
  return (__m128d)wasm_f64x2_sqrt((v128_t)__a);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_sqrt_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_sqrt_pd(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_min_pd(__m128d __a, __m128d __b)
{
//  return (__m128d)wasm_f32x4_pmin((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs
  return (__m128d)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f64x2_lt((v128_t)__a, (v128_t)__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_min_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_min_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_max_pd(__m128d __a, __m128d __b)
{
//  return (__m128)wasm_f32x4_pmax((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs
  return (__m128d)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f64x2_gt((v128_t)__a, (v128_t)__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_max_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_max_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_and_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_and((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_andnot_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_andnot((v128_t)__b, (v128_t)__a);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_or_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_or((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_xor_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_xor((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmple_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_le((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpge_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_ge((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpord_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_and(wasm_f64x2_eq((v128_t)__a, (v128_t)__a),
                                wasm_f64x2_eq((v128_t)__b, (v128_t)__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpunord_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_or(wasm_f64x2_ne((v128_t)__a, (v128_t)__a),
                               wasm_f64x2_ne((v128_t)__b, (v128_t)__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpneq_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_f64x2_ne((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnlt_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_not((v128_t)_mm_cmplt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnle_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_not((v128_t)_mm_cmple_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpngt_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_not((v128_t)_mm_cmpgt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnge_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_v128_not((v128_t)_mm_cmpge_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpeq_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmplt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmple_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmple_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpgt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpge_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpge_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpord_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpord_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpunord_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpunord_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpneq_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpneq_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnlt_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpnlt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnle_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpnle_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpngt_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpngt_pd(__a, __b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cmpnge_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_cmpnge_pd(__a, __b));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comieq_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) == wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comilt_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) < wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comile_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) <= wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comigt_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) > wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comige_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) >= wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_comineq_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) != wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomieq_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) == wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomilt_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) < wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomile_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) <= wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomigt_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) > wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomige_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) >= wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_ucomineq_sd(__m128d __a, __m128d __b)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0) != wasm_f64x2_extract_lane((v128_t)__b, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cvtpd_ps(__m128d __a)
{
  return (__m128)wasm_f32x4_demote_f64x2_zero((v128_t)__a);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cvtps_pd(__m128 __a)
{
  return (__m128d)wasm_f64x2_promote_low_f32x4((v128_t)__a);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi32_pd(__m128i __a)
{
  return (__m128d)wasm_f64x2_convert_low_i32x4((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtpd_epi32(__m128d __a)
{
  // TODO: OPTIMIZE!
  int m[2];
  for(int i = 0; i < 2; ++i)
  {
    double e = __a[i];
    int x = lrint(e);
    if (e <= INT_MAX && e >= INT_MIN && (x != 0 || fabs(e) < 2.0))
      m[i] = x;
    else
      m[i] = (int)0x80000000;
  }
  return wasm_i32x4_make(m[0], m[1], 0, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_cvtsd_si32(__m128d __a)
{
  // TODO: OPTIMIZE!
  double e = __a[0];
  int x = lrint(e);
  if (e <= INT_MAX && e >= INT_MIN && (x != 0 || fabs(e) < 2.0))
    return x;
  else
    return (int)0x80000000;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cvtsd_ss(__m128 __a, __m128d __b)
{
  __a[0] = __b[0];
  return __a;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi32_sd(__m128d __a, int __b)
{
  __a[0] = __b;
  return __a;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cvtss_sd(__m128d __a, __m128 __b)
{
  __a[0] = __b[0];
  return __a;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvttpd_epi32(__m128d __a)
{
  // TODO: OPTIMIZE!
  int m[2];
  for(int i = 0; i < 2; ++i)
  {
    double elem = __a[i];
    if (elem < 2147483648.0 && elem >= -2147483648.0 && (lrint(elem) != 0 || fabs(elem) < 2.0))
      // Use the trapping instruction here since we have explicit bounds checks
      // above.
      m[i] = __builtin_wasm_trunc_s_i32_f64(elem);
    else
      m[i] = (int)0x80000000;
  }
  return wasm_i32x4_make(m[0], m[1], 0, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_cvttsd_si32(__m128d __a)
{
  // TODO: OPTIMIZE!
  double elem = __a[0];
  if (elem < 2147483648.0 && elem >= -2147483648.0 && (lrint(elem) != 0 || fabs(elem) < 2.0))
    // Use the trapping instruction here since we have explicit bounds checks
    // above.
    return __builtin_wasm_trunc_s_i32_f64(elem);
  else
    return (int)0x80000000;
}

static __inline__ double __attribute__((__always_inline__, __nodebug__))
_mm_cvtsd_f64(__m128d __a)
{
  return wasm_f64x2_extract_lane((v128_t)__a, 0);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_load_pd(double const *__dp)
{
  return *(__m128d*)__dp;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_load1_pd(double const *__dp)
{
  return (__m128d)wasm_v64x2_load_splat(__dp);
}

#define        _mm_load_pd1(dp)        _mm_load1_pd(dp)

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_loadr_pd(double const *__p)
{
  __m128d __u = *(__m128d*)__p; // aligned load
  return (__m128d)wasm_i64x2_shuffle((v128_t)__u, (v128_t)__u, 1, 0);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_loadu_pd(double const *__dp)
{
  struct __loadu_pd {
    __m128d __v;
  } __attribute__((__packed__, __may_alias__));
  return ((struct __loadu_pd*)__dp)->__v;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_load_sd(double const *__p)
{
  return (__m128d)wasm_v128_load64_zero((const void*)__p);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_loadh_pd(__m128d __a, double const *__dp)
{
  return (__m128d)wasm_v128_load64_lane((const void*)__dp, (v128_t)__a, 1);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_loadl_pd(__m128d __a, double const *__dp)
{
  return (__m128d)wasm_v128_load64_lane((const void*)__dp, (v128_t)__a, 0);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_set_sd(double __w)
{
  return (__m128d)wasm_f64x2_make(__w, 0);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_set1_pd(double __w)
{
  return (__m128d)wasm_f64x2_splat(__w);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_set_pd(double __c1, double __c0)
{
  return (__m128d)wasm_f64x2_make(__c0, __c1);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_setr_pd(double __c0, double __c1)
{
  return (__m128d)wasm_f64x2_make(__c0, __c1);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_setzero_pd(void)
{
  return (__m128d)wasm_f64x2_const(0.0, 0.0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_sd(double *__dp, __m128d __a)
{
  wasm_v128_store64_lane((void*)__dp, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store1_pd(double *__dp, __m128d __a)
{
  struct __mm_store1_pd_struct {
    double __u[2];
  } __attribute__((__packed__, __may_alias__));
  ((struct __mm_store1_pd_struct*)__dp)->__u[0] = __a[0];
  ((struct __mm_store1_pd_struct*)__dp)->__u[1] = __a[0];
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_pd(double *__dp, __m128d __a)
{
  *(__m128d *)__dp = __a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_pd(double *__dp, __m128d __a)
{
  struct __unaligned {
    __m128d __v;
  } __attribute__((__packed__, __may_alias__));

  ((struct __unaligned *)__dp)->__v = __a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storer_pd(double *__p, __m128d __a)
{
  *(__m128d *)__p = (__m128d)wasm_i64x2_shuffle((v128_t)__a, (v128_t)__a, 1, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeh_pd(double *__dp, __m128d __a)
{
  wasm_v128_store64_lane((void*)__dp, (v128_t)__a, 1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storel_pd(double *__dp, __m128d __a)
{
  wasm_v128_store64_lane((void*)__dp, (v128_t)__a, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_add_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_add_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_add_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_add_epi64(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_adds_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_add_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_adds_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_add_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_adds_epu8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u8x16_add_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_adds_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_add_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_avg_epu8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u8x16_avgr((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_avg_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_avgr((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_madd_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_dot_i16x8((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_max((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epu8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u8x16_max((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_min((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epu8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u8x16_min((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mulhi_epi16(__m128i __a, __m128i __b)
{
  const v128_t lo = wasm_i32x4_extmul_low_i16x8((v128_t)__a, (v128_t)__b);
  const v128_t hi = wasm_i32x4_extmul_high_i16x8((v128_t)__a, (v128_t)__b);
  return (__m128i)wasm_i16x8_shuffle(lo, hi, 1, 3, 5, 7, 9, 11, 13, 15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mulhi_epu16(__m128i __a, __m128i __b)
{
  const v128_t lo = wasm_u32x4_extmul_low_u16x8((v128_t)__a, (v128_t)__b);
  const v128_t hi = wasm_u32x4_extmul_high_u16x8((v128_t)__a, (v128_t)__b);
  return (__m128i)wasm_i16x8_shuffle(lo, hi, 1, 3, 5, 7, 9, 11, 13, 15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mullo_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_mul((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mul_epu32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u64x2_extmul_low_u32x4(
      wasm_v32x4_shuffle((v128_t)__a, (v128_t)__a, 0, 2, 0, 2),
      wasm_v32x4_shuffle((v128_t)__b, (v128_t)__b, 0, 2, 0, 2));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sub_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sub_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sub_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sub_epi64(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_subs_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_sub_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_subs_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_sub_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_subs_epu8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u8x16_sub_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_subs_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_sub_saturate((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_and_si128(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_v128_and((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_andnot_si128(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_v128_andnot((v128_t)__b, (v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_or_si128(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_v128_or((v128_t)__b, (v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_xor_si128(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_v128_xor((v128_t)__b, (v128_t)__a);
}

#define _mm_slli_si128(__a, __imm) __extension__ ({               \\
  (__m128i)wasm_i8x16_shuffle(_mm_setzero_si128(),                \\
                             (__a),                               \\
                             ((__imm)&0xF0) ? 0 : 16 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 17 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 18 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 19 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 20 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 21 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 22 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 23 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 24 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 25 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 26 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 27 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 28 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 29 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 30 - ((__imm)&0xF), \\
                             ((__imm)&0xF0) ? 0 : 31 - ((__imm)&0xF)); })
#define _mm_bslli_si128(__a, __imm) \\
  _mm_slli_si128((__a), (__imm))

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_slli_epi16(__m128i __a, int __count)
{
  return (__m128i)((__count < 16) ? wasm_i16x8_shl((v128_t)__a, __count) : wasm_i16x8_const(0,0,0,0,0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sll_epi16(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 16) ? wasm_i16x8_shl((v128_t)__a, __c) : wasm_i16x8_const(0,0,0,0,0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_slli_epi32(__m128i __a, int __count)
{
  return (__m128i)((__count < 32) ? wasm_i32x4_shl((v128_t)__a, __count) : wasm_i32x4_const(0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sll_epi32(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 32) ? wasm_i32x4_shl((v128_t)__a, __c) : wasm_i32x4_const(0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_slli_epi64(__m128i __a, int __count)
{
  return (__m128i)((__count < 64) ? wasm_i64x2_shl((v128_t)__a, __count) : wasm_i64x2_const(0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sll_epi64(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 64) ? wasm_i64x2_shl((v128_t)__a, __c) : wasm_i64x2_const(0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srai_epi16(__m128i __a, int __count)
{
  __count = __count < 15 ? __count : 15;
  return (__m128i)wasm_i16x8_shr((v128_t)__a, __count);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sra_epi16(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  __c = __c < 15 ? __c : 15;
  return (__m128i)wasm_i16x8_shr((v128_t)__a, __c);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srai_epi32(__m128i __a, int __count)
{
  __count = __count < 31 ? __count : 31;
  return (__m128i)wasm_i32x4_shr((v128_t)__a, __count);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sra_epi32(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  __c = __c < 31 ? __c : 31;
  return (__m128i)wasm_i32x4_shr((v128_t)__a, __c);
}

#define _mm_srli_si128(__a, __imm) __extension__ ({                     \\
  (__m128i)wasm_i8x16_shuffle((__a),                                    \\
                              _mm_setzero_si128(),                      \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 0,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 1,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 2,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 3,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 4,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 5,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 6,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 7,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 8,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 9,  \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 10, \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 11, \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 12, \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 13, \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 14, \\
                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 15); })

#define _mm_bsrli_si128(__a, __imm) \\
  _mm_srli_si128((__a), (__imm))

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srli_epi16(__m128i __a, int __count)
{
  return (__m128i)(((unsigned int)__count < 16) ? wasm_u16x8_shr((v128_t)__a, __count) : wasm_i16x8_const(0,0,0,0,0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srl_epi16(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 16) ? wasm_u16x8_shr((v128_t)__a, __c) : wasm_i16x8_const(0,0,0,0,0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srli_epi32(__m128i __a, int __count)
{
  return (__m128i)(((unsigned int)__count < 32) ? wasm_u32x4_shr((v128_t)__a, __count) : wasm_i32x4_const(0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srl_epi32(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 32) ? wasm_u32x4_shr((v128_t)__a, __c) : wasm_i32x4_const(0,0,0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srli_epi64(__m128i __a, int __count)
{
  return (__m128i)(((unsigned int)__count < 64) ? wasm_u64x2_shr((v128_t)__a, __count) : wasm_i64x2_const(0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_srl_epi64(__m128i __a, __m128i __count)
{
  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];
  return (__m128i)((__c < 64) ? wasm_u64x2_shr((v128_t)__a, __c) : wasm_i64x2_const(0,0));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi64_sd(__m128d __a, long long __b)
{
  // TODO: optimize
  union {
    double x[2];
    __m128d m;
  } m;
  m.m = __a;
  m.x[0] = (double)__b;
  return m.m;
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__))
_mm_cvtsd_si64(__m128d __a)
{
  // TODO: optimize
  double e = __a[0];
  if (isnan(e) || isinf(e)) return 0x8000000000000000LL;
  long long x = llrint(e);
  if (e <= LLONG_MAX && e >= LLONG_MIN && (x != 0 || fabs(e) < 2.f))
    return x;
  else
    return 0x8000000000000000LL;
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__))
_mm_cvttsd_si64(__m128d __a)
{
  // TODO: optimize
  double e = __a[0];
  if (isnan(e) || isinf(e) || e > LLONG_MAX || e < LLONG_MIN) return 0x8000000000000000LL;
  long long x = llrint(e);
  if (x != 0 || fabs(e) < 2.f)
    // Use the trapping instruction here since we have explicit bounds checks
    // above
    return __builtin_wasm_trunc_s_i64_f64(e);
  else
    return 0x8000000000000000LL;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi32_ps(__m128i __a)
{
  return (__m128)wasm_f32x4_convert_i32x4(__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtps_epi32(__m128 __a)
{
  // TODO: optimize
  union {
    int x[4];
    __m128i m;
  } u;
  for(int i = 0; i < 4; ++i)
  {
    double e = __a[i];
    int x = lrint(e);
    if (e <= INT_MAX && e >= INT_MIN && (x != 0 || fabs(e) < 2.0))
      u.x[i] = x;
    else
      u.x[i] = (int)0x80000000;
  }
  return u.m;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvttps_epi32(__m128 __a)
{
  // TODO: optimize
  union {
    int x[4];
    __m128i m;
  } u;
  for(int i = 0; i < 4; ++i)
  {
    float e = __a[i];
    if (e < 2147483648.0f && e >= -2147483648.0f && (lrint(e) != 0 || fabs(e) < 2.0))
      // Use the trapping instruction here since we have explicit bounds checks
      // above.
      u.x[i] = __builtin_wasm_trunc_s_i32_f32(e);
    else
      u.x[i] = (int)0x80000000;
  }
  return u.m;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi32_si128(int __a)
{
  return (__m128i)wasm_i32x4_make(__a, 0, 0, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi64_si128(long long __a)
{
  return (__m128i)wasm_i64x2_make(__a, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi128_si32(__m128i __a)
{
  return wasm_i32x4_extract_lane(__a, 0);
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__))
_mm_cvtsi128_si64(__m128i __a)
{
  return wasm_i64x2_extract_lane(__a, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_load_si128(__m128i const *__p)
{
  return *__p;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_loadu_si128(__m128i const *__p)
{
  // UB-free unaligned access copied from wasm_simd128.h
  struct __mm_loadu_si128_struct {
    __m128i __v;
  } __attribute__((__packed__, __may_alias__));
  return ((struct __mm_loadu_si128_struct*)__p)->__v;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_loadu_si16(void const *__p)
{
  return (__m128i)wasm_v128_load16_lane(__p, wasm_i64x2_const(0, 0), 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_loadu_si32(void const *__p)
{
  return (__m128i)wasm_v128_load32_zero(__p);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_loadu_si64(void const *__p)
{
  return (__m128i)wasm_v128_load64_zero(__p);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_loadl_epi64(__m128i const *__p)
{
  return _mm_loadu_si64(__p);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set_epi64(long long q1, long long q0)
{
  return (__m128i)wasm_i64x2_make(q0, q1);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set_epi32(int i3, int i2, int i1, int i0)
{
  return (__m128i)wasm_i32x4_make(i0, i1, i2, i3);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set_epi16(short w7, short w6, short w5, short w4, short w3, short w2, short w1, short w0)
{
  return (__m128i)wasm_i16x8_make(w0, w1, w2, w3, w4, w5, w6, w7);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set_epi8(char b15, char b14, char b13, char b12, char b11, char b10, char b9, char b8, char b7, char b6, char b5, char b4, char b3, char b2, char b1, char b0)
{
  return (__m128i)wasm_i8x16_make(b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set1_epi64x(long long __q)
{
  return (__m128i)wasm_i64x2_splat(__q);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set1_epi32(int __i)
{
  return (__m128i)wasm_i32x4_splat(__i);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set1_epi16(short __w)
{
  return (__m128i)wasm_i16x8_splat(__w);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_set1_epi8(char __b)
{
  return (__m128i)wasm_i8x16_splat(__b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_setr_epi32(int i0, int i1, int i2, int i3)
{
  return (__m128i)wasm_i32x4_make(i0, i1, i2, i3);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_setr_epi16(short w0, short w1, short w2, short w3, short w4, short w5, short w6, short w7)
{
  return (__m128i)wasm_i16x8_make(w0, w1, w2, w3, w4, w5, w6, w7);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_setr_epi8(char b0, char b1, char b2, char b3, char b4, char b5, char b6, char b7, char b8, char b9, char b10, char b11, char b12, char b13, char b14, char b15)
{
  return (__m128i)wasm_i8x16_make(b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_setzero_si128(void)
{
  return wasm_i64x2_const(0, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_si128(__m128i *__p, __m128i __b)
{
  *__p = __b;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_si16(void *__p, __m128i __a)
{
  wasm_v128_store16_lane(__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_si32(void *__p, __m128i __a)
{
  wasm_v128_store32_lane(__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_si64(void *__p, __m128i __a)
{
  wasm_v128_store64_lane(__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_si128(__m128i *__p, __m128i __a)
{
  // UB-free unaligned access copied from wasm_simd128.h
  struct __mm_storeu_si128_struct {
    __m128i __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __mm_storeu_si128_struct *)__p)->__v = __a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_maskmoveu_si128(__m128i __d, __m128i __n, char *__p)
{
  // TODO: optimize
  union {
    unsigned char x[16];
    __m128i m;
  } mask, data;
  mask.m = __n;
  data.m = __d;
  for(int i = 0; i < 16; ++i)
    if (mask.x[i] & 0x80)
      __p[i] = data.x[i];
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storel_epi64(__m128i *__p, __m128i __a)
{
  _mm_storeu_si64(__p, __a);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_stream_pd(double *__p, __m128d __a)
{
  // Emscripten/SIMD.js does not have cache hinting.
  _mm_store_pd(__p, __a);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_stream_si128(__m128i *__p, __m128i __a)
{
  // Emscripten/SIMD.js does not have cache hinting.
  _mm_store_si128(__p, __a);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_stream_si32(int *__p, int __a)
{
  // No cache hinting available.
  *__p = __a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_stream_si64(long long *__p, long long __a)
{
  // No cache hinting available.
  *__p = __a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_clflush(void const *__p)
{
  // Wasm SIMD does not have cache hinting
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_lfence(void)
{
  __sync_synchronize(); // Wasm/SharedArrayBuffer has only a full barrier instruction, which gives a stronger guarantee.
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_mfence(void)
{
  __sync_synchronize(); // Wasm/SharedArrayBuffer has only a full barrier instruction, which gives a stronger guarantee.
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_packs_epi16(__m128i __a, __m128i __b)
{
  return wasm_i8x16_narrow_i16x8(__a, __b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_packs_epi32(__m128i __a, __m128i __b)
{
  return wasm_i16x8_narrow_i32x4(__a, __b);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_packus_epi16(__m128i __a, __m128i __b)
{
  return wasm_u8x16_narrow_i16x8(__a, __b);
}

#define _mm_extract_epi16(__a, __imm) wasm_u16x8_extract_lane((v128_t)(__a), (__imm) & 7)
#define _mm_insert_epi16(__a, __b, __imm) wasm_i16x8_replace_lane((__a), (__imm) & 7, (__b))

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_movemask_epi8(__m128i __a)
{
  return (int)wasm_i8x16_bitmask((v128_t)__a);
}

#define _mm_shuffle_epi32(__a, __imm) __extension__ ({ \\
  (__m128i)wasm_i32x4_shuffle((__a), \\
                              _mm_set1_epi32(0), \\
                              ((__imm) & 0x3), (((__imm) & 0xc) >> 2), \\
                              (((__imm) & 0x30) >> 4), (((__imm) & 0xc0) >> 6)); })

#define _mm_shufflelo_epi16(__a, __imm) __extension__ ({ \\
  (__m128i)wasm_i16x8_shuffle((__a), \\
                              _mm_set1_epi16(0), \\
                              ((__imm) & 0x3), (((__imm) & 0xc) >> 2), \\
                              (((__imm) & 0x30) >> 4), (((__imm) & 0xc0) >> 6), \\
                              4, 5, 6, 7); })

#define _mm_shufflehi_epi16(__a, __imm) __extension__ ({ \\
  (__m128i)wasm_i16x8_shuffle((__a), \\
                              _mm_set1_epi16(0), \\
                              0, 1, 2, 3, \\
                              (4 + (((__imm) & 0x03) >> 0)), \\
                              (4 + (((__imm) & 0x0c) >> 2)), \\
                              (4 + (((__imm) & 0x30) >> 4)), \\
                              (4 + (((__imm) & 0xc0) >> 6))); })

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_shuffle(__a, __b, 8, 24, 9, 25, 10, 26, 11, 27, 12, 28, 13, 29, 14, 30, 15, 31);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_shuffle(__a, __b, 4, 12, 5, 13, 6, 14, 7, 15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_shuffle(__a, __b, 2, 6, 3, 7);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_epi64(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_shuffle(__a, __b, 1, 3);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_shuffle(__a, __b, 0, 16, 1, 17, 2, 18, 3, 19, 4, 20, 5, 21, 6, 22, 7, 23);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_epi16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i16x8_shuffle(__a, __b, 0, 8, 1, 9, 2, 10, 3, 11);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_shuffle(__a, __b, 0, 4, 1, 5);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_epi64(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_shuffle(__a, __b, 0, 2);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_move_epi64(__m128i __a)
{
  return wasm_i64x2_shuffle(__a, wasm_i64x2_const(0, 0), 0, 2);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_i64x2_shuffle((v128_t)__a, (v128_t)__b, 1, 3);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_pd(__m128d __a, __m128d __b)
{
  return (__m128d)wasm_i64x2_shuffle((v128_t)__a, (v128_t)__b, 0, 2);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_movemask_pd(__m128d __a)
{
  return (int)wasm_i64x2_bitmask((v128_t)__a);
}

#define _mm_shuffle_pd(__a, __b, __i) __extension__ ({ \\
  (__m128d) __builtin_shufflevector((__u64x2)(__a), (__u64x2)(__b), \\
                                    (__i) & 1, \\
                                    (((__i) & 2) >> 1) + 2); })

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_castpd_ps(__m128d __a)
{
  return (__m128)__a;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_castpd_si128(__m128d __a)
{
  return (__m128i)__a;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_castps_pd(__m128 __a)
{
  return (__m128d)__a;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_castps_si128(__m128 __a)
{
  return (__m128i)__a;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_castsi128_ps(__m128i __a)
{
  return (__m128)__a;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_castsi128_pd(__m128i __a)
{
  return (__m128d)__a;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_pause(void)
{
  // No pause/wait instruction in Wasm/SIMD.
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_undefined_pd()
{
  __m128d val;
  return val;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_undefined_si128()
{
  __m128i val;
  return val;
}

// Must be in the very end as it uses other SSE2 intrinsics
static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sad_epu8(__m128i __a, __m128i __b)
{
  __m128i __diff = _mm_or_si128(_mm_subs_epu8(__a, __b),
                                _mm_subs_epu8(__b, __a));
  __diff = _mm_add_epi16(_mm_srli_epi16(__diff, 8),
                         _mm_and_si128(__diff, _mm_set1_epi16(0x00FF)));
  __diff = _mm_add_epi16(__diff, _mm_slli_epi32(__diff, 16));
  __diff = _mm_add_epi16(__diff, _mm_slli_epi64(__diff, 32));
  return _mm_srli_epi64(__diff, 48);
}

#define _MM_SHUFFLE2(x, y) (((x) << 1) | (y))

#endif /* __emscripten_emmintrin_h__ */
`,"pmmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_pmmintrin_h__
#define __emscripten_pmmintrin_h__

#ifndef __SSE3__
#error "SSE3 instruction set not enabled"
#endif

#include <emmintrin.h>

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_lddqu_si128(__m128i const *__p)
{
  return _mm_loadu_si128(__p);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_addsub_ps(__m128 __a, __m128 __b)
{
  return _mm_add_ps(__a, _mm_mul_ps(__b, _mm_set_ps(1.f, -1.f, 1.f, -1.f)));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_hadd_ps(__m128 __a, __m128 __b)
{
  return _mm_add_ps(_mm_shuffle_ps(__a, __b, _MM_SHUFFLE(2, 0, 2, 0)), _mm_shuffle_ps(__a, __b, _MM_SHUFFLE(3, 1, 3, 1)));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_hsub_ps(__m128 __a, __m128 __b)
{
  return _mm_sub_ps(_mm_shuffle_ps(__a, __b, _MM_SHUFFLE(2, 0, 2, 0)), _mm_shuffle_ps(__a, __b, _MM_SHUFFLE(3, 1, 3, 1)));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_movehdup_ps(__m128 __a)
{
  return (__m128)wasm_i32x4_shuffle(__a, __a, 1, 1, 3, 3);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_moveldup_ps(__m128 __a)
{
  return (__m128)wasm_i32x4_shuffle(__a, __a, 0, 0, 2, 2);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_addsub_pd(__m128d __a, __m128d __b)
{
  return _mm_add_pd(__a, _mm_mul_pd(__b, _mm_set_pd(1.0, -1.0)));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_hadd_pd(__m128d __a, __m128d __b)
{
  return _mm_add_pd(_mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(0, 0)), _mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(1, 1)));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_hsub_pd(__m128d __a, __m128d __b)
{
  return _mm_sub_pd(_mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(0, 0)), _mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(1, 1)));
}

#define        _mm_loaddup_pd(dp)        _mm_load1_pd(dp)

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_movedup_pd(__m128d __a)
{
  return (__m128d)wasm_i64x2_shuffle(__a, __a, 0, 0);
}

#define _MM_DENORMALS_ZERO_ON   (0x0040)
#define _MM_DENORMALS_ZERO_OFF  (0x0000)
#define _MM_DENORMALS_ZERO_MASK (0x0040)
#define _MM_GET_DENORMALS_ZERO_MODE() (_mm_getcsr() & _MM_DENORMALS_ZERO_MASK)

// Unavailable functions:
// #define _MM_SET_DENORMALS_ZERO_MODE(x) (_mm_setcsr((_mm_getcsr() & ~_MM_DENORMALS_ZERO_MASK) | (x)))
// void _mm_monitor(void const *__p, unsigned __extensions, unsigned __hints);
// void _mm_mwait(unsigned __extensions, unsigned __hints);

#endif /* __emscripten_pmmintrin_h__ */
`,"tmmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_tmmintrin_h__
#define __emscripten_tmmintrin_h__

#ifndef __SSSE3__
#error "SSSE3 instruction set not enabled"
#endif

#include <pmmintrin.h>

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_abs_epi8(__m128i __a)
{
  return (__m128i)wasm_i8x16_abs((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_abs_epi16(__m128i __a)
{
  return (__m128i)wasm_i16x8_abs((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_abs_epi32(__m128i __a)
{
  return (__m128i)wasm_i32x4_abs((v128_t)__a);
}

#define _mm_alignr_epi8(__a, __b, __count) \\
    ((__count <= 16) \\
    ? (_mm_or_si128(_mm_bslli_si128((__a), 16 - (((unsigned int)(__count)) & 0xFF)), _mm_bsrli_si128((__b), (((unsigned int)(__count)) & 0xFF)))) \\
    : (_mm_bsrli_si128((__a), (((unsigned int)(__count)) & 0xFF) - 16)))

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hadd_epi16(__m128i __a, __m128i __b)
{
  return _mm_add_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),
                       (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hadd_epi32(__m128i __a, __m128i __b)
{
  return _mm_add_epi32((__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(2, 0, 2, 0)),
                       (__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(3, 1, 3, 1)));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hadds_epi16(__m128i __a, __m128i __b)
{
  return _mm_adds_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),
                        (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hsub_epi16(__m128i __a, __m128i __b)
{
  return _mm_sub_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),
                       (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hsub_epi32(__m128i __a, __m128i __b)
{
  return _mm_sub_epi32((__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(2, 0, 2, 0)),
                       (__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(3, 1, 3, 1)));
}


static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_hsubs_epi16(__m128i __a, __m128i __b)
{
  return _mm_subs_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),
                        (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_maddubs_epi16(__m128i __a, __m128i __b)
{
  return _mm_adds_epi16(
    _mm_mullo_epi16(
      _mm_and_si128(__a, _mm_set1_epi16(0x00FF)),
      _mm_srai_epi16(_mm_slli_epi16(__b, 8), 8)),
    _mm_mullo_epi16(_mm_srli_epi16(__a, 8), _mm_srai_epi16(__b, 8)));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mulhrs_epi16(__m128i __a, __m128i __b)
{
  v128_t __lo = wasm_i32x4_mul(wasm_i32x4_widen_low_i16x8((v128_t)__a), wasm_i32x4_widen_low_i16x8((v128_t)__b));
  v128_t __hi = wasm_i32x4_mul(wasm_i32x4_widen_high_i16x8((v128_t)__a), wasm_i32x4_widen_high_i16x8((v128_t)__b));
  const v128_t __inc = wasm_i32x4_splat(0x4000);
  __lo = wasm_i32x4_add(__lo, __inc);
  __hi = wasm_i32x4_add(__hi, __inc);
  __lo = wasm_i32x4_add(__lo, __lo);
  __hi = wasm_i32x4_add(__hi, __hi);
  return (__m128i)wasm_i16x8_shuffle(__lo, __hi, 1, 3, 5, 7, 9, 11, 13, 15);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_shuffle_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_v8x16_swizzle((v128_t)__a, (v128_t)_mm_and_si128(__b, _mm_set1_epi8(0x8F)));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sign_epi8(__m128i __a, __m128i __b)
{
  const __m128i __zero = _mm_setzero_si128();
  __a = _mm_andnot_si128(_mm_cmpeq_epi8(__b, __zero), __a);
  const __m128i __mask = _mm_cmpgt_epi8(__zero, __b);
  return _mm_xor_si128(_mm_add_epi8(__a, __mask), __mask);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sign_epi16(__m128i __a, __m128i __b)
{
  const __m128i __zero = _mm_setzero_si128();
  __a = _mm_andnot_si128(_mm_cmpeq_epi16(__b, __zero), __a);
  const __m128i __mask = _mm_cmpgt_epi16(__zero, __b);
  return _mm_xor_si128(_mm_add_epi16(__a, __mask), __mask);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_sign_epi32(__m128i __a, __m128i __b)
{
  const __m128i __zero = _mm_setzero_si128();
  __a = _mm_andnot_si128(_mm_cmpeq_epi32(__b, __zero), __a);
  const __m128i __mask = _mm_cmpgt_epi32(__zero, __b);
  return _mm_xor_si128(_mm_add_epi32(__a, __mask), __mask);
}

// Unavailable functions:
// _mm_abs_pi8
// _mm_abs_pi16
// _mm_abs_pi32
// _mm_alignr_pi8
// _mm_hadd_pi16
// _mm_hadd_pi32
// _mm_hadds_pi16
// _mm_hsub_pi16
// _mm_hsub_pi32
// _mm_hsubs_pi16
// _mm_maddubs_pi16
// _mm_mulhrs_pi16
// _mm_shuffle_pi8
// _mm_sign_pi8
// _mm_sign_pi16
// _mm_sign_pi32

#endif /* __emscripten_tmmintrin_h__ */
`,"smmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_smmintrin_h__
#define __emscripten_smmintrin_h__

#ifndef __SSE4_1__
#error "SSE4.1 instruction set not enabled"
#endif

#include <tmmintrin.h>
#include <math.h> // For rint and rintf

#define _mm_blend_epi16(__a, __b, __imm8) __extension__ ({     \\
  (__m128i)__builtin_shufflevector((__i16x8)(__m128i)(__a),    \\
                                   (__i16x8)(__m128i)(__b),    \\
                                   (((__imm8) & 1) ?  8 : 0),  \\
                                   (((__imm8) & 2) ?  9 : 1),  \\
                                   (((__imm8) & 4) ? 10 : 2),  \\
                                   (((__imm8) & 8) ? 11 : 3),  \\
                                   (((__imm8) & 16) ? 12 : 4), \\
                                   (((__imm8) & 32) ? 13 : 5), \\
                                   (((__imm8) & 64) ? 14 : 6), \\
                                   (((__imm8) & 128) ? 15 : 7)); })

#define _mm_blend_pd(__a, __b, __imm8) __extension__ ({         \\
  (__m128d)__builtin_shufflevector((__f64x2)(__m128d)(__a),     \\
                                   (__f64x2)(__m128d)(__b),     \\
                                   (((__imm8) & 0x01) ? 2 : 0), \\
                                   (((__imm8) & 0x02) ? 3 : 1)); })

#define _mm_blend_ps(__a, __b, __imm8) __extension__ ({ \\
  (__m128)__builtin_shufflevector((__f32x4)(__m128)(__a), (__f32x4)(__m128)(__b), \\
                                  (((__imm8) & 0x01) ? 4 : 0), \\
                                  (((__imm8) & 0x02) ? 5 : 1), \\
                                  (((__imm8) & 0x04) ? 6 : 2), \\
                                  (((__imm8) & 0x08) ? 7 : 3)); })

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_blendv_epi8(__m128i __a, __m128i __b, __m128i __mask)
{
  v128_t __M = wasm_i8x16_shr((v128_t)__mask, 7);
  return (__m128i)wasm_v128_bitselect((v128_t)__b, (v128_t)__a, __M);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_blendv_pd(__m128d __a, __m128d __b, __m128d __mask)
{
  v128_t __M = wasm_i64x2_shr((v128_t)__mask, 63);
  return (__m128d)wasm_v128_bitselect((v128_t)__b, (v128_t)__a, __M);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_blendv_ps(__m128 __a, __m128 __b, __m128 __mask)
{
  v128_t __M = wasm_i32x4_shr((v128_t)__mask, 31);
  return (__m128)wasm_v128_bitselect((v128_t)__b, (v128_t)__a, __M);
}

#define _MM_FROUND_TO_NEAREST_INT    0x00
#define _MM_FROUND_TO_NEG_INF        0x01
#define _MM_FROUND_TO_POS_INF        0x02
#define _MM_FROUND_TO_ZERO           0x03
#define _MM_FROUND_CUR_DIRECTION     0x04

#define _MM_FROUND_RAISE_EXC         0x00
#define _MM_FROUND_NO_EXC            0x08

#define _MM_FROUND_NINT      (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_NEAREST_INT)
#define _MM_FROUND_FLOOR     (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_NEG_INF)
#define _MM_FROUND_CEIL      (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_POS_INF)
#define _MM_FROUND_TRUNC     (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_ZERO)
#define _MM_FROUND_RINT      (_MM_FROUND_RAISE_EXC | _MM_FROUND_CUR_DIRECTION)
#define _MM_FROUND_NEARBYINT (_MM_FROUND_NO_EXC | _MM_FROUND_CUR_DIRECTION)

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_ceil_pd(__m128d __a)
{
  return (__m128d)wasm_f64x2_ceil((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_ceil_ps(__m128 __a)
{
  return (__m128)wasm_f32x4_ceil((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_ceil_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_ceil_ps(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_ceil_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_ceil_pd(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_floor_pd(__m128d __a)
{
  return (__m128d)wasm_f64x2_floor((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_floor_ps(__m128 __a)
{
  return (__m128)wasm_f32x4_floor((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_floor_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_floor_ps(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_floor_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_floor_pd(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_round_pd(__m128d __a, int __rounding)
{
  switch(__rounding & 7)
  {
    case _MM_FROUND_TO_NEG_INF: return _mm_floor_pd(__a);
    case _MM_FROUND_TO_POS_INF: return _mm_ceil_pd(__a);
    case _MM_FROUND_TO_ZERO:
      return (__m128d)wasm_f64x2_trunc((v128_t)__a);
    default:
      // _MM_FROUND_TO_NEAREST_INT and _MM_FROUND_CUR_DIRECTION (which is always nearest in Wasm SIMD)
      // SSE implements "Banker's rounding", where even half-ways, e.g. 2.5 are rounded down,
      // and odd numbers e.g. 3.5 are rounded up.
      return (__m128d)wasm_f64x2_nearest((v128_t)__a);
  }
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_round_ps(__m128 __a, int __rounding)
{
  switch(__rounding & 7)
  {
    case _MM_FROUND_TO_NEG_INF: return _mm_floor_ps(__a);
    case _MM_FROUND_TO_POS_INF: return _mm_ceil_ps(__a);
    case _MM_FROUND_TO_ZERO:
      return (__m128)wasm_f32x4_trunc((v128_t)__a);
    default:
      // _MM_FROUND_TO_NEAREST_INT and _MM_FROUND_CUR_DIRECTION (which is always nearest in Wasm SIMD)
      // SSE implements "Banker's rounding", where even half-ways, e.g. 2.5 are rounded down,
      // and odd numbers e.g. 3.5 are rounded up.
      return (__m128)wasm_f32x4_nearest((v128_t)__a);
  }
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_round_ss(__m128 __a, __m128 __b, int __rounding)
{
  return _mm_move_ss(__a, _mm_round_ps(__b, __rounding));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_round_sd(__m128d __a, __m128d __b, int __rounding)
{
  return _mm_move_sd(__a, _mm_round_pd(__b, __rounding));
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mullo_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_mul(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mul_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_extmul_low_i32x4(
      (v128_t)_mm_shuffle_epi32(__a, _MM_SHUFFLE(2, 0, 2, 0)),
      (v128_t)_mm_shuffle_epi32(__b, _MM_SHUFFLE(2, 0, 2, 0)));
}

#define _mm_dp_ps(__a, __b, __imm8) __extension__ ({ \\
        __m128 __tmp = _mm_mul_ps(__a, __b); \\
        __m128 __zero = _mm_setzero_ps(); \\
        __tmp = _mm_blend_ps(__zero, __tmp, __imm8 >> 4); \\
        __m128 __sum = _mm_add_ps(__tmp, _mm_shuffle_ps(__tmp, __tmp, _MM_SHUFFLE(2, 3, 0, 1))); \\
        __sum = _mm_add_ps(__sum, _mm_shuffle_ps(__sum, __sum, _MM_SHUFFLE(1, 0, 3, 2))); \\
        _mm_blend_ps(__zero, __sum, __imm8); })

#define _mm_dp_pd(__a, __b, __imm8) __extension__ ({ \\
        __m128d __tmp = _mm_mul_pd(__a, __b); \\
        __m128d __zero = _mm_setzero_pd(); \\
        __tmp = _mm_blend_pd(__zero, __tmp, __imm8 >> 4); \\
        __m128d __sum = _mm_add_pd(__tmp, _mm_shuffle_pd(__tmp, __tmp, _MM_SHUFFLE2(0, 1))); \\
        _mm_blend_pd(__zero, __sum, __imm8); })

#define _mm_stream_load_si128 _mm_load_si128

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_max(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_max(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_max(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epu32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u32x4_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epu32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u32x4_max(__a, __b);
}

#define _mm_insert_ps(__a, __b, __imm8) __extension__ ({       \\
        _Static_assert(__builtin_constant_p(__imm8), "Expected constant"); \\
        __m128 __tmp = __builtin_shufflevector((__f32x4)__a, (__f32x4)__b, \\
                            ((((__imm8) >> 4) & 3) == 0) ? ((((__imm8) >> 6) & 3) + 4) : 0, \\
                            ((((__imm8) >> 4) & 3) == 1) ? ((((__imm8) >> 6) & 3) + 4) : 1, \\
                            ((((__imm8) >> 4) & 3) == 2) ? ((((__imm8) >> 6) & 3) + 4) : 2, \\
                            ((((__imm8) >> 4) & 3) == 3) ? ((((__imm8) >> 6) & 3) + 4) : 3); \\
        (__m128)__builtin_shufflevector(__tmp, _mm_setzero_ps(), \\
                                        (((__imm8) & 1) ? 4 : 0), \\
                                        (((__imm8) & 2) ? 5 : 1), \\
                                        (((__imm8) & 4) ? 6 : 2), \\
                                        (((__imm8) & 8) ? 7 : 3)); })

#define _mm_extract_ps(__a, __imm8)                                                                \\
  __extension__({ wasm_i32x4_extract_lane((v128_t)(__a), (__imm8)&3); })

#define _MM_EXTRACT_FLOAT(D, X, N) (__extension__ ({ __f32x4 __a = (__f32x4)(X); \\
                                                    (D) = __a[N]; }))

#define _MM_MK_INSERTPS_NDX(X, Y, Z) (((X) << 6) | ((Y) << 4) | (Z))

#define _MM_PICK_OUT_PS(X, N) _mm_insert_ps(_mm_setzero_ps(), (X),   \\
                                             _MM_MK_INSERTPS_NDX((N), 0, 0x0e))

#define _mm_insert_epi8(__a, __i, __imm8) __extension__ ({    \\
                                     (__m128i)wasm_i8x16_replace_lane((__a), (__imm8) & 15, (__i)); })

#define _mm_insert_epi32(__a, __i, __imm8) __extension__ ({    \\
                                     (__m128i)wasm_i32x4_replace_lane((__a), (__imm8) & 3, (__i)); })

#define _mm_insert_epi64(__a, __i, __imm8) __extension__ ({    \\
                                     (__m128i)wasm_i64x2_replace_lane((__a), (__imm8) & 1, (__i)); })

#define _mm_extract_epi8(__a, __imm8) __extension__ ({       \\
                                       wasm_u8x16_extract_lane((__a), (__imm8) & 15); })

#define _mm_extract_epi32(__a, __imm8) __extension__ ({       \\
                                       wasm_i32x4_extract_lane((__a), (__imm8) & 3); })

#define _mm_extract_epi64(__a, __imm8) __extension__ ({       \\
                                       wasm_i64x2_extract_lane((__a), (__imm8) & 1); })

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_testz_si128(__m128i __a, __m128i __b)
{
  v128_t __m = wasm_v128_and(__a, __b);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) == 0;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_testc_si128(__m128i __a, __m128i __b)
{
  v128_t __m = wasm_v128_andnot(__b, __a);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) == 0;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testnzc_si128(__m128i __a, __m128i __b)
{
  v128_t __m1 = wasm_v128_and(__a, __b);
  v128_t __m2 = wasm_v128_andnot(__b, __a);
  return (wasm_i64x2_extract_lane(__m1, 0) | wasm_i64x2_extract_lane(__m1, 1))
      && (wasm_i64x2_extract_lane(__m2, 0) | wasm_i64x2_extract_lane(__m2, 1));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_test_all_ones(__m128i __a)
{
  return (wasm_i64x2_extract_lane(__a, 0) & wasm_i64x2_extract_lane(__a, 1)) == 0xFFFFFFFFFFFFFFFFull;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_test_all_zeros(__m128i __a, __m128i __mask)
{
  v128_t __m = wasm_v128_and(__a, __mask);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) == 0;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_test_mix_ones_zeros(__m128i __a, __m128i __mask)
{
  v128_t __m = wasm_v128_and(__a, __mask);
  long long __c0 = wasm_i64x2_extract_lane(__m, 0);
  long long __c1 = wasm_i64x2_extract_lane(__m, 1);
  long long __ones = __c0 | __c1;
  long long __zeros = ~(__c0 & __c1);
  return __ones && __zeros;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_epi64(__m128i __a, __m128i __b)
{
  const __m128i __mask = _mm_cmpeq_epi32(__a, __b);
  return _mm_and_si128(__mask, _mm_shuffle_epi32(__mask, _MM_SHUFFLE(2, 3, 0, 1)));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi8_epi16(__m128i __a)
{
  return (__m128i)wasm_i16x8_widen_low_i8x16((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi8_epi32(__m128i __a)
{
  return (__m128i)wasm_i32x4_widen_low_i16x8(wasm_i16x8_widen_low_i8x16((v128_t)__a));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi8_epi64(__m128i __a)
{
  const __m128i __exta = _mm_cvtepi8_epi32(__a);
  const __m128i __sign = _mm_cmpgt_epi32(_mm_setzero_si128(), __exta);
  return _mm_unpacklo_epi32(__exta, __sign);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi16_epi32(__m128i __a)
{
  return (__m128i)wasm_i32x4_widen_low_i16x8((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi16_epi64(__m128i __a)
{
  const __m128i __exta = _mm_cvtepi16_epi32(__a);
  const __m128i __sign = _mm_cmpgt_epi32(_mm_setzero_si128(), __exta);
  return _mm_unpacklo_epi32(__exta, __sign);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi32_epi64(__m128i __a)
{
  const __m128i __sign = _mm_cmpgt_epi32(_mm_setzero_si128(), __a);
  return _mm_unpacklo_epi32(__a, __sign);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu8_epi16(__m128i __a)
{
  return (__m128i)wasm_u16x8_extend_low_u8x16((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu8_epi32(__m128i __a)
{
  return (__m128i)wasm_u32x4_extend_low_u16x8(wasm_i16x8_widen_low_u8x16((v128_t)__a));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu8_epi64(__m128i __a)
{
  const __m128i __zero = _mm_setzero_si128();
  return _mm_unpacklo_epi32(_mm_unpacklo_epi16(_mm_unpacklo_epi8(__a, __zero), __zero), __zero);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu16_epi32(__m128i __a)
{
  return (__m128i)wasm_u32x4_extend_low_u16x8((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu16_epi64(__m128i __a)
{
  const __m128i __zero = _mm_setzero_si128();
  return _mm_unpacklo_epi32(_mm_unpacklo_epi16(__a, __zero), __zero);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu32_epi64(__m128i __a)
{
  const __m128i __zero = _mm_setzero_si128();
  return _mm_unpacklo_epi32(__a, __zero);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_packus_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_narrow_i32x4(__a, __b);
}

static __inline__ unsigned short __attribute__((__always_inline__, __nodebug__))
__uabs(int __i)
{
  return (unsigned short)((__i >= 0) ? __i : -__i);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mpsadbw_epu8(__m128i __a, __m128i __b, int __imm8)
{
  int __aOffset = __imm8 & 4;
  int __bOffset = (__imm8 & 3) << 2;
  unsigned short __ret[8];
  for(int __i = 0; __i < 8; ++__i)
  {
    __ret[__i] = __uabs(((__u8x16)__a)[__i + __aOffset    ] - ((__u8x16)__b)[__bOffset    ])
               + __uabs(((__u8x16)__a)[__i + __aOffset + 1] - ((__u8x16)__b)[__bOffset + 1])
               + __uabs(((__u8x16)__a)[__i + __aOffset + 2] - ((__u8x16)__b)[__bOffset + 2])
               + __uabs(((__u8x16)__a)[__i + __aOffset + 3] - ((__u8x16)__b)[__bOffset + 3]);
  }
  return (__m128i)wasm_v128_load(__ret);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_minpos_epu16(__m128i __a)
{
  unsigned short __min[2] = { 0xFFFF, 0 };
  for(int __i = 0; __i < 8; ++__i)
  {
    unsigned short __v = ((__u16x8)__a)[__i];
    if (__v < __min[0])
    {
      __min[0] = __v;
      __min[1] = __i;
    }
  }
  return (__m128i)wasm_i32x4_make(*(int*)__min, 0, 0, 0);
}

// Clang and GCC compatibility: Both Clang and GCC include SSE4.2 headers from SSE4.1 headers
#ifdef __SSE4_2__
#include <nmmintrin.h>
#endif

#endif /* __emscripten_smmintrin_h__ */
`,"nmmintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_nmmintrin_h__
#define __emscripten_nmmintrin_h__

#ifndef __SSE4_2__
#error "SSE4.2 instruction set not enabled"
#endif

#include <smmintrin.h>

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_epi64(__m128i __a, __m128i __b)
{
  return wasm_i64x2_gt(__a, __b);
}

// Unsupported functions:
// _mm_cmpestra
// _mm_cmpestrc
// _mm_cmpestri
// _mm_cmpestrm
// _mm_cmpestro
// _mm_cmpestrs
// _mm_cmpestrz
// _mm_cmpistra
// _mm_cmpistrc
// _mm_cmpistri
// _mm_cmpistrm
// _mm_cmpistro
// _mm_cmpistrs
// _mm_cmpistrz
// _mm_crc32_u16
// _mm_crc32_u32
// _mm_crc32_u64
// _mm_crc32_u8

#endif /* __emscripten_nmmintrin_h__ */
`,"avxintrin.h":`/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */

#ifndef __emscripten_immintrin_h__
#error "Never use <avxintrin.h> directly; include <immintrin.h> instead."
#endif

#ifndef __emscripten_avxintrin_h__
#define __emscripten_avxintrin_h__

#ifndef __AVX__
#error "AVX instruction set not enabled"
#endif

typedef float __m256 __attribute__((__vector_size__(32), __aligned__(32)));
typedef double __m256d __attribute__((__vector_size__(32), __aligned__(32)));
typedef int32_t __m256i __attribute__((__vector_size__(32), __aligned__(32)));

typedef int32_t __m128i_u __attribute__((__vector_size__(16), __aligned__(1)));
typedef int32_t __m256i_u __attribute__((__vector_size__(32), __aligned__(1)));

typedef struct {
  __m128d v0;
  __m128d v1;
} __m256d_internal;

typedef struct {
  __m128 v0;
  __m128 v1;
} __m256_internal;

typedef struct {
    __m128i v0;
    __m128i v1;
} __m256i_internal;

static __inline__ __m256_internal __m256_to_internal(__m256 a) {
  union {
    __m256 in;
    __m256_internal out;
  } ret;
  ret.in = a;
  return ret.out;
}

static __inline__ __m256 __m256_from_internal(__m256_internal a) {
  union {
    __m256_internal in;
    __m256 out;
  } ret;
  ret.in = a;
  return ret.out;
}

static __inline__ __m256d_internal __m256d_to_internal(__m256d a) {
  union {
    __m256d in;
    __m256d_internal out;
  } ret;
  ret.in = a;
  return ret.out;
}

static __inline__ __m256d __m256d_from_internal(__m256d_internal a) {
  union {
    __m256d_internal in;
    __m256d out;
  } ret;
  ret.in = a;
  return ret.out;
}

static __inline__ __m256i_internal __m256i_to_internal(__m256i a) {
  union {
    __m256i in;
    __m256i_internal out;
  } ret;
  ret.in = a;
  return ret.out;
}

static __inline__ __m256i __m256i_from_internal(__m256i_internal a) {
  union {
    __m256i_internal in;
    __m256i out;
  } ret;
  ret.in = a;
  return ret.out;
}

union __m256_data {
  __m256i int_view;
  __m256d double_view;
  __m256 float_view;
  __m128i_u int_u_view;
};

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_add_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_add_pd(a.v0, b.v0);
  ret.v1 = _mm_add_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_add_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_add_ps(a.v0, b.v0);
  ret.v1 = _mm_add_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_sub_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_sub_pd(a.v0, b.v0);
  ret.v1 = _mm_sub_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_sub_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_sub_ps(a.v0, b.v0);
  ret.v1 = _mm_sub_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_addsub_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_addsub_pd(a.v0, b.v0);
  ret.v1 = _mm_addsub_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_addsub_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_addsub_ps(a.v0, b.v0);
  ret.v1 = _mm_addsub_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_div_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_div_pd(a.v0, b.v0);
  ret.v1 = _mm_div_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_div_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_div_ps(a.v0, b.v0);
  ret.v1 = _mm_div_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_max_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_max_pd(a.v0, b.v0);
  ret.v1 = _mm_max_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_max_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_max_ps(a.v0, b.v0);
  ret.v1 = _mm_max_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_min_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_min_pd(a.v0, b.v0);
  ret.v1 = _mm_min_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_min_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_min_ps(a.v0, b.v0);
  ret.v1 = _mm_min_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_mul_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_mul_pd(a.v0, b.v0);
  ret.v1 = _mm_mul_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_mul_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_mul_ps(a.v0, b.v0);
  ret.v1 = _mm_mul_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_sqrt_pd(__m256d __a) {
  __m256d_internal ret, a;
  a = __m256d_to_internal(__a);
  ret.v0 = _mm_sqrt_pd(a.v0);
  ret.v1 = _mm_sqrt_pd(a.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_sqrt_ps(__m256 __a) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_sqrt_ps(a.v0);
  ret.v1 = _mm_sqrt_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_rsqrt_ps(__m256 __a) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_rsqrt_ps(a.v0);
  ret.v1 = _mm_rsqrt_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_rcp_ps(__m256 __a) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_rcp_ps(a.v0);
  ret.v1 = _mm_rcp_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_round_pd(__m256d __a, int __rounding) {
  __m256d_internal ret, a;
  a = __m256d_to_internal(__a);
  ret.v0 = _mm_round_pd(a.v0, __rounding);
  ret.v1 = _mm_round_pd(a.v1, __rounding);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_round_ps(__m256 __a, int __rounding) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_round_ps(a.v0, __rounding);
  ret.v1 = _mm_round_ps(a.v1, __rounding);
  return __m256_from_internal(ret);
}

#define _mm256_ceil_pd(V) _mm256_round_pd((V), _MM_FROUND_CEIL)
#define _mm256_floor_pd(V) _mm256_round_pd((V), _MM_FROUND_FLOOR)
#define _mm256_ceil_ps(V) _mm256_round_ps((V), _MM_FROUND_CEIL)
#define _mm256_floor_ps(V) _mm256_round_ps((V), _MM_FROUND_FLOOR)

static __inline__ __m256d
  __attribute__((__always_inline__, __nodebug__)) _mm256_and_pd(__m256d __a,
                                                                __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_and_pd(a.v0, b.v0);
  ret.v1 = _mm_and_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_and_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_and_ps(a.v0, b.v0);
  ret.v1 = _mm_and_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_andnot_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_andnot_pd(a.v0, b.v0);
  ret.v1 = _mm_andnot_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_andnot_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_andnot_ps(a.v0, b.v0);
  ret.v1 = _mm_andnot_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_or_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_or_pd(a.v0, b.v0);
  ret.v1 = _mm_or_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_or_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_or_ps(a.v0, b.v0);
  ret.v1 = _mm_or_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_xor_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_xor_pd(a.v0, b.v0);
  ret.v1 = _mm_xor_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_xor_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_xor_ps(a.v0, b.v0);
  ret.v1 = _mm_xor_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_hadd_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_hadd_pd(a.v0, b.v0);
  ret.v1 = _mm_hadd_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_hadd_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_hadd_ps(a.v0, b.v0);
  ret.v1 = _mm_hadd_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_hsub_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_hsub_pd(a.v0, b.v0);
  ret.v1 = _mm_hsub_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_hsub_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_hsub_ps(a.v0, b.v0);
  ret.v1 = _mm_hsub_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_permutevar_pd(__m128d __a, __m128i __c) {
  return (__m128d)wasm_f64x2_make(
    ((__f64x2)__a)[(wasm_i64x2_extract_lane(__c, 0) >> 1) & 1],
    ((__f64x2)__a)[(wasm_i64x2_extract_lane(__c, 1) >> 1) & 1]);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_permutevar_pd(__m256d __a, __m256i __c) {
  __m256d_internal ret, a;
  __m256i_internal c;
  a = __m256d_to_internal(__a);
  c = __m256i_to_internal(__c);
  ret.v0 = _mm_permutevar_pd(a.v0, c.v0);
  ret.v1 = _mm_permutevar_pd(a.v1, c.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_permutevar_ps(__m128 __a, __m128i __c) {
  return (__m128)wasm_f32x4_make(
    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 0) & 3],
    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 1) & 3],
    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 2) & 3],
    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 3) & 3]);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_permutevar_ps(__m256 __a, __m256i __c) {
  __m256_internal ret, a;
  __m256i_internal c;
  a = __m256_to_internal(__a);
  c = __m256i_to_internal(__c);
  ret.v0 = _mm_permutevar_ps(a.v0, c.v0);
  ret.v1 = _mm_permutevar_ps(a.v1, c.v1);
  return __m256_from_internal(ret);
}

#define _mm_permute_pd(__a, __imm)                                             \\
  ((__m128d)wasm_i64x2_shuffle(                                                \\
    (__m128d)(__a), (__m128d)(__a), ((__imm) & 1), (((__imm) >> 1) & 1)))

#define _mm256_permute_pd(__A, __imm)                                          \\
  __extension__({                                                              \\
    __m256d_internal __a = __m256d_to_internal(__A);                             \\
    _mm256_set_m128d(_mm_permute_pd(__a.v1, (__imm) >> 2),                     \\
                     _mm_permute_pd(__a.v0, (__imm)));                         \\
  })

#define _mm_permute_ps(__a, __imm)                                             \\
  ((__m128)wasm_i32x4_shuffle((__m128)(__a),                                   \\
                              (__m128)(__a),                                   \\
                              ((__imm) & 3),                                   \\
                              (((__imm) >> 2) & 3),                            \\
                              (((__imm) >> 4) & 3),                            \\
                              (((__imm) >> 6) & 3)))

#define _mm256_permute_ps(__A, __imm)                                          \\
  __extension__({                                                              \\
    __m256_internal __a = __m256_to_internal(__A);                               \\
    _mm256_set_m128(_mm_permute_ps(__a.v1, (__imm)),                           \\
                    _mm_permute_ps(__a.v0, (__imm)));                          \\
  })

static __inline__ __m128d
__avx_select4d(__m256d __a, __m256d __b, const int imm8) {
  __m256d_internal a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  switch (imm8 & 0xF) {
    case 0:
    case 4:
      return a.v0;
    case 1:
    case 5:
      return a.v1;
    case 2:
    case 6:
      return b.v0;
    case 3:
    case 7:
      return b.v1;
    default:
      return (__m128d)wasm_i64x2_const_splat(0);
  }
}

static __inline__ __m128 __avx_select4(__m256 __a, __m256 __b, const int imm8) {
  __m256_internal a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  switch (imm8 & 0xF) {
    case 0:
    case 4:
      return a.v0;
    case 1:
    case 5:
      return a.v1;
    case 2:
    case 6:
      return b.v0;
    case 3:
    case 7:
      return b.v1;
    default:
      return (__m128)wasm_i64x2_const_splat(0);
  }
}

static __inline__ __m128i
__avx_select4i(__m256i __a, __m256i __b, const int imm8) {
  __m256i_internal a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  switch (imm8 & 0xF) {
    case 0:
    case 4:
      return a.v0;
    case 1:
    case 5:
      return a.v1;
    case 2:
    case 6:
      return b.v0;
    case 3:
    case 7:
      return b.v1;
    default:
      return wasm_i64x2_const_splat(0);
  }
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_permute2f128_pd(__m256d __a, __m256d __b, const int imm8) {
  __m256d_internal ret;
  ret.v0 = __avx_select4d(__a, __b, imm8);
  ret.v1 = __avx_select4d(__a, __b, imm8 >> 4);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_permute2f128_ps(__m256 __a, __m256 __b, const int imm8) {
  __m256_internal ret;
  ret.v0 = __avx_select4(__a, __b, imm8);
  ret.v1 = __avx_select4(__a, __b, imm8 >> 4);
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_permute2f128_si256(__m256i __a, __m256i __b, const int imm8) {
  __m256i_internal ret;
  ret.v0 = __avx_select4i(__a, __b, imm8);
  ret.v1 = __avx_select4i(__a, __b, imm8 >> 4);
  return __m256i_from_internal(ret);
}

#define _mm256_blend_pd(__A, __B, imm8)                                        \\
  __extension__({                                                              \\
    __m256d_internal __a = __m256d_to_internal(__A);                             \\
    __m256d_internal __b = __m256d_to_internal(__B);                             \\
    _mm256_set_m128d(_mm_blend_pd(__a.v1, __b.v1, (imm8) >> 2),                \\
                     _mm_blend_pd(__a.v0, __b.v0, (imm8)));                    \\
  })

#define _mm256_blend_ps(__A, __B, imm)                                         \\
  __extension__({                                                              \\
    __m256_internal __a = __m256_to_internal(__A);                               \\
    __m256_internal __b = __m256_to_internal(__B);                               \\
    _mm256_set_m128(_mm_blend_ps(__a.v1, __b.v1, (imm) >> 4),                  \\
                    _mm_blend_ps(__a.v0, __b.v0, (imm)));                      \\
  })

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_blendv_pd(__m256d __a, __m256d __b, __m256d __c) {
  __m256d_internal ret, a, b, c;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  c = __m256d_to_internal(__c);
  ret.v0 = _mm_blendv_pd(a.v0, b.v0, c.v0);
  ret.v1 = _mm_blendv_pd(a.v1, b.v1, c.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_blendv_ps(__m256 __a, __m256 __b, __m256 __c) {
  __m256_internal ret, a, b, c;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  c = __m256_to_internal(__c);
  ret.v0 = _mm_blendv_ps(a.v0, b.v0, c.v0);
  ret.v1 = _mm_blendv_ps(a.v1, b.v1, c.v1);
  return __m256_from_internal(ret);
}

#define _mm256_dp_ps(__A, __B, imm)                                            \\
  __extension__({                                                              \\
    __m256_internal __a = __m256_to_internal(__A);                               \\
    __m256_internal __b = __m256_to_internal(__B);                               \\
    _mm256_set_m128(_mm_dp_ps(__a.v1, __b.v1, (imm)),                          \\
                    _mm_dp_ps(__a.v0, __b.v0, (imm)));                         \\
  })

#define _mm256_shuffle_ps(__A, __B, mask)                                      \\
  __extension__({                                                              \\
    __m256_internal __a = __m256_to_internal(__A);                               \\
    __m256_internal __b = __m256_to_internal(__B);                               \\
    _mm256_set_m128(_mm_shuffle_ps(__a.v1, __b.v1, (mask)),                    \\
                    _mm_shuffle_ps(__a.v0, __b.v0, (mask)));                   \\
  })

#define _mm256_shuffle_pd(__A, __B, mask)                                      \\
  __extension__({                                                              \\
    __m256d_internal __a = __m256d_to_internal(__A);                             \\
    __m256d_internal __b = __m256d_to_internal(__B);                             \\
    _mm256_set_m128d(_mm_shuffle_pd(__a.v1, __b.v1, (mask) >> 2),              \\
                     _mm_shuffle_pd(__a.v0, __b.v0, (mask)));                  \\
  })

#define _CMP_EQ_OQ 0
#define _CMP_LT_OS 1
#define _CMP_LE_OS 2
#define _CMP_UNORD_Q 3
#define _CMP_NEQ_UQ 4
#define _CMP_NLT_US 5
#define _CMP_NLE_US 6
#define _CMP_ORD_Q 7
#define _CMP_EQ_UQ 8
#define _CMP_NGE_US 9
#define _CMP_NGT_US 10
#define _CMP_FALSE_OQ 11
#define _CMP_NEQ_OQ 12
#define _CMP_GE_OS 13
#define _CMP_GT_OS 14
#define _CMP_TRUE_UQ 15
#define _CMP_EQ_OS 16
#define _CMP_LT_OQ 17
#define _CMP_LE_OQ 18
#define _CMP_UNORD_S 19
#define _CMP_NEQ_US 20
#define _CMP_NLT_UQ 21
#define _CMP_NLE_UQ 22
#define _CMP_ORD_S 23
#define _CMP_EQ_US 24
#define _CMP_NGE_UQ 25
#define _CMP_NGT_UQ 26
#define _CMP_FALSE_OS 27
#define _CMP_NEQ_OS 28
#define _CMP_GE_OQ 29
#define _CMP_GT_OQ 30
#define _CMP_TRUE_US 31

#define _mm_cmp_pd(__a, __b, __imm)                                            \\
  __extension__({                                                              \\
    __m128d __ret;                                                             \\
    switch ((__imm)) {                                                         \\
      case _CMP_EQ_OQ:                                                         \\
      case _CMP_EQ_OS:                                                         \\
        __ret = _mm_cmpeq_pd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_EQ_UQ:                                                         \\
      case _CMP_EQ_US:                                                         \\
        __ret = _mm_or_pd(_mm_cmpeq_pd((__a), (__b)),                          \\
                          _mm_cmpunord_pd((__a), (__b)));                      \\
        break;                                                                 \\
      case _CMP_LT_OS:                                                         \\
      case _CMP_LT_OQ:                                                         \\
        __ret = _mm_cmplt_pd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_LE_OS:                                                         \\
      case _CMP_LE_OQ:                                                         \\
        __ret = _mm_cmple_pd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_UNORD_Q:                                                       \\
      case _CMP_UNORD_S:                                                       \\
        __ret = _mm_cmpunord_pd((__a), (__b));                                 \\
        break;                                                                 \\
      case _CMP_NEQ_UQ:                                                        \\
      case _CMP_NEQ_US:                                                        \\
        __ret = _mm_cmpneq_pd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NEQ_OQ:                                                        \\
      case _CMP_NEQ_OS:                                                        \\
        __ret = _mm_andnot_pd(_mm_cmpunord_pd((__a), (__b)),                   \\
                              _mm_cmpneq_pd((__a), (__b)));                    \\
        break;                                                                 \\
      case _CMP_NLT_US:                                                        \\
      case _CMP_NLT_UQ:                                                        \\
        __ret = _mm_cmpnlt_pd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_ORD_Q:                                                         \\
      case _CMP_ORD_S:                                                         \\
        __ret = _mm_cmpord_pd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGE_US:                                                        \\
      case _CMP_NGE_UQ:                                                        \\
        __ret = _mm_cmpnge_pd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGT_US:                                                        \\
      case _CMP_NGT_UQ:                                                        \\
        __ret = _mm_cmpngt_pd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_FALSE_OQ:                                                      \\
      case _CMP_FALSE_OS:                                                      \\
        __ret = _mm_setzero_pd();                                              \\
        break;                                                                 \\
      case _CMP_GE_OS:                                                         \\
      case _CMP_GE_OQ:                                                         \\
        __ret = _mm_cmpge_pd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_GT_OS:                                                         \\
      case _CMP_GT_OQ:                                                         \\
        __ret = _mm_cmpgt_pd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_TRUE_UQ:                                                       \\
      case _CMP_TRUE_US:                                                       \\
        __ret = (__m128d)wasm_i8x16_splat(0xFF);                               \\
        break;                                                                 \\
      case _CMP_NLE_US:                                                        \\
      case _CMP_NLE_UQ:                                                        \\
        __ret = _mm_cmpnle_pd((__a), (__b));                                   \\
        break;                                                                 \\
    }                                                                          \\
    __ret;                                                                     \\
  })

#define _mm_cmp_ps(__a, __b, __imm)                                            \\
  __extension__({                                                              \\
    __m128 __ret;                                                              \\
    switch ((__imm)) {                                                         \\
      case _CMP_EQ_OQ:                                                         \\
      case _CMP_EQ_OS:                                                         \\
        __ret = _mm_cmpeq_ps((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_EQ_UQ:                                                         \\
      case _CMP_EQ_US:                                                         \\
        __ret = _mm_or_ps(_mm_cmpeq_ps((__a), (__b)),                          \\
                          _mm_cmpunord_ps((__a), (__b)));                      \\
        break;                                                                 \\
      case _CMP_LT_OS:                                                         \\
      case _CMP_LT_OQ:                                                         \\
        __ret = _mm_cmplt_ps((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_LE_OS:                                                         \\
      case _CMP_LE_OQ:                                                         \\
        __ret = _mm_cmple_ps((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_UNORD_Q:                                                       \\
      case _CMP_UNORD_S:                                                       \\
        __ret = _mm_cmpunord_ps((__a), (__b));                                 \\
        break;                                                                 \\
      case _CMP_NEQ_UQ:                                                        \\
      case _CMP_NEQ_US:                                                        \\
        __ret = _mm_cmpneq_ps((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NEQ_OQ:                                                        \\
      case _CMP_NEQ_OS:                                                        \\
        __ret = _mm_andnot_ps(_mm_cmpunord_ps((__a), (__b)),                   \\
                              _mm_cmpneq_ps((__a), (__b)));                    \\
        break;                                                                 \\
      case _CMP_NLT_US:                                                        \\
      case _CMP_NLT_UQ:                                                        \\
        __ret = _mm_cmpnlt_ps((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_ORD_Q:                                                         \\
      case _CMP_ORD_S:                                                         \\
        __ret = _mm_cmpord_ps((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGE_US:                                                        \\
      case _CMP_NGE_UQ:                                                        \\
        __ret = _mm_cmpnge_ps((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGT_US:                                                        \\
      case _CMP_NGT_UQ:                                                        \\
        __ret = _mm_cmpngt_ps((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_FALSE_OQ:                                                      \\
      case _CMP_FALSE_OS:                                                      \\
        __ret = _mm_setzero_ps();                                              \\
        break;                                                                 \\
      case _CMP_GE_OS:                                                         \\
      case _CMP_GE_OQ:                                                         \\
        __ret = _mm_cmpge_ps((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_GT_OS:                                                         \\
      case _CMP_GT_OQ:                                                         \\
        __ret = _mm_cmpgt_ps((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_TRUE_UQ:                                                       \\
      case _CMP_TRUE_US:                                                       \\
        __ret = (__m128)wasm_i8x16_splat(0xFF);                                \\
        break;                                                                 \\
      case _CMP_NLE_US:                                                        \\
      case _CMP_NLE_UQ:                                                        \\
        __ret = _mm_cmpnle_ps((__a), (__b));                                   \\
        break;                                                                 \\
    }                                                                          \\
    __ret;                                                                     \\
  })

#define _mm_cmp_sd(__a, __b, __imm)                                            \\
  __extension__({                                                              \\
    __m128d __ret;                                                             \\
    switch ((__imm)) {                                                         \\
      case _CMP_EQ_OQ:                                                         \\
      case _CMP_EQ_OS:                                                         \\
        __ret = _mm_cmpeq_sd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_EQ_UQ:                                                         \\
      case _CMP_EQ_US:                                                         \\
        __ret = _mm_move_sd((__a),                                             \\
                            _mm_or_pd(_mm_cmpeq_sd((__a), (__b)),              \\
                                      _mm_cmpunord_sd((__a), (__b))));         \\
        break;                                                                 \\
      case _CMP_LT_OS:                                                         \\
      case _CMP_LT_OQ:                                                         \\
        __ret = _mm_cmplt_sd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_LE_OS:                                                         \\
      case _CMP_LE_OQ:                                                         \\
        __ret = _mm_cmple_sd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_UNORD_Q:                                                       \\
      case _CMP_UNORD_S:                                                       \\
        __ret = _mm_cmpunord_sd((__a), (__b));                                 \\
        break;                                                                 \\
      case _CMP_NEQ_UQ:                                                        \\
      case _CMP_NEQ_US:                                                        \\
        __ret = _mm_cmpneq_sd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NEQ_OQ:                                                        \\
      case _CMP_NEQ_OS:                                                        \\
        __ret = _mm_move_sd((__a),                                             \\
                            _mm_andnot_pd(_mm_cmpunord_sd((__a), (__b)),       \\
                                          _mm_cmpneq_sd((__a), (__b))));       \\
        break;                                                                 \\
      case _CMP_NLT_US:                                                        \\
      case _CMP_NLT_UQ:                                                        \\
        __ret = _mm_cmpnlt_sd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_ORD_Q:                                                         \\
      case _CMP_ORD_S:                                                         \\
        __ret = _mm_cmpord_sd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGE_US:                                                        \\
      case _CMP_NGE_UQ:                                                        \\
        __ret = _mm_cmpnge_sd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGT_US:                                                        \\
      case _CMP_NGT_UQ:                                                        \\
        __ret = _mm_cmpngt_sd((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_FALSE_OQ:                                                      \\
      case _CMP_FALSE_OS:                                                      \\
        __ret = _mm_move_sd((__a), _mm_setzero_pd());                          \\
        break;                                                                 \\
      case _CMP_GE_OS:                                                         \\
      case _CMP_GE_OQ:                                                         \\
        __ret = _mm_cmpge_sd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_GT_OS:                                                         \\
      case _CMP_GT_OQ:                                                         \\
        __ret = _mm_cmpgt_sd((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_TRUE_UQ:                                                       \\
      case _CMP_TRUE_US:                                                       \\
        __ret = _mm_move_sd((__a), (__m128d)wasm_i8x16_splat(0xFF));           \\
        break;                                                                 \\
      case _CMP_NLE_US:                                                        \\
      case _CMP_NLE_UQ:                                                        \\
        __ret = _mm_cmpnle_sd((__a), (__b));                                   \\
        break;                                                                 \\
    }                                                                          \\
    __ret;                                                                     \\
  })

#define _mm_cmp_ss(__a, __b, __imm)                                            \\
  __extension__({                                                              \\
    __m128 __ret;                                                              \\
    switch ((__imm)) {                                                         \\
      case _CMP_EQ_OQ:                                                         \\
      case _CMP_EQ_OS:                                                         \\
        __ret = _mm_cmpeq_ss((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_EQ_UQ:                                                         \\
      case _CMP_EQ_US:                                                         \\
        __ret = _mm_move_ss((__a),                                             \\
                            _mm_or_ps(_mm_cmpeq_ss((__a), (__b)),              \\
                                      _mm_cmpunord_ss((__a), (__b))));         \\
        break;                                                                 \\
      case _CMP_LT_OS:                                                         \\
      case _CMP_LT_OQ:                                                         \\
        __ret = _mm_cmplt_ss((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_LE_OS:                                                         \\
      case _CMP_LE_OQ:                                                         \\
        __ret = _mm_cmple_ss((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_UNORD_Q:                                                       \\
      case _CMP_UNORD_S:                                                       \\
        __ret = _mm_cmpunord_ss((__a), (__b));                                 \\
        break;                                                                 \\
      case _CMP_NEQ_UQ:                                                        \\
      case _CMP_NEQ_US:                                                        \\
        __ret = _mm_cmpneq_ss((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NEQ_OQ:                                                        \\
      case _CMP_NEQ_OS:                                                        \\
        __ret = _mm_move_ss((__a),                                             \\
                            _mm_andnot_ps(_mm_cmpunord_ss((__a), (__b)),       \\
                                          _mm_cmpneq_ss((__a), (__b))));       \\
        break;                                                                 \\
      case _CMP_NLT_US:                                                        \\
      case _CMP_NLT_UQ:                                                        \\
        __ret = _mm_cmpnlt_ss((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_ORD_Q:                                                         \\
      case _CMP_ORD_S:                                                         \\
        __ret = _mm_cmpord_ss((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGE_US:                                                        \\
      case _CMP_NGE_UQ:                                                        \\
        __ret = _mm_cmpnge_ss((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_NGT_US:                                                        \\
      case _CMP_NGT_UQ:                                                        \\
        __ret = _mm_cmpngt_ss((__a), (__b));                                   \\
        break;                                                                 \\
      case _CMP_FALSE_OQ:                                                      \\
      case _CMP_FALSE_OS:                                                      \\
        __ret = _mm_move_ss((__a), _mm_setzero_ps());                          \\
        break;                                                                 \\
      case _CMP_GE_OS:                                                         \\
      case _CMP_GE_OQ:                                                         \\
        __ret = _mm_cmpge_ss((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_GT_OS:                                                         \\
      case _CMP_GT_OQ:                                                         \\
        __ret = _mm_cmpgt_ss((__a), (__b));                                    \\
        break;                                                                 \\
      case _CMP_TRUE_UQ:                                                       \\
      case _CMP_TRUE_US:                                                       \\
        __ret = _mm_move_ss((__a), (__m128)wasm_i8x16_splat(0xFF));            \\
        break;                                                                 \\
      case _CMP_NLE_US:                                                        \\
      case _CMP_NLE_UQ:                                                        \\
        __ret = _mm_cmpnle_ss((__a), (__b));                                   \\
        break;                                                                 \\
    }                                                                          \\
    __ret;                                                                     \\
  })

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_cmp_pd(__m256d __a, __m256d __b, const int imm8) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_cmp_pd(a.v0, b.v0, imm8);
  ret.v1 = _mm_cmp_pd(a.v1, b.v1, imm8);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_cmp_ps(__m256 __a, __m256 __b, const int imm8) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_cmp_ps(a.v0, b.v0, imm8);
  ret.v1 = _mm_cmp_ps(a.v1, b.v1, imm8);
  return __m256_from_internal(ret);
}

#define _mm256_extract_epi32(__A, N)                                           \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    ((N) & 0x7) < 4 ? _mm_extract_epi32(__a.v0, (N) & 0x3)                     \\
                    : _mm_extract_epi32(__a.v1, (N) & 0x3);                    \\
  })

#define _mm256_extract_epi16(__A, N)                                           \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    ((N) & 0xF) < 8 ? _mm_extract_epi16(__a.v0, (N) & 0x7)                     \\
                    : _mm_extract_epi16(__a.v1, (N) & 0x7);                    \\
  })

#define _mm256_extract_epi8(__A, N)                                            \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    ((N) & 0x1F) < 16 ? _mm_extract_epi8(__a.v0, (N) & 0xF)                    \\
                      : _mm_extract_epi8(__a.v1, (N) & 0xF);                   \\
  })

#define _mm256_extract_epi64(__A, N)                                           \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    ((N) & 0x3) < 2 ? _mm_extract_epi64(__a.v0, (N) & 0x1)                     \\
                    : _mm_extract_epi64(__a.v1, (N) & 0x1);                    \\
  })

#define _mm256_insert_epi32(__A, __I, N)                                       \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    int32_t __i = (__I);                                                       \\
    ((N) & 0x7) < 4                                                            \\
      ? _mm256_set_m128i(__a.v1, _mm_insert_epi32(__a.v0, __i, (N) & 0x3))     \\
      : _mm256_set_m128i(_mm_insert_epi32(__a.v1, __i, (N) & 0x3), __a.v0);    \\
  })

#define _mm256_insert_epi16(__A, __I, N)                                       \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    int16_t __i = (__I);                                                       \\
    ((N) & 0xF) < 8                                                            \\
      ? _mm256_set_m128i(__a.v1, _mm_insert_epi16(__a.v0, __i, (N) & 0x7))     \\
      : _mm256_set_m128i(_mm_insert_epi16(__a.v1, __i, (N) & 0x7), __a.v0);    \\
  })

#define _mm256_insert_epi8(__A, __I, N)                                        \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    int8_t __i = (__I);                                                        \\
    ((N) & 0x1F) < 16                                                          \\
      ? _mm256_set_m128i(__a.v1, _mm_insert_epi8(__a.v0, __i, (N) & 0xF))      \\
      : _mm256_set_m128i(_mm_insert_epi8(__a.v1, __i, (N) & 0xF), __a.v0);     \\
  })

#define _mm256_insert_epi64(__A, __I, N)                                       \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    int64_t __i = (__I);                                                       \\
    ((N) & 0x3) < 2                                                            \\
      ? _mm256_set_m128i(__a.v1, _mm_insert_epi64(__a.v0, __i, (N) & 0x1))     \\
      : _mm256_set_m128i(_mm_insert_epi64(__a.v1, __i, (N) & 0x1), __a.v0);    \\
  })

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi32_pd(__m128i __a) {
  __m256d_internal ret;
  ret.v0 = _mm_cvtepi32_pd(__a);
  __m128i __a1 = wasm_i32x4_shuffle(__a, __a, 2, 3, 0, 0);
  ret.v1 = _mm_cvtepi32_pd(__a1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi32_ps(__m256i __a) {
  __m256_internal ret;
  __m256i_internal a = __m256i_to_internal(__a);
  ret.v0 = _mm_cvtepi32_ps(a.v0);
  ret.v1 = _mm_cvtepi32_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm256_cvtpd_ps(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  __m128 low = _mm_cvtpd_ps(a.v0);
  __m128 high = _mm_cvtpd_ps(a.v1);
  __m128 ret = (__m128)wasm_i32x4_shuffle(low, high, 0, 1, 4, 5);
  return ret;
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtps_epi32(__m256 __a) {
  __m256i_internal ret;
  __m256_internal a = __m256_to_internal(__a);
  ret.v0 = _mm_cvtps_epi32(a.v0);
  ret.v1 = _mm_cvtps_epi32(a.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_cvtps_pd(__m128 __a) {
  __m256d_internal ret;
  ret.v0 = _mm_cvtps_pd(__a);
  __m128 __a1 = (__m128)wasm_i32x4_shuffle(__a, __a, 2, 3, 0, 0);
  ret.v1 = _mm_cvtps_pd(__a1);
  return __m256d_from_internal(ret);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm256_cvttpd_epi32(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  __m128i low = _mm_cvttpd_epi32(a.v0);
  __m128i high = _mm_cvttpd_epi32(a.v1);
  __m128i ret = wasm_i32x4_shuffle(low, high, 0, 1, 4, 5);
  return ret;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtpd_epi32(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  __m128i low = _mm_cvtpd_epi32(a.v0);
  __m128i high = _mm_cvtpd_epi32(a.v1);
  __m128i ret = wasm_i32x4_shuffle(low, high, 0, 1, 4, 5);
  return ret;
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvttps_epi32(__m256 __a) {
  __m256i_internal ret;
  __m256_internal a = __m256_to_internal(__a);
  ret.v0 = _mm_cvttps_epi32(a.v0);
  ret.v1 = _mm_cvttps_epi32(a.v1);
  return __m256i_from_internal(ret);
}

static __inline__ double __attribute__((__always_inline__, __nodebug__))
_mm256_cvtsd_f64(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  return _mm_cvtsd_f64(a.v0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_cvtsi256_si32(__m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  return _mm_cvtsi128_si32(a.v0);
}

static __inline__ float __attribute__((__always_inline__, __nodebug__))
_mm256_cvtss_f32(__m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  return _mm_cvtss_f32(a.v0);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_movehdup_ps(__m256 __a) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_movehdup_ps(a.v0);
  ret.v1 = _mm_movehdup_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_moveldup_ps(__m256 __a) {
  __m256_internal ret, a;
  a = __m256_to_internal(__a);
  ret.v0 = _mm_moveldup_ps(a.v0);
  ret.v1 = _mm_moveldup_ps(a.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_movedup_pd(__m256d __a) {
  __m256d_internal ret, a;
  a = __m256d_to_internal(__a);
  ret.v0 = _mm_movedup_pd(a.v0);
  ret.v1 = _mm_movedup_pd(a.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_unpackhi_pd(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_pd(__m256d __a, __m256d __b) {
  __m256d_internal ret, a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  ret.v0 = _mm_unpacklo_pd(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_pd(a.v1, b.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_unpackhi_ps(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_ps(__m256 __a, __m256 __b) {
  __m256_internal ret, a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  ret.v0 = _mm_unpacklo_ps(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_ps(a.v1, b.v1);
  return __m256_from_internal(ret);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testz_pd(__m128d __a, __m128d __b) {
  v128_t __m =
    wasm_u64x2_shr(wasm_v128_not(wasm_v128_and((v128_t)__a, (v128_t)__b)), 63);
  return wasm_i64x2_extract_lane(__m, 0) & wasm_i64x2_extract_lane(__m, 1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testc_pd(__m128d __a, __m128d __b) {
  v128_t __m =
    wasm_u64x2_shr(wasm_v128_or(wasm_v128_not((v128_t)__b), (v128_t)__a), 63);
  return wasm_i64x2_extract_lane(__m, 0) & wasm_i64x2_extract_lane(__m, 1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testnzc_pd(__m128d __a, __m128d __b) {
  v128_t __m = wasm_u64x2_shr(wasm_v128_and((v128_t)__a, (v128_t)__b), 63);
  v128_t __m2 = wasm_u64x2_shr(wasm_v128_andnot((v128_t)__b, (v128_t)__a), 63);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) &
         (wasm_i64x2_extract_lane(__m2, 0) | wasm_i64x2_extract_lane(__m2, 1));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testz_ps(__m128 __a, __m128 __b) {
  v128_t __m =
    wasm_u32x4_shr(wasm_v128_not(wasm_v128_and((v128_t)__a, (v128_t)__b)), 31);
  __m = wasm_v128_and(__m, (v128_t)_mm_movehl_ps((__m128)__m, (__m128)__m));
  __m = wasm_v128_and(__m, _mm_shuffle_epi32(__m, _MM_SHUFFLE(3, 2, 0, 1)));
  return wasm_i32x4_extract_lane(__m, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testc_ps(__m128 __a, __m128 __b) {
  v128_t __m =
    wasm_u32x4_shr(wasm_v128_or(wasm_v128_not((v128_t)__b), (v128_t)__a), 31);
  __m = wasm_v128_and(__m, (v128_t)_mm_movehl_ps((__m128)__m, (__m128)__m));
  __m = wasm_v128_and(__m, _mm_shuffle_epi32(__m, _MM_SHUFFLE(3, 2, 0, 1)));
  return wasm_i32x4_extract_lane(__m, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testnzc_ps(__m128 __a, __m128 __b) {
  v128_t __m = wasm_u32x4_shr(wasm_v128_and((v128_t)__a, (v128_t)__b), 31);
  v128_t __m2 = wasm_u32x4_shr(wasm_v128_andnot((v128_t)__b, (v128_t)__a), 31);

  __m = wasm_v128_or(__m, (v128_t)_mm_movehl_ps((__m128)__m, (__m128)__m));
  __m2 = wasm_v128_or(__m2, (v128_t)_mm_movehl_ps((__m128)__m2, (__m128)__m2));
  __m = wasm_v128_or(__m, _mm_shuffle_epi32(__m, _MM_SHUFFLE(3, 2, 0, 1)));
  __m2 = wasm_v128_or(__m2, _mm_shuffle_epi32(__m2, _MM_SHUFFLE(3, 2, 0, 1)));

  return wasm_i32x4_extract_lane(__m, 0) & wasm_i32x4_extract_lane(__m2, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testz_pd(__m256d __a, __m256d __b) {
  __m256d_internal a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  return _mm_testz_pd(a.v0, b.v0) & _mm_testz_pd(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testc_pd(__m256d __a, __m256d __b) {
  __m256d_internal a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  return _mm_testc_pd(a.v0, b.v0) & _mm_testc_pd(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testnzc_pd(__m256d __a, __m256d __b) {
  __m256d_internal a, b;
  a = __m256d_to_internal(__a);
  b = __m256d_to_internal(__b);
  v128_t __m =
    wasm_u64x2_shr(wasm_v128_and((v128_t)a.v0, (v128_t)b.v0), 63);
  v128_t __m1 =
    wasm_u64x2_shr(wasm_v128_and((v128_t)a.v1, (v128_t)b.v1), 63);
  v128_t __m2 =
    wasm_u64x2_shr(wasm_v128_andnot((v128_t)b.v0, (v128_t)a.v0), 63);
  v128_t __m3 =
    wasm_u64x2_shr(wasm_v128_andnot((v128_t)b.v1, (v128_t)a.v1), 63);
  return wasm_v128_any_true(wasm_v128_or(__m, __m1)) &
         wasm_v128_any_true(wasm_v128_or(__m2, __m3));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testz_ps(__m256 __a, __m256 __b) {
  __m256_internal a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  return _mm_testz_ps(a.v0, b.v0) & _mm_testz_ps(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testc_ps(__m256 __a, __m256 __b) {
  __m256_internal a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  return _mm_testc_ps(a.v0, b.v0) & _mm_testc_ps(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testnzc_ps(__m256 __a, __m256 __b) {
  __m256_internal a, b;
  a = __m256_to_internal(__a);
  b = __m256_to_internal(__b);
  v128_t __m =
    wasm_u32x4_shr(wasm_v128_and((v128_t)a.v0, (v128_t)b.v0), 31);
  v128_t __m1 =
    wasm_u32x4_shr(wasm_v128_and((v128_t)a.v1, (v128_t)b.v1), 31);
  v128_t __m2 =
    wasm_u32x4_shr(wasm_v128_andnot((v128_t)b.v0, (v128_t)a.v0), 31);
  v128_t __m3 =
    wasm_u32x4_shr(wasm_v128_andnot((v128_t)b.v1, (v128_t)a.v1), 31);

  return wasm_v128_any_true(wasm_v128_or(__m, __m1)) &
         wasm_v128_any_true(wasm_v128_or(__m2, __m3));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testz_si256(__m256i __a, __m256i __b) {
  __m256i_internal a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  return _mm_testz_si128(a.v0, b.v0) & _mm_testz_si128(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testc_si256(__m256i __a, __m256i __b) {
  __m256i_internal a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  return _mm_testc_si128(a.v0, b.v0) & _mm_testc_si128(a.v1, b.v1);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_testnzc_si256(__m256i __a, __m256i __b) {
  __m256i_internal a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  v128_t __m = wasm_v128_and(a.v0, b.v0);
  v128_t __m1 = wasm_v128_and(a.v1, b.v1);
  v128_t __m2 = wasm_v128_andnot(b.v0, a.v0);
  v128_t __m3 = wasm_v128_andnot(b.v1, a.v1);
  return wasm_v128_any_true(wasm_v128_or(__m, __m1)) &
         wasm_v128_any_true(wasm_v128_or(__m2, __m3));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_movemask_pd(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  return _mm_movemask_pd(a.v0) | (_mm_movemask_pd(a.v1) << 2);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_movemask_ps(__m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  return _mm_movemask_ps(a.v0) | (_mm_movemask_ps(a.v1) << 4);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_zeroall(void) {
  // Do nothing
  // when porting any assembly code that would have calls to these functions
  // around, that assembly code in the first place will not compile.
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_zeroupper(void) {
  // Do nothing
  // when porting any assembly code that would have calls to these functions
  // around, that assembly code in the first place will not compile.
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_broadcast_ss(float const* __a) {
  return (__m128)wasm_v128_load32_splat(__a);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_broadcast_sd(double const* __a) {
  __m256d_internal ret;
  ret.v1 = ret.v0 = (__m128d)wasm_v128_load64_splat(__a);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_broadcast_ss(float const* __a) {
  __m256_internal ret;
  ret.v1 = ret.v0 = _mm_broadcast_ss(__a);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_broadcast_pd(__m128d const* __a) {
  __m256d_internal ret;
  ret.v1 = ret.v0 = (__m128d)wasm_v128_load(__a);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_broadcast_ps(__m128 const* __a) {
  __m256_internal ret;
  ret.v1 = ret.v0 = (__m128)wasm_v128_load(__a);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_load_pd(double const* __p) {
  __m256d_internal ret;
  ret.v0 = _mm_load_pd(__p);
  ret.v1 = _mm_load_pd(__p + 2);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_load_ps(float const* __p) {
  __m256_internal ret;
  ret.v0 = _mm_load_ps(__p);
  ret.v1 = _mm_load_ps(__p + 4);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_loadu_pd(double const* __p) {
  __m256d_internal ret;
  ret.v0 = _mm_loadu_pd(__p);
  ret.v1 = _mm_loadu_pd(__p + 2);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_loadu_ps(float const* __p) {
  __m256_internal ret;
  ret.v0 = _mm_loadu_ps(__p);
  ret.v1 = _mm_loadu_ps(__p + 4);
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_load_si256(__m256i const* __p) {
  __m256i_internal ret;
  ret.v0 = _mm_load_si128((__m128i const*)__p);
  ret.v1 = _mm_load_si128(((__m128i const*)__p) + 1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_loadu_si256(__m256i_u const* __p) {
  __m256i_internal ret;
  ret.v0 = _mm_loadu_si128((__m128i const*)__p);
  ret.v1 = _mm_loadu_si128(((__m128i const*)__p) + 1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_lddqu_si256(__m256i_u const* __p) {
  __m256i_internal ret;
  ret.v0 = _mm_lddqu_si128((__m128i const*)__p);
  ret.v1 = _mm_lddqu_si128(((__m128i const*)__p) + 1);
  return __m256i_from_internal(ret);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_store_pd(double* __p, __m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  _mm_store_pd(__p, a.v0);
  _mm_store_pd(__p + 2, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_store_ps(float* __p, __m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  _mm_store_ps(__p, a.v0);
  _mm_store_ps(__p + 4, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu_pd(double* __p, __m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  _mm_storeu_pd(__p, a.v0);
  _mm_storeu_pd(__p + 2, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu_ps(float* __p, __m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  _mm_storeu_ps(__p, a.v0);
  _mm_storeu_ps(__p + 4, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_store_si256(__m256i* __p, __m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  _mm_store_si128((__m128i*)__p, a.v0);
  _mm_store_si128(((__m128i*)__p) + 1, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu_si256(__m256i_u* __p, __m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  _mm_storeu_si128((__m128i*)__p, a.v0);
  _mm_storeu_si128(((__m128i*)__p) + 1, a.v1);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_maskload_pd(double const* __p, __m128i __m) {
  // This may cause an out-of-bounds memory load since we first load and
  // then mask, but since there are no segmentation faults in Wasm memory
  // accesses, that is ok (as long as we are within the heap bounds -
  // a negligible limitation in practice)
  return _mm_and_pd(_mm_load_pd(__p), (__m128d)wasm_i64x2_shr(__m, 63));
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_maskload_pd(double const* __p, __m256i __m) {
  __m256d_internal ret;
  __m256i_internal m = __m256i_to_internal(__m);
  ret.v0 = _mm_maskload_pd(__p, m.v0);
  ret.v1 = _mm_maskload_pd(__p + 2, m.v1);
  return __m256d_from_internal(ret);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_maskload_ps(float const* __p, __m128i __m) {
  // This may cause an out-of-bounds memory load since we first load and
  // then mask, but since there are no segmentation faults in Wasm memory
  // accesses, that is ok (as long as we are within the heap bounds -
  // a negligible limitation in practice)
  return _mm_and_ps(_mm_load_ps(__p), (__m128)_mm_srai_epi32(__m, 31));
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_maskload_ps(float const* __p, __m256i __m) {
  __m256_internal ret;
  __m256i_internal m = __m256i_to_internal(__m);
  ret.v0 = _mm_maskload_ps(__p, m.v0);
  ret.v1 = _mm_maskload_ps(__p + 4, m.v1);
  return __m256_from_internal(ret);
}

static __inline__ void
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_maskstore_ps(float* __p, __m128i __m, __m128 __a) {
  if ((wasm_i32x4_extract_lane(__m, 0) & 0x80000000ull) != 0)
    __p[0] = wasm_f32x4_extract_lane((v128_t)__a, 0);
  if ((wasm_i32x4_extract_lane(__m, 1) & 0x80000000ull) != 0)
    __p[1] = wasm_f32x4_extract_lane((v128_t)__a, 1);
  if ((wasm_i32x4_extract_lane(__m, 2) & 0x80000000ull) != 0)
    __p[2] = wasm_f32x4_extract_lane((v128_t)__a, 2);
  if ((wasm_i32x4_extract_lane(__m, 3) & 0x80000000ull) != 0)
    __p[3] = wasm_f32x4_extract_lane((v128_t)__a, 3);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_maskstore_ps(float* __p, __m256i __m, __m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  __m256i_internal m = __m256i_to_internal(__m);
  _mm_maskstore_ps(__p, m.v0, a.v0);
  _mm_maskstore_ps(__p + 4, m.v1, a.v1);
}

static __inline__ void
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_maskstore_pd(double* __p, __m128i __m, __m128d __a) {
  if ((wasm_i64x2_extract_lane(__m, 0) & 0x8000000000000000ull) != 0)
    __p[0] = wasm_f64x2_extract_lane((v128_t)__a, 0);
  if ((wasm_i64x2_extract_lane(__m, 1) & 0x8000000000000000ull) != 0)
    __p[1] = wasm_f64x2_extract_lane((v128_t)__a, 1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_maskstore_pd(double* __p, __m256i __m, __m256d __a) {
  __m256i_internal m = __m256i_to_internal(__m);
  __m256d_internal a = __m256d_to_internal(__a);
  _mm_maskstore_pd(__p, m.v0, a.v0);
  _mm_maskstore_pd(__p + 2, m.v1, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_stream_si256(void* __a, __m256i __b) {
  __m256i_internal b = __m256i_to_internal(__b);
  _mm_stream_si128((__m128i*)__a, b.v0);
  _mm_stream_si128(((__m128i*)__a) + 1, b.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_stream_pd(void* __a, __m256d __b) {
  __m256d_internal b = __m256d_to_internal(__b);
  _mm_stream_pd((double*)__a, b.v0);
  _mm_stream_pd(((double*)__a) + 2, b.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_stream_ps(void* __p, __m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  _mm_stream_ps((float*)__p, a.v0);
  _mm_stream_ps(((float*)__p) + 4, a.v1);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_undefined_pd(void) {
  __m256d val;
  return val;
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_undefined_ps(void) {
  __m256 val;
  return val;
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_undefined_si256(void) {
  __m256i val;
  return val;
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_set_pd(double __a, double __b, double __c, double __d) {
  __m256d_internal ret;
  ret.v0 = _mm_set_pd(__c, __d);
  ret.v1 = _mm_set_pd(__a, __b);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_set_ps(float __a,
              float __b,
              float __c,
              float __d,
              float __e,
              float __f,
              float __g,
              float __h) {
  __m256_internal ret;
  ret.v0 = _mm_set_ps(__e, __f, __g, __h);
  ret.v1 = _mm_set_ps(__a, __b, __c, __d);
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set_epi32(int __i0,
                 int __i1,
                 int __i2,
                 int __i3,
                 int __i4,
                 int __i5,
                 int __i6,
                 int __i7) {
  __m256i_internal ret;
  ret.v0 = _mm_set_epi32(__i4, __i5, __i6, __i7);
  ret.v1 = _mm_set_epi32(__i0, __i1, __i2, __i3);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set_epi16(short __w15,
                 short __w14,
                 short __w13,
                 short __w12,
                 short __w11,
                 short __w10,
                 short __w09,
                 short __w08,
                 short __w07,
                 short __w06,
                 short __w05,
                 short __w04,
                 short __w03,
                 short __w02,
                 short __w01,
                 short __w00) {
  __m256i_internal ret;
  ret.v0 =
    _mm_set_epi16(__w07, __w06, __w05, __w04, __w03, __w02, __w01, __w00);
  ret.v1 =
    _mm_set_epi16(__w15, __w14, __w13, __w12, __w11, __w10, __w09, __w08);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set_epi8(char __b31,
                char __b30,
                char __b29,
                char __b28,
                char __b27,
                char __b26,
                char __b25,
                char __b24,
                char __b23,
                char __b22,
                char __b21,
                char __b20,
                char __b19,
                char __b18,
                char __b17,
                char __b16,
                char __b15,
                char __b14,
                char __b13,
                char __b12,
                char __b11,
                char __b10,
                char __b09,
                char __b08,
                char __b07,
                char __b06,
                char __b05,
                char __b04,
                char __b03,
                char __b02,
                char __b01,
                char __b00) {
  __m256i_internal ret;
  ret.v0 = _mm_set_epi8(__b15,
                        __b14,
                        __b13,
                        __b12,
                        __b11,
                        __b10,
                        __b09,
                        __b08,
                        __b07,
                        __b06,
                        __b05,
                        __b04,
                        __b03,
                        __b02,
                        __b01,
                        __b00);
  ret.v1 = _mm_set_epi8(__b31,
                        __b30,
                        __b29,
                        __b28,
                        __b27,
                        __b26,
                        __b25,
                        __b24,
                        __b23,
                        __b22,
                        __b21,
                        __b20,
                        __b19,
                        __b18,
                        __b17,
                        __b16);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set_epi64x(long long __a, long long __b, long long __c, long long __d) {
  __m256i_internal ret;
  ret.v0 = _mm_set_epi64x(__c, __d);
  ret.v1 = _mm_set_epi64x(__a, __b);
  return __m256i_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_setr_pd(double __a, double __b, double __c, double __d) {
  return _mm256_set_pd(__d, __c, __b, __a);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_setr_ps(float __a,
               float __b,
               float __c,
               float __d,
               float __e,
               float __f,
               float __g,
               float __h) {
  return _mm256_set_ps(__h, __g, __f, __e, __d, __c, __b, __a);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setr_epi32(int __i0,
                  int __i1,
                  int __i2,
                  int __i3,
                  int __i4,
                  int __i5,
                  int __i6,
                  int __i7) {
  return _mm256_set_epi32(__i7, __i6, __i5, __i4, __i3, __i2, __i1, __i0);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setr_epi16(short __w15,
                  short __w14,
                  short __w13,
                  short __w12,
                  short __w11,
                  short __w10,
                  short __w09,
                  short __w08,
                  short __w07,
                  short __w06,
                  short __w05,
                  short __w04,
                  short __w03,
                  short __w02,
                  short __w01,
                  short __w00) {
  return _mm256_set_epi16(__w00,
                          __w01,
                          __w02,
                          __w03,
                          __w04,
                          __w05,
                          __w06,
                          __w07,
                          __w08,
                          __w09,
                          __w10,
                          __w11,
                          __w12,
                          __w13,
                          __w14,
                          __w15);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setr_epi8(char __b31,
                 char __b30,
                 char __b29,
                 char __b28,
                 char __b27,
                 char __b26,
                 char __b25,
                 char __b24,
                 char __b23,
                 char __b22,
                 char __b21,
                 char __b20,
                 char __b19,
                 char __b18,
                 char __b17,
                 char __b16,
                 char __b15,
                 char __b14,
                 char __b13,
                 char __b12,
                 char __b11,
                 char __b10,
                 char __b09,
                 char __b08,
                 char __b07,
                 char __b06,
                 char __b05,
                 char __b04,
                 char __b03,
                 char __b02,
                 char __b01,
                 char __b00) {
  return _mm256_set_epi8(__b00,
                         __b01,
                         __b02,
                         __b03,
                         __b04,
                         __b05,
                         __b06,
                         __b07,
                         __b08,
                         __b09,
                         __b10,
                         __b11,
                         __b12,
                         __b13,
                         __b14,
                         __b15,
                         __b16,
                         __b17,
                         __b18,
                         __b19,
                         __b20,
                         __b21,
                         __b22,
                         __b23,
                         __b24,
                         __b25,
                         __b26,
                         __b27,
                         __b28,
                         __b29,
                         __b30,
                         __b31);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setr_epi64x(long long __a, long long __b, long long __c, long long __d) {
  return _mm256_set_epi64x(__d, __c, __b, __a);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_set1_pd(double __w) {
  __m256d_internal ret;
  ret.v1 = ret.v0 = (__m128d)wasm_f64x2_splat(__w);
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_set1_ps(float __w) {
  __m256_internal ret;
  ret.v1 = ret.v0 = (__m128)wasm_f32x4_splat(__w);
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set1_epi32(int __i) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = wasm_i32x4_splat(__i);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set1_epi16(short __w) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = wasm_i16x8_splat(__w);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set1_epi8(char __b) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = wasm_i8x16_splat(__b);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set1_epi64x(long long __q) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = wasm_i64x2_splat(__q);
  return __m256i_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_setzero_pd(void) {
  __m256d_internal ret;
  ret.v1 = ret.v0 = _mm_setzero_pd();
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_setzero_ps(void) {
  __m256_internal ret;
  ret.v1 = ret.v0 = _mm_setzero_ps();
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setzero_si256(void) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = _mm_setzero_si128();
  return __m256i_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_castpd_ps(__m256d __a) {
  union __m256_data ret;
  ret.double_view = __a;
  return ret.float_view;
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_castpd_si256(__m256d __a) {
  union __m256_data ret;
  ret.double_view = __a;
  return ret.int_view;
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_castps_pd(__m256 __a) {
  union __m256_data ret;
  ret.float_view = __a;
  return ret.double_view;
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_castps_si256(__m256 __a) {
  union __m256_data ret;
  ret.float_view = __a;
  return ret.int_view;
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_castsi256_ps(__m256i __a) {
  union __m256_data ret;
  ret.int_view = __a;
  return ret.float_view;
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_castsi256_pd(__m256i __a) {
  union __m256_data ret;
  ret.int_view = __a;
  return ret.double_view;
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm256_castpd256_pd128(__m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  return a.v0;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm256_castps256_ps128(__m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  return a.v0;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm256_castsi256_si128(__m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  return a.v0;
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_castpd128_pd256(__m128d __a) {
  __m256d_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_pd();
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_castps128_ps256(__m128 __a) {
  __m256_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_ps();
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_castsi128_si256(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_si128();
  return __m256i_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_zextpd128_pd256(__m128d __a) {
  __m256d_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_pd();
  return __m256d_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_zextps128_ps256(__m128 __a) {
  __m256_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_ps();
  return __m256_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_zextsi128_si256(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = __a;
  ret.v1 = _mm_setzero_si128();
  return __m256i_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_insertf128_ps(__m256 __a, __m128 __b, const int imm8) {
  __m256_internal ret = __m256_to_internal(__a);
  if (imm8 & 0x1) {
    ret.v1 = __b;
  } else {
    ret.v0 = __b;
  }
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_insertf128_pd(__m256d __a, __m128d __b, const int imm8) {
  __m256d_internal ret = __m256d_to_internal(__a);
  if (imm8 & 0x1) {
    ret.v1 = __b;
  } else {
    ret.v0 = __b;
  }
  return __m256d_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_insertf128_si256(__m256i __a, __m128i __b, const int imm8) {
  __m256i_internal ret = __m256i_to_internal(__a);
  if (imm8 & 0x1) {
    ret.v1 = __b;
  } else {
    ret.v0 = __b;
  }
  return __m256i_from_internal(ret);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm256_extractf128_ps(__m256 __a, const int imm8) {
  __m256_internal a = __m256_to_internal(__a);
  if (imm8 & 0x1) {
    return a.v1;
  } else {
    return a.v0;
  }
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm256_extractf128_pd(__m256d __a, const int imm8) {
  __m256d_internal a = __m256d_to_internal(__a);
  if (imm8 & 0x1) {
    return a.v1;
  } else {
    return a.v0;
  }
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm256_extractf128_si256(__m256i __a, const int imm8) {
  __m256i_internal a = __m256i_to_internal(__a);
  if (imm8 & 0x1) {
    return a.v1;
  } else {
    return a.v0;
  }
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_set_m128(__m128 __hi, __m128 __lo) {
  __m256_internal ret;
  ret.v0 = __lo;
  ret.v1 = __hi;
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_set_m128d(__m128d __hi, __m128d __lo) {
  __m256d_internal ret;
  ret.v0 = __lo;
  ret.v1 = __hi;
  return __m256d_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_set_m128i(__m128i __hi, __m128i __lo) {
  __m256i_internal ret;
  ret.v0 = __lo;
  ret.v1 = __hi;
  return __m256i_from_internal(ret);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_setr_m128(__m128 __lo, __m128 __hi) {
  return _mm256_set_m128(__hi, __lo);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_setr_m128d(__m128d __lo, __m128d __hi) {
  return (__m256d)_mm256_set_m128d(__hi, __lo);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_setr_m128i(__m128i __lo, __m128i __hi) {
  return (__m256i)_mm256_set_m128i(__hi, __lo);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_loadu2_m128(float const* __addr_hi, float const* __addr_lo) {
  return _mm256_set_m128(_mm_loadu_ps(__addr_hi), _mm_loadu_ps(__addr_lo));
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_loadu2_m128d(double const* __addr_hi, double const* __addr_lo) {
  return _mm256_set_m128d(_mm_loadu_pd(__addr_hi), _mm_loadu_pd(__addr_lo));
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_loadu2_m128i(__m128i_u const* __addr_hi, __m128i_u const* __addr_lo) {
  return _mm256_set_m128i(_mm_loadu_si128((__m128i const*)__addr_hi),
                          _mm_loadu_si128((__m128i const*)__addr_lo));
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu2_m128(float* __addr_hi, float* __addr_lo, __m256 __a) {
  __m256_internal a = __m256_to_internal(__a);
  _mm_storeu_ps(__addr_lo, a.v0);
  _mm_storeu_ps(__addr_hi, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu2_m128d(double* __addr_hi, double* __addr_lo, __m256d __a) {
  __m256d_internal a = __m256d_to_internal(__a);
  _mm_storeu_pd(__addr_lo, a.v0);
  _mm_storeu_pd(__addr_hi, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_storeu2_m128i(__m128i_u* __addr_hi, __m128i_u* __addr_lo, __m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  _mm_storeu_si128((__m128i*)__addr_lo, a.v0);
  _mm_storeu_si128((__m128i*)__addr_hi, a.v1);
}

#endif /* __emscripten_avxintrin_h__ */
`,"avx2intrin.h":`/*
 * Copyright 2024 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */

#ifndef __emscripten_immintrin_h__
#error "Never use <avx2intrin.h> directly; include <immintrin.h> instead."
#endif

#ifndef __emscripten_avx2intrin_h__
#define __emscripten_avx2intrin_h__

#ifndef __AVX2__
#error "AVX2 instruction set not enabled"
#endif

#define _mm256_mpsadbw_epu8(__A, __B, __imm)                                   \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                           \\
    __m256i_internal __b = __m256i_to_internal(__B);                           \\
    _mm256_set_m128i(_mm_mpsadbw_epu8(__a.v1, __b.v1, (__imm) >> 3),           \\
                     _mm_mpsadbw_epu8(__a.v0, __b.v0, (__imm)));               \\
  })

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_abs_epi8(__m256i __a) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_abs_epi8(a.v0);
  ret.v1 = _mm_abs_epi8(a.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_abs_epi16(__m256i __a) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_abs_epi16(a.v0);
  ret.v1 = _mm_abs_epi16(a.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_abs_epi32(__m256i __a) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_abs_epi32(a.v0);
  ret.v1 = _mm_abs_epi32(a.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_packs_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_packs_epi16(a.v0, b.v0);
  ret.v1 = _mm_packs_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_packs_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_packs_epi32(a.v0, b.v0);
  ret.v1 = _mm_packs_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_packus_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_packus_epi16(a.v0, b.v0);
  ret.v1 = _mm_packus_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_packus_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_packus_epi32(a.v0, b.v0);
  ret.v1 = _mm_packus_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_add_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_add_epi8(a.v0, b.v0);
  ret.v1 = _mm_add_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_add_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_add_epi16(a.v0, b.v0);
  ret.v1 = _mm_add_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_add_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_add_epi32(a.v0, b.v0);
  ret.v1 = _mm_add_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_add_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_add_epi64(a.v0, b.v0);
  ret.v1 = _mm_add_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_adds_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_adds_epi8(a.v0, b.v0);
  ret.v1 = _mm_adds_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_adds_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_adds_epi16(a.v0, b.v0);
  ret.v1 = _mm_adds_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_adds_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_adds_epu8(a.v0, b.v0);
  ret.v1 = _mm_adds_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_adds_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_adds_epu16(a.v0, b.v0);
  ret.v1 = _mm_adds_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

#define _mm256_alignr_epi8(__A, __B, __imm)                                    \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    __m256i_internal __b = __m256i_to_internal(__B);                             \\
    _mm256_set_m128i(_mm_alignr_epi8(__a.v1, __b.v1, (__imm)),                 \\
                     _mm_alignr_epi8(__a.v0, __b.v0, (__imm)));                \\
  })

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_and_si256(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_and_si128(a.v0, b.v0);
  ret.v1 = _mm_and_si128(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_andnot_si256(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_andnot_si128(a.v0, b.v0);
  ret.v1 = _mm_andnot_si128(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_avg_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_avg_epu8(a.v0, b.v0);
  ret.v1 = _mm_avg_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_avg_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_avg_epu16(a.v0, b.v0);
  ret.v1 = _mm_avg_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_blendv_epi8(__m256i __a, __m256i __b, __m256i __mask) {
  __m256i_internal ret, a, b, mask;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  mask = __m256i_to_internal(__mask);
  ret.v0 = _mm_blendv_epi8(a.v0, b.v0, mask.v0);
  ret.v1 = _mm_blendv_epi8(a.v1, b.v1, mask.v1);
  return __m256i_from_internal(ret);
}

#define _mm256_blend_epi16(__A, __B, __imm)                                    \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    __m256i_internal __b = __m256i_to_internal(__B);                             \\
    _mm256_set_m128i(_mm_blend_epi16(__a.v1, __b.v1, (__imm)),                 \\
                     _mm_blend_epi16(__a.v0, __b.v0, (__imm)));                \\
  })

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpeq_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpeq_epi8(a.v0, b.v0);
  ret.v1 = _mm_cmpeq_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpeq_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpeq_epi16(a.v0, b.v0);
  ret.v1 = _mm_cmpeq_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpeq_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpeq_epi32(a.v0, b.v0);
  ret.v1 = _mm_cmpeq_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpeq_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpeq_epi64(a.v0, b.v0);
  ret.v1 = _mm_cmpeq_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpgt_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpgt_epi8(a.v0, b.v0);
  ret.v1 = _mm_cmpgt_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpgt_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpgt_epi16(a.v0, b.v0);
  ret.v1 = _mm_cmpgt_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpgt_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpgt_epi32(a.v0, b.v0);
  ret.v1 = _mm_cmpgt_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cmpgt_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_cmpgt_epi64(a.v0, b.v0);
  ret.v1 = _mm_cmpgt_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hadd_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hadd_epi16(a.v0, b.v0);
  ret.v1 = _mm_hadd_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hadd_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hadd_epi32(a.v0, b.v0);
  ret.v1 = _mm_hadd_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hadds_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hadds_epi16(a.v0, b.v0);
  ret.v1 = _mm_hadds_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hsub_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hsub_epi16(a.v0, b.v0);
  ret.v1 = _mm_hsub_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hsub_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hsub_epi32(a.v0, b.v0);
  ret.v1 = _mm_hsub_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_hsubs_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_hsubs_epi16(a.v0, b.v0);
  ret.v1 = _mm_hsubs_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_maddubs_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_maddubs_epi16(a.v0, b.v0);
  ret.v1 = _mm_maddubs_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_madd_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_madd_epi16(a.v0, b.v0);
  ret.v1 = _mm_madd_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epi8(a.v0, b.v0);
  ret.v1 = _mm_max_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epi16(a.v0, b.v0);
  ret.v1 = _mm_max_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epi32(a.v0, b.v0);
  ret.v1 = _mm_max_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epu8(a.v0, b.v0);
  ret.v1 = _mm_max_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epu16(a.v0, b.v0);
  ret.v1 = _mm_max_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_max_epu32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_max_epu32(a.v0, b.v0);
  ret.v1 = _mm_max_epu32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epi8(a.v0, b.v0);
  ret.v1 = _mm_min_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epi16(a.v0, b.v0);
  ret.v1 = _mm_min_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epi32(a.v0, b.v0);
  ret.v1 = _mm_min_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epu8(a.v0, b.v0);
  ret.v1 = _mm_min_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epu16(a.v0, b.v0);
  ret.v1 = _mm_min_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_min_epu32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_min_epu32(a.v0, b.v0);
  ret.v1 = _mm_min_epu32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm256_movemask_epi8(__m256i __a) {
  __m256i_internal a = __m256i_to_internal(__a);
  return (_mm_movemask_epi8(a.v1) << 16) | _mm_movemask_epi8(a.v0);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi8_epi16(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi8_epi16(__a);
  ret.v1 = _mm_cvtepi8_epi16(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi8_epi32(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi8_epi32(__a);
  ret.v1 = _mm_cvtepi8_epi32(_mm_shuffle_epi32(__a, 0xE1));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi8_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi8_epi64(__a);
  ret.v1 = _mm_cvtepi8_epi64(_mm_srli_epi32(__a, 16));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi16_epi32(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi16_epi32(__a);
  ret.v1 = _mm_cvtepi16_epi32(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi16_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi16_epi64(__a);
  ret.v1 = _mm_cvtepi16_epi64(_mm_shuffle_epi32(__a, 0xE1));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepi32_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepi32_epi64(__a);
  ret.v1 = _mm_cvtepi32_epi64(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu8_epi16(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu8_epi16(__a);
  ret.v1 = _mm_cvtepu8_epi16(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu8_epi32(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu8_epi32(__a);
  ret.v1 = _mm_cvtepu8_epi32(_mm_shuffle_epi32(__a, 0xE1));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu8_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu8_epi64(__a);
  ret.v1 = _mm_cvtepu8_epi64(_mm_srli_epi32(__a, 16));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu16_epi32(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu16_epi32(__a);
  ret.v1 = _mm_cvtepu16_epi32(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu16_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu16_epi64(__a);
  ret.v1 = _mm_cvtepu16_epi64(_mm_shuffle_epi32(__a, 0xE1));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_cvtepu32_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v0 = _mm_cvtepu32_epi64(__a);
  ret.v1 = _mm_cvtepu32_epi64(_mm_shuffle_epi32(__a, 0x4E));
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mul_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mul_epi32(a.v0, b.v0);
  ret.v1 = _mm_mul_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mulhrs_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mulhrs_epi16(a.v0, b.v0);
  ret.v1 = _mm_mulhrs_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mulhi_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mulhi_epu16(a.v0, b.v0);
  ret.v1 = _mm_mulhi_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mulhi_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mulhi_epi16(a.v0, b.v0);
  ret.v1 = _mm_mulhi_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mullo_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mullo_epi16(a.v0, b.v0);
  ret.v1 = _mm_mullo_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mullo_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mullo_epi32(a.v0, b.v0);
  ret.v1 = _mm_mullo_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_mul_epu32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_mul_epu32(a.v0, b.v0);
  ret.v1 = _mm_mul_epu32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_or_si256(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_or_si128(a.v0, b.v0);
  ret.v1 = _mm_or_si128(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sad_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sad_epu8(a.v0, b.v0);
  ret.v1 = _mm_sad_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_shuffle_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_shuffle_epi8(a.v0, b.v0);
  ret.v1 = _mm_shuffle_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

#define _mm256_shuffle_epi32(__A, __imm)                                       \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(_mm_shuffle_epi32(__a.v1, (__imm)),                       \\
                     _mm_shuffle_epi32(__a.v0, (__imm)));                      \\
  })

#define _mm256_shufflehi_epi16(__A, __imm)                                     \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(_mm_shufflehi_epi16(__a.v1, (__imm)),                     \\
                     _mm_shufflehi_epi16(__a.v0, (__imm)));                    \\
  })

#define _mm256_shufflelo_epi16(__A, __imm)                                     \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(_mm_shufflelo_epi16(__a.v1, (__imm)),                     \\
                     _mm_shufflelo_epi16(__a.v0, (__imm)));                    \\
  })

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sign_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sign_epi8(a.v0, b.v0);
  ret.v1 = _mm_sign_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sign_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sign_epi16(a.v0, b.v0);
  ret.v1 = _mm_sign_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sign_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sign_epi32(a.v0, b.v0);
  ret.v1 = _mm_sign_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

#define _mm256_slli_si256(__A, __imm)                                          \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(_mm_slli_si128(__a.v1, (__imm)),                          \\
                     _mm_slli_si128(__a.v0, (__imm)));                         \\
  })

#define _mm256_bslli_epi128(__A, __imm) _mm256_slli_si256(__A, __imm)

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_slli_epi16(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_slli_epi16(a.v0, __count);
  ret.v1 = _mm_slli_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sll_epi16(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_sll_epi16(a.v0, __count);
  ret.v1 = _mm_sll_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_slli_epi32(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_slli_epi32(a.v0, __count);
  ret.v1 = _mm_slli_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sll_epi32(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_sll_epi32(a.v0, __count);
  ret.v1 = _mm_sll_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_slli_epi64(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_slli_epi64(a.v0, __count);
  ret.v1 = _mm_slli_epi64(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sll_epi64(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_sll_epi64(a.v0, __count);
  ret.v1 = _mm_sll_epi64(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srai_epi16(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srai_epi16(a.v0, __count);
  ret.v1 = _mm_srai_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sra_epi16(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_sra_epi16(a.v0, __count);
  ret.v1 = _mm_sra_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srai_epi32(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srai_epi32(a.v0, __count);
  ret.v1 = _mm_srai_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sra_epi32(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_sra_epi32(a.v0, __count);
  ret.v1 = _mm_sra_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

#define _mm256_srli_si256(__A, __imm)                                          \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(_mm_srli_si128(__a.v1, (__imm)),                          \\
                     _mm_srli_si128(__a.v0, (__imm)));                         \\
  })

#define _mm256_bsrli_epi128(a, imm) _mm256_srli_si256(a, imm)

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srli_epi16(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srli_epi16(a.v0, __count);
  ret.v1 = _mm_srli_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srl_epi16(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srl_epi16(a.v0, __count);
  ret.v1 = _mm_srl_epi16(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srli_epi32(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srli_epi32(a.v0, __count);
  ret.v1 = _mm_srli_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srl_epi32(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srl_epi32(a.v0, __count);
  ret.v1 = _mm_srl_epi32(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srli_epi64(__m256i __a, int __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srli_epi64(a.v0, __count);
  ret.v1 = _mm_srli_epi64(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_srl_epi64(__m256i __a, __m128i __count) {
  __m256i_internal ret, a;
  a = __m256i_to_internal(__a);
  ret.v0 = _mm_srl_epi64(a.v0, __count);
  ret.v1 = _mm_srl_epi64(a.v1, __count);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sub_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sub_epi8(a.v0, b.v0);
  ret.v1 = _mm_sub_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sub_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sub_epi16(a.v0, b.v0);
  ret.v1 = _mm_sub_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sub_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sub_epi32(a.v0, b.v0);
  ret.v1 = _mm_sub_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_sub_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_sub_epi64(a.v0, b.v0);
  ret.v1 = _mm_sub_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_subs_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_subs_epi8(a.v0, b.v0);
  ret.v1 = _mm_subs_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_subs_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_subs_epi16(a.v0, b.v0);
  ret.v1 = _mm_subs_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_subs_epu8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_subs_epu8(a.v0, b.v0);
  ret.v1 = _mm_subs_epu8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_subs_epu16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_subs_epu16(a.v0, b.v0);
  ret.v1 = _mm_subs_epu16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpackhi_epi8(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpackhi_epi16(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpackhi_epi32(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpackhi_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpackhi_epi64(a.v0, b.v0);
  ret.v1 = _mm_unpackhi_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_epi8(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpacklo_epi8(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_epi8(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_epi16(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpacklo_epi16(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_epi16(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpacklo_epi32(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_epi32(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_unpacklo_epi64(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_unpacklo_epi64(a.v0, b.v0);
  ret.v1 = _mm_unpacklo_epi64(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_xor_si256(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  ret.v0 = _mm_xor_si128(a.v0, b.v0);
  ret.v1 = _mm_xor_si128(a.v1, b.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_stream_load_si256(const void* __V) {
  __m256i_internal ret;
  ret.v0 = _mm_stream_load_si128((const __m128i*)__V);
  ret.v1 = _mm_stream_load_si128((const __m128i*)(((const uint8_t*)__V) + 16));
  return __m256i_from_internal(ret);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_broadcastss_ps(__m128 __a) {
  return (__m128)wasm_i32x4_shuffle(__a, __a, 0, 0, 0, 0);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_broadcastsd_pd(__m128d __a) {
  return (__m128d)wasm_i64x2_shuffle(__a, __a, 0, 0);
}

static __inline__ __m256 __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastss_ps(__m128 __a) {
  __m256_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastss_ps(__a);
  return __m256_from_internal(ret);
}

static __inline__ __m256d __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastsd_pd(__m128d __a) {
  __m256d_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastsd_pd(__a);
  return __m256d_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastsi128_si256(__m128i __a) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = __a;
  return __m256i_from_internal(ret);
}

#define _mm_broadcastsi128_si256(X) _mm256_broadcastsi128_si256(X)

#define _mm_blend_epi32(__a, __b, __imm8)                                      \\
  __extension__({                                                              \\
    (__m128i) __builtin_shufflevector((__i32x4)(__m128i)(__a),                 \\
                                      (__i32x4)(__m128i)(__b),                 \\
                                      (((__imm8) & 0x01) ? 4 : 0),             \\
                                      (((__imm8) & 0x02) ? 5 : 1),             \\
                                      (((__imm8) & 0x04) ? 6 : 2),             \\
                                      (((__imm8) & 0x08) ? 7 : 3));            \\
  })

#define _mm256_blend_epi32(__A, __B, __imm)                                    \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    __m256i_internal __b = __m256i_to_internal(__B);                             \\
    _mm256_set_m128i(_mm_blend_epi32(__a.v1, __b.v1, (__imm) >> 4),            \\
                     _mm_blend_epi32(__a.v0, __b.v0, (__imm)));                \\
  })

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_broadcastb_epi8(__m128i __a) {
  return (__m128i)wasm_i8x16_shuffle(
    __a, __a, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_broadcastw_epi16(__m128i __a) {
  return (__m128i)wasm_i16x8_shuffle(__a, __a, 0, 0, 0, 0, 0, 0, 0, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_broadcastd_epi32(__m128i __a) {
  return (__m128i)wasm_i32x4_shuffle(__a, __a, 0, 0, 0, 0);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_broadcastq_epi64(__m128i __a) {
  return (__m128i)wasm_i64x2_shuffle(__a, __a, 0, 0);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastb_epi8(__m128i __a) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastb_epi8(__a);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastw_epi16(__m128i __a) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastw_epi16(__a);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastd_epi32(__m128i __a) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastd_epi32(__a);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_broadcastq_epi64(__m128i __a) {
  __m256i_internal ret;
  ret.v1 = ret.v0 = _mm_broadcastq_epi64(__a);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_permutevar8x32_epi32(__m256i __a, __m256i __b) {
  __m256i_internal ret, a, b;
  a = __m256i_to_internal(__a);
  b = __m256i_to_internal(__b);
  int index[8];
  int lane[8];
  for (int i = 0; i < 4; i++) {
    index[i] = ((__i32x4)b.v0)[i] & 7;
    index[i + 4] = ((__i32x4)b.v1)[i] & 7;
  }

  for (int j = 0; j < 8; j++) {
    lane[j] = index[j] < 4 ? ((__i32x4)(a.v0))[index[j]]
                           : ((__i32x4)(a.v1))[index[j] - 4];
  }

  ret.v0 = (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
  ret.v1 = (__m128i)wasm_i32x4_make(lane[4], lane[5], lane[6], lane[7]);
  return __m256i_from_internal(ret);
}

#define _mm256_permute4x64_pd(__A, __imm)                                      \\
  __extension__({                                                              \\
    __m256d_internal __a = __m256d_to_internal(__A);                             \\
    _mm256_set_m128d(                                                          \\
      (__m128d)wasm_i64x2_shuffle(                                             \\
        __a.v0, __a.v1, (((__imm) >> 4) & 3), (((__imm) >> 6) & 3)),           \\
      (__m128d)wasm_i64x2_shuffle(                                             \\
        __a.v0, __a.v1, ((__imm) & 3), (((__imm) >> 2) & 3)));                 \\
  })

static __inline__ __m256
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_permutevar8x32_ps(__m256 __a, __m256i __b) {
  __m256_internal ret;
  __m256_internal a = __m256_to_internal(__a);
  __m256i_internal b = __m256i_to_internal(__b);
  int index[8];
  float lane[8];
  for (int i = 0; i < 4; i++) {
    index[i] = ((__i32x4)b.v0)[i] & 7;
    index[i + 4] = ((__i32x4)b.v1)[i] & 7;
  }
  for (int j = 0; j < 8; j++) {
    lane[j] = index[j] < 4 ? ((__f32x4)(a.v0))[index[j]]
                           : ((__f32x4)(a.v1))[index[j] - 4];
  }
  ret.v0 = (__m128)wasm_f32x4_make(lane[0], lane[1], lane[2], lane[3]);
  ret.v1 = (__m128)wasm_f32x4_make(lane[4], lane[5], lane[6], lane[7]);
  return __m256_from_internal(ret);
}

#define _mm256_permute4x64_epi64(__A, __imm)                                   \\
  __extension__({                                                              \\
    __m256i_internal __a = __m256i_to_internal(__A);                             \\
    _mm256_set_m128i(                                                          \\
      wasm_i64x2_shuffle(                                                      \\
        __a.v0, __a.v1, (((__imm) >> 4) & 3), (((__imm) >> 6) & 3)),           \\
      wasm_i64x2_shuffle(                                                      \\
        __a.v0, __a.v1, ((__imm) & 3), (((__imm) >> 2) & 3)));                 \\
  })

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_permute2x128_si256(__m256i __a, __m256i __b, const int imm8) {
  __m256i_internal ret;
  ret.v0 = __avx_select4i(__a, __b, imm8);
  ret.v1 = __avx_select4i(__a, __b, imm8 >> 4);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm256_extracti128_si256(__m256i __a, const int imm8) {
  __m256i_internal a = __m256i_to_internal(__a);
  if (imm8 & 0x1) {
    return a.v1;
  } else {
    return a.v0;
  }
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_inserti128_si256(__m256i __a, __m128i __b, const int imm8) {
  __m256i_internal ret = __m256i_to_internal(__a);
  if (imm8 & 0x1) {
    ret.v1 = __b;
  } else {
    ret.v0 = __b;
  }
  return __m256i_from_internal(ret);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_maskload_epi32(int32_t const* __p, __m128i __m) {
  int32_t lane[4];
  for (size_t i = 0; i < 4; i++) {
    uint32_t mask = ((__i32x4)__m)[i];
    lane[i] = ((mask >> 31) & 0x1) ? __p[i] : 0;
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_maskload_epi64(int64_t const* __p, __m128i __m) {
  int64_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    uint64_t mask = ((__i64x2)__m)[i];
    lane[i] = ((mask >> 63) & 0x1) ? __p[i] : 0;
  }
  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_maskload_epi32(int const* __p, __m256i __m) {
  __m256i_internal ret, m;
  m = __m256i_to_internal(__m);
  ret.v0 = _mm_maskload_epi32(__p, m.v0);
  ret.v1 = _mm_maskload_epi32(((int32_t*)__p) + 4, m.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m256i __attribute__((__always_inline__, __nodebug__))
_mm256_maskload_epi64(long long const* __p, __m256i __m) {
  __m256i_internal ret, m;
  m = __m256i_to_internal(__m);
  ret.v0 = _mm_maskload_epi64(__p, m.v0);
  ret.v1 = _mm_maskload_epi64(((int64_t*)__p) + 2, m.v1);
  return __m256i_from_internal(ret);
}

static __inline__ void
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_maskstore_epi32(int* __p, __m128i __m, __m128i __a) {
  if ((wasm_i32x4_extract_lane(__m, 0) & 0x80000000ull) != 0)
    __p[0] = wasm_i32x4_extract_lane((v128_t)__a, 0);
  if ((wasm_i32x4_extract_lane(__m, 1) & 0x80000000ull) != 0)
    __p[1] = wasm_i32x4_extract_lane((v128_t)__a, 1);
  if ((wasm_i32x4_extract_lane(__m, 2) & 0x80000000ull) != 0)
    __p[2] = wasm_i32x4_extract_lane((v128_t)__a, 2);
  if ((wasm_i32x4_extract_lane(__m, 3) & 0x80000000ull) != 0)
    __p[3] = wasm_i32x4_extract_lane((v128_t)__a, 3);
}

static __inline__ void
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_maskstore_epi64(long long* __p, __m128i __m, __m128i __a) {
  if ((wasm_i64x2_extract_lane(__m, 0) & 0x8000000000000000ull) != 0)
    __p[0] = wasm_i64x2_extract_lane((v128_t)__a, 0);
  if ((wasm_i64x2_extract_lane(__m, 1) & 0x8000000000000000ull) != 0)
    __p[1] = wasm_i64x2_extract_lane((v128_t)__a, 1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_maskstore_epi32(int* __p, __m256i __m, __m256i __a) {
  __m256i_internal m, a;
  m = __m256i_to_internal(__m);
  a = __m256i_to_internal(__a);
  _mm_maskstore_epi32(__p, m.v0, a.v0);
  _mm_maskstore_epi32(((int32_t*)__p) + 4, m.v1, a.v1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm256_maskstore_epi64(long long* __p, __m256i __m, __m256i __a) {
  __m256i_internal m, a;
  m = __m256i_to_internal(__m);
  a = __m256i_to_internal(__a);
  _mm_maskstore_epi64(__p, m.v0, a.v0);
  _mm_maskstore_epi64(((int64_t*)__p) + 2, m.v1, a.v1);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_sllv_epi32(__m128i __a, __m128i __count) {
  int32_t lane[4];
  for (size_t i = 0; i < 4; i++) {
    uint32_t shift = ((__u32x4)__count)[i];
    lane[i] = shift < 32 ? ((__u32x4)__a)[i] << shift : 0;
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_sllv_epi32(__m256i __a, __m256i __count) {
  __m256i_internal ret, a, count;
  a = __m256i_to_internal(__a);
  count = __m256i_to_internal(__count);
  ret.v0 = _mm_sllv_epi32(a.v0, count.v0);
  ret.v1 = _mm_sllv_epi32(a.v1, count.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_sllv_epi64(__m128i __a, __m128i __count) {

  int64_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    uint64_t shift = (uint64_t)((__u64x2)__count)[i];
    lane[i] = shift < 64 ? ((__u64x2)__a)[i] << shift : 0;
  }
  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_sllv_epi64(__m256i __a, __m256i __count) {
  __m256i_internal ret, a, count;
  a = __m256i_to_internal(__a);
  count = __m256i_to_internal(__count);
  ret.v0 = _mm_sllv_epi64(a.v0, count.v0);
  ret.v1 = _mm_sllv_epi64(a.v1, count.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_srav_epi32(__m128i __a, __m128i __count) {
  int32_t lane[4];
  for (size_t i = 0; i < 4; i++) {
    uint32_t shift = ((__u32x4)__count)[i];
    shift = shift < 31 ? shift : 31;
    lane[i] = ((__i32x4)__a)[i] >> shift;
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_srav_epi32(__m256i __a, __m256i __count) {
  __m256i_internal ret, a, count;
  a = __m256i_to_internal(__a);
  count = __m256i_to_internal(__count);
  ret.v0 = _mm_srav_epi32(a.v0, count.v0);
  ret.v1 = _mm_srav_epi32(a.v1, count.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_srlv_epi32(__m128i __a, __m128i __count) {
  int32_t lane[4];
  for (size_t i = 0; i < 4; i++) {
    uint32_t shift = ((__u32x4)__count)[i];
    lane[i] = shift < 32 ? ((__u32x4)__a)[i] >> shift : 0;
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_srlv_epi32(__m256i __a, __m256i __count) {
  __m256i_internal ret, a, count;
  a = __m256i_to_internal(__a);
  count = __m256i_to_internal(__count);
  ret.v0 = _mm_srlv_epi32(a.v0, count.v0);
  ret.v1 = _mm_srlv_epi32(a.v1, count.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_srlv_epi64(__m128i __a, __m128i __count) {
  int64_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    uint64_t shift = ((__u64x2)__count)[i];
    lane[i] = shift < 64 ? ((__u64x2)__a)[i] >> shift : 0;
  }
  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_srlv_epi64(__m256i __a, __m256i __count) {
  __m256i_internal ret, a, count;
  a = __m256i_to_internal(__a);
  count = __m256i_to_internal(__count);
  ret.v0 = _mm_srlv_epi64(a.v0, count.v0);
  ret.v1 = _mm_srlv_epi64(a.v1, count.v1);
  return __m256i_from_internal(ret);
}

static __inline__ __m128d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i32gather_pd(__m128d src,
                        const double* base_addr,
                        __m128i vindex,
                        __m128d mask,
                        const int scale) {
  double lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i64x2)mask)[i] >> 63) & 0x1) {
      double* addr =
        (double*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                          (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__f64x2)src)[i];
    }
  }
  return (__m128d)wasm_f64x2_make(lane[0], lane[1]);
}

static __inline__ __m256d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i32gather_pd(__m256d __src,
                           const double* base_addr,
                           __m128i vindex,
                           __m256d __mask,
                           const int scale) {
  __m256d_internal ret, src, mask;
  src = __m256d_to_internal(__src);
  mask = __m256d_to_internal(__mask);
  ret.v0 = _mm_mask_i32gather_pd(src.v0, base_addr, vindex, mask.v0, scale);
  __m128i vindex1 = (__m128i)wasm_i32x4_shuffle(vindex, vindex, 2, 3, 0, 1);
  ret.v1 = _mm_mask_i32gather_pd(src.v1, base_addr, vindex1, mask.v1, scale);
  return __m256d_from_internal(ret);
}

static __inline__ __m128d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i64gather_pd(__m128d src,
                        const double* base_addr,
                        __m128i vindex,
                        __m128d mask,
                        const int scale) {
  double lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i64x2)mask)[i] >> 63) & 0x1) {
      double* addr =
        (double*)((uint8_t*)base_addr +
                  ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__f64x2)src)[i];
    }
  }
  return (__m128d)wasm_f64x2_make(lane[0], lane[1]);
}

static __inline__ __m256d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i64gather_pd(__m256d __src,
                           const double* base_addr,
                           __m256i __vindex,
                           __m256d __mask,
                           const int scale) {
  __m256d_internal ret, src, mask;
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  src = __m256d_to_internal(__src);
  mask = __m256d_to_internal(__mask);
  ret.v0 = _mm_mask_i64gather_pd(src.v0, base_addr, vindex.v0, mask.v0, scale);
  ret.v1 = _mm_mask_i64gather_pd(src.v1, base_addr, vindex.v1, mask.v1, scale);
  return __m256d_from_internal(ret);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i32gather_ps(__m128 src,
                        const float* base_addr,
                        __m128i vindex,
                        __m128 mask,
                        const int scale) {
  float lane[4];
  for (size_t i = 0; i < 4; i++) {
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      float* addr =
        (float*)((uint8_t*)base_addr +
                 (int64_t)(((__i32x4)vindex)[i]) * (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__f32x4)src)[i];
    }
  }
  return (__m128)wasm_f32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m256
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i32gather_ps(__m256 __src,
                           const float* base_addr,
                           __m256i __vindex,
                           __m256 __mask,
                           const int scale) {
  __m256_internal ret, src, mask;
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  src = __m256_to_internal(__src);
  mask = __m256_to_internal(__mask);
  ret.v0 = _mm_mask_i32gather_ps(src.v0, base_addr, vindex.v0, mask.v0, scale);
  ret.v1 = _mm_mask_i32gather_ps(src.v1, base_addr, vindex.v1, mask.v1, scale);
  return __m256_from_internal(ret);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i64gather_ps(__m128 src,
                        const float* base_addr,
                        __m128i vindex,
                        __m128 mask,
                        const int scale) {
  float lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      float* addr =
        (float*)((uint8_t*)base_addr +
                 ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__f32x4)src)[i];
    }
  }
  return (__m128)wasm_f32x4_make(lane[0], lane[1], 0, 0);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i64gather_ps(__m128 src,
                           const float* base_addr,
                           __m256i __vindex,
                           __m128 mask,
                           const int scale) {
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  float lane[4];
  __m128i current_vindex;
  for (size_t i = 0; i < 4; i++) {
    current_vindex = i < 2 ? vindex.v0 : vindex.v1;
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      float* addr =
        (float*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *
                                         (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__f32x4)src)[i];
    }
  }
  return (__m128)wasm_f32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i32gather_epi32(__m128i src,
                           const int* base_addr,
                           __m128i vindex,
                           __m128i mask,
                           const int scale) {
  int32_t lane[4];
  for (size_t i = 0; i < 4; i++) {
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      int32_t* addr =
        (int32_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                           (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__i32x4)src)[i];
    }
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i32gather_epi32(__m256i __src,
                              const int* base_addr,
                              __m256i __vindex,
                              __m256i __mask,
                              const int scale) {
  __m256i_internal ret, src, vindex, mask;
  src = __m256i_to_internal(__src);
  vindex = __m256i_to_internal(__vindex);
  mask = __m256i_to_internal(__mask);
  ret.v0 =
    _mm_mask_i32gather_epi32(src.v0, base_addr, vindex.v0, mask.v0, scale);
  ret.v1 =
    _mm_mask_i32gather_epi32(src.v1, base_addr, vindex.v1, mask.v1, scale);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i64gather_epi32(__m128i src,
                           const int* base_addr,
                           __m128i vindex,
                           __m128i mask,
                           const int scale) {
  int32_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      int32_t* addr =
        (int32_t*)((uint8_t*)base_addr +
                   ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__i32x4)src)[i];
    }
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], 0, 0);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i64gather_epi32(__m128i src,
                              const int* base_addr,
                              __m256i __vindex,
                              __m128i mask,
                              const int scale) {
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  int32_t lane[4];
  __m128i current_vindex;
  for (size_t i = 0; i < 4; i++) {
    current_vindex = i < 2 ? vindex.v0 : vindex.v1;
    if ((((__i32x4)mask)[i] >> 31) & 0x1) {
      int32_t* addr =
        (int32_t*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *
                                           (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__i32x4)src)[i];
    }
  }
  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i32gather_epi64(__m128i src,
                           const long long* base_addr,
                           __m128i vindex,
                           __m128i mask,
                           const int scale) {
  int64_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i64x2)mask)[i] >> 63) & 0x1) {
      int64_t* addr =
        (int64_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                           (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__i64x2)src)[i];
    }
  }
  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i32gather_epi64(__m256i __src,
                              const long long* base_addr,
                              __m128i vindex,
                              __m256i __mask,
                              const int scale) {
  __m256i_internal ret, src, mask;
  src = __m256i_to_internal(__src);
  mask = __m256i_to_internal(__mask);
  ret.v0 = _mm_mask_i32gather_epi64(src.v0, base_addr, vindex, mask.v0, scale);
  __m128i vindex1 = (__m128i)wasm_i32x4_shuffle(vindex, vindex, 2, 3, 0, 1);
  ret.v1 = _mm_mask_i32gather_epi64(src.v1, base_addr, vindex1, mask.v1, scale);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_mask_i64gather_epi64(__m128i src,
                           const long long* base_addr,
                           __m128i vindex,
                           __m128i mask,
                           const int scale) {
  int64_t lane[2];
  for (size_t i = 0; i < 2; i++) {
    if ((((__i64x2)mask)[i] >> 63) & 0x1) {
      int64_t* addr =
        (int64_t*)((uint8_t*)base_addr +
                   ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
      lane[i] = *addr;
    } else {
      lane[i] = ((__i64x2)src)[i];
    }
  }
  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_mask_i64gather_epi64(__m256i __src,
                              const long long* base_addr,
                              __m256i __vindex,
                              __m256i __mask,
                              const int scale) {
  __m256i_internal ret, src, vindex, mask;
  src = __m256i_to_internal(__src);
  vindex = __m256i_to_internal(__vindex);
  mask = __m256i_to_internal(__mask);
  ret.v0 =
    _mm_mask_i64gather_epi64(src.v0, base_addr, vindex.v0, mask.v0, scale);
  ret.v1 =
    _mm_mask_i64gather_epi64(src.v1, base_addr, vindex.v1, mask.v1, scale);
  return __m256i_from_internal(ret);
}

static __inline__ __m128d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i32gather_pd(const double* base_addr, __m128i vindex, const int scale) {
  double* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (double*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                                (uint64_t)((uint32_t)scale));
  }
  return (__m128d)wasm_f64x2_make(*lane[0], *lane[1]);
}

static __inline__ __m256d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i32gather_pd(const double* base_addr,
                      __m128i vindex,
                      const int scale) {
  __m256d_internal ret;
  double* lane[4];
  for (size_t i = 0; i < 4; i++) {
    lane[i] = (double*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                                (uint64_t)((uint32_t)scale));
  }
  ret.v0 = (__m128d)wasm_f64x2_make(*lane[0], *lane[1]);
  ret.v1 = (__m128d)wasm_f64x2_make(*lane[2], *lane[3]);
  return __m256d_from_internal(ret);
}

static __inline__ __m128d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i64gather_pd(const double* base_addr, __m128i vindex, const int scale) {
  double* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (double*)((uint8_t*)base_addr +
                        ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
  }
  return (__m128d)wasm_f64x2_make(*lane[0], *lane[1]);
}

static __inline__ __m256d
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i64gather_pd(const double* base_addr,
                      __m256i __vindex,
                      const int scale) {
  __m256d_internal ret;
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  ret.v0 = _mm_i64gather_pd(base_addr, vindex.v0, scale);
  ret.v1 = _mm_i64gather_pd(base_addr, vindex.v1, scale);
  return __m256d_from_internal(ret);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i32gather_ps(const float* base_addr, __m128i vindex, const int scale) {
  float* lane[4];
  for (size_t i = 0; i < 4; i++) {
    lane[i] = (float*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                               (uint64_t)((uint32_t)scale));
  }
  return (__m128)wasm_f32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);
}

static __inline__ __m256
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i32gather_ps(const float* base_addr, __m256i __vindex, const int scale) {
  __m256_internal ret;
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  ret.v0 = _mm_i32gather_ps(base_addr, vindex.v0, scale);
  ret.v1 = _mm_i32gather_ps(base_addr, vindex.v1, scale);
  return __m256_from_internal(ret);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i64gather_ps(const float* base_addr, __m128i vindex, const int scale) {
  float* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (float*)((uint8_t*)base_addr +
                       ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
  }
  return (__m128)wasm_f32x4_make(*lane[0], *lane[1], 0, 0);
}

static __inline__ __m128
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i64gather_ps(const float* base_addr, __m256i __vindex, const int scale) {
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  float* lane[4];
  __m128i current_vindex;
  for (size_t i = 0; i < 4; i++) {
    current_vindex = i < 2 ? vindex.v0 : vindex.v1;
    lane[i] = (float*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *
                                               (uint64_t)((uint32_t)scale));
  }
  return (__m128)wasm_f32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i32gather_epi32(const int* base_addr, __m128i vindex, const int scale) {
  int32_t* lane[4];
  for (size_t i = 0; i < 4; i++) {
    lane[i] = (int32_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                                 (uint64_t)((uint32_t)scale));
  }
  return (__m128i)wasm_i32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i32gather_epi32(const int* base_addr,
                         __m256i __vindex,
                         const int scale) {
  __m256i_internal ret;
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  ret.v0 = _mm_i32gather_epi32(base_addr, vindex.v0, scale);
  ret.v1 = _mm_i32gather_epi32(base_addr, vindex.v1, scale);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i64gather_epi32(const int* base_addr, __m128i vindex, const int scale) {
  int32_t* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (int32_t*)((uint8_t*)base_addr +
                         ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
  }
  return (__m128i)wasm_i32x4_make(*lane[0], *lane[1], 0, 0);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i64gather_epi32(const int* base_addr,
                         __m256i __vindex,
                         const int scale) {
  __m256i_internal vindex = __m256i_to_internal(__vindex);
  int32_t* lane[4];
  __m128i current_vindex;
  for (size_t i = 0; i < 4; i++) {
    current_vindex = i < 2 ? vindex.v0 : vindex.v1;
    lane[i] =
      (int32_t*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *
                                         (uint64_t)((uint32_t)scale));
  }
  return (__m128i)wasm_i32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i32gather_epi64(const long long* base_addr,
                      __m128i vindex,
                      const int scale) {
  int64_t* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (int64_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                                 (uint64_t)((uint32_t)scale));
  }
  return (__m128i)wasm_i64x2_make(*lane[0], *lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i32gather_epi64(const long long* base_addr,
                         __m128i vindex,
                         const int scale) {

  __m256i_internal ret;
  int64_t* lane[4];
  for (size_t i = 0; i < 4; i++) {
    lane[i] = (int64_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *
                                                 (uint64_t)((uint32_t)scale));
  }
  ret.v0 = (__m128i)wasm_i64x2_make(*lane[0], *lane[1]);
  ret.v1 = (__m128i)wasm_i64x2_make(*lane[2], *lane[3]);
  return __m256i_from_internal(ret);
}

static __inline__ __m128i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm_i64gather_epi64(const long long* base_addr,
                      __m128i vindex,
                      const int scale) {
  int64_t* lane[2];
  for (size_t i = 0; i < 2; i++) {
    lane[i] = (int64_t*)((uint8_t*)base_addr +
                         ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));
  }
  return (__m128i)wasm_i64x2_make(*lane[0], *lane[1]);
}

static __inline__ __m256i
  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
  _mm256_i64gather_epi64(const long long* base_addr,
                         __m256i __vindex,
                         const int scale) {
  __m256i_internal ret, vindex;
  vindex = __m256i_to_internal(__vindex);
  ret.v0 = _mm_i64gather_epi64(base_addr, vindex.v0, scale);
  ret.v1 = _mm_i64gather_epi64(base_addr, vindex.v1, scale);
  return __m256i_from_internal(ret);
}

#endif /* __emscripten_avx2intrin_h__ */
`,"wasm_simd128.h":`/*===---- wasm_simd128.h - WebAssembly portable SIMD intrinsics ------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __WASM_SIMD128_H
#define __WASM_SIMD128_H

#include <stdbool.h>
#include <stdint.h>

// User-facing type
typedef int32_t v128_t __attribute__((__vector_size__(16), __aligned__(16)));

// Internal types determined by clang builtin definitions
typedef int32_t __v128_u __attribute__((__vector_size__(16), __aligned__(1)));
typedef signed char __i8x16
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned char __u8x16
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef short __i16x8 __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned short __u16x8
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef int __i32x4 __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned int __u32x4
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef long long __i64x2 __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned long long __u64x2
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef float __f32x4 __attribute__((__vector_size__(16), __aligned__(16)));
typedef double __f64x2 __attribute__((__vector_size__(16), __aligned__(16)));
typedef __fp16 __f16x8 __attribute__((__vector_size__(16), __aligned__(16)));

typedef signed char __i8x8 __attribute__((__vector_size__(8), __aligned__(8)));
typedef unsigned char __u8x8
    __attribute__((__vector_size__(8), __aligned__(8)));
typedef short __i16x4 __attribute__((__vector_size__(8), __aligned__(8)));
typedef unsigned short __u16x4
    __attribute__((__vector_size__(8), __aligned__(8)));
typedef int __i32x2 __attribute__((__vector_size__(8), __aligned__(8)));
typedef unsigned int __u32x2
    __attribute__((__vector_size__(8), __aligned__(8)));
typedef float __f32x2 __attribute__((__vector_size__(8), __aligned__(8)));

#define __DEFAULT_FN_ATTRS                                                     \\
  __attribute__((__always_inline__, __nodebug__, __target__("simd128"),        \\
                 __min_vector_width__(128)))

#define __REQUIRE_CONSTANT(c)                                                  \\
  __attribute__((__diagnose_if__(!__builtin_constant_p(c),                     \\
                                 #c " must be constant", "error")))

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load(const void *__mem) {
  // UB-free unaligned access copied from xmmintrin.h
  struct __wasm_v128_load_struct {
    __v128_u __v;
  } __attribute__((__packed__, __may_alias__));
  return ((const struct __wasm_v128_load_struct *)__mem)->__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load8_splat(const void *__mem) {
  struct __wasm_v128_load8_splat_struct {
    uint8_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint8_t __v = ((const struct __wasm_v128_load8_splat_struct *)__mem)->__v;
  return (v128_t)(__u8x16){__v, __v, __v, __v, __v, __v, __v, __v,
                           __v, __v, __v, __v, __v, __v, __v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load16_splat(const void *__mem) {
  struct __wasm_v128_load16_splat_struct {
    uint16_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint16_t __v = ((const struct __wasm_v128_load16_splat_struct *)__mem)->__v;
  return (v128_t)(__u16x8){__v, __v, __v, __v, __v, __v, __v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load32_splat(const void *__mem) {
  struct __wasm_v128_load32_splat_struct {
    uint32_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint32_t __v = ((const struct __wasm_v128_load32_splat_struct *)__mem)->__v;
  return (v128_t)(__u32x4){__v, __v, __v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load64_splat(const void *__mem) {
  struct __wasm_v128_load64_splat_struct {
    uint64_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint64_t __v = ((const struct __wasm_v128_load64_splat_struct *)__mem)->__v;
  return (v128_t)(__u64x2){__v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_load8x8(const void *__mem) {
  struct __wasm_i16x8_load8x8_struct {
    __i8x8 __v;
  } __attribute__((__packed__, __may_alias__));
  __i8x8 __v = ((const struct __wasm_i16x8_load8x8_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __i16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_load8x8(const void *__mem) {
  struct __wasm_u16x8_load8x8_struct {
    __u8x8 __v;
  } __attribute__((__packed__, __may_alias__));
  __u8x8 __v = ((const struct __wasm_u16x8_load8x8_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __u16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_load16x4(const void *__mem) {
  struct __wasm_i32x4_load16x4_struct {
    __i16x4 __v;
  } __attribute__((__packed__, __may_alias__));
  __i16x4 __v = ((const struct __wasm_i32x4_load16x4_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __i32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_load16x4(const void *__mem) {
  struct __wasm_u32x4_load16x4_struct {
    __u16x4 __v;
  } __attribute__((__packed__, __may_alias__));
  __u16x4 __v = ((const struct __wasm_u32x4_load16x4_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __u32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_load32x2(const void *__mem) {
  struct __wasm_i64x2_load32x2_struct {
    __i32x2 __v;
  } __attribute__((__packed__, __may_alias__));
  __i32x2 __v = ((const struct __wasm_i64x2_load32x2_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __i64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_load32x2(const void *__mem) {
  struct __wasm_u64x2_load32x2_struct {
    __u32x2 __v;
  } __attribute__((__packed__, __may_alias__));
  __u32x2 __v = ((const struct __wasm_u64x2_load32x2_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __u64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load32_zero(const void *__mem) {
  struct __wasm_v128_load32_zero_struct {
    int32_t __v;
  } __attribute__((__packed__, __may_alias__));
  int32_t __v = ((const struct __wasm_v128_load32_zero_struct *)__mem)->__v;
  return (v128_t)(__i32x4){__v, 0, 0, 0};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load64_zero(const void *__mem) {
  struct __wasm_v128_load64_zero_struct {
    int64_t __v;
  } __attribute__((__packed__, __may_alias__));
  int64_t __v = ((const struct __wasm_v128_load64_zero_struct *)__mem)->__v;
  return (v128_t)(__i64x2){__v, 0};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load8_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load8_lane_struct {
    int8_t __v;
  } __attribute__((__packed__, __may_alias__));
  int8_t __v = ((const struct __wasm_v128_load8_lane_struct *)__mem)->__v;
  __i8x16 __ret = (__i8x16)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load16_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load16_lane_struct {
    int16_t __v;
  } __attribute__((__packed__, __may_alias__));
  int16_t __v = ((const struct __wasm_v128_load16_lane_struct *)__mem)->__v;
  __i16x8 __ret = (__i16x8)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load32_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load32_lane_struct {
    int32_t __v;
  } __attribute__((__packed__, __may_alias__));
  int32_t __v = ((const struct __wasm_v128_load32_lane_struct *)__mem)->__v;
  __i32x4 __ret = (__i32x4)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load64_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load64_lane_struct {
    int64_t __v;
  } __attribute__((__packed__, __may_alias__));
  int64_t __v = ((const struct __wasm_v128_load64_lane_struct *)__mem)->__v;
  __i64x2 __ret = (__i64x2)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store(void *__mem,
                                                          v128_t __a) {
  // UB-free unaligned access copied from xmmintrin.h
  struct __wasm_v128_store_struct {
    __v128_u __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store_struct *)__mem)->__v = __a;
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store8_lane(void *__mem,
                                                                v128_t __vec,
                                                                int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store8_lane_struct {
    int8_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store8_lane_struct *)__mem)->__v = ((__i8x16)__vec)[__i];
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store16_lane(void *__mem,
                                                                 v128_t __vec,
                                                                 int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store16_lane_struct {
    int16_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store16_lane_struct *)__mem)->__v =
      ((__i16x8)__vec)[__i];
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store32_lane(void *__mem,
                                                                 v128_t __vec,
                                                                 int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store32_lane_struct {
    int32_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store32_lane_struct *)__mem)->__v =
      ((__i32x4)__vec)[__i];
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store64_lane(void *__mem,
                                                                 v128_t __vec,
                                                                 int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store64_lane_struct {
    int64_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store64_lane_struct *)__mem)->__v =
      ((__i64x2)__vec)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i8x16_make(int8_t __c0, int8_t __c1, int8_t __c2, int8_t __c3, int8_t __c4,
                int8_t __c5, int8_t __c6, int8_t __c7, int8_t __c8, int8_t __c9,
                int8_t __c10, int8_t __c11, int8_t __c12, int8_t __c13,
                int8_t __c14, int8_t __c15) {
  return (v128_t)(__i8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u8x16_make(uint8_t __c0, uint8_t __c1, uint8_t __c2, uint8_t __c3,
                uint8_t __c4, uint8_t __c5, uint8_t __c6, uint8_t __c7,
                uint8_t __c8, uint8_t __c9, uint8_t __c10, uint8_t __c11,
                uint8_t __c12, uint8_t __c13, uint8_t __c14, uint8_t __c15) {
  return (v128_t)(__u8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_make(int16_t __c0, int16_t __c1, int16_t __c2, int16_t __c3,
                int16_t __c4, int16_t __c5, int16_t __c6, int16_t __c7) {
  return (v128_t)(__i16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_make(uint16_t __c0, uint16_t __c1, uint16_t __c2, uint16_t __c3,
                uint16_t __c4, uint16_t __c5, uint16_t __c6, uint16_t __c7) {
  return (v128_t)(__u16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_make(int32_t __c0,
                                                            int32_t __c1,
                                                            int32_t __c2,
                                                            int32_t __c3) {
  return (v128_t)(__i32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_make(uint32_t __c0,
                                                            uint32_t __c1,
                                                            uint32_t __c2,
                                                            uint32_t __c3) {
  return (v128_t)(__u32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_make(int64_t __c0,
                                                            int64_t __c1) {
  return (v128_t)(__i64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_make(uint64_t __c0,
                                                            uint64_t __c1) {
  return (v128_t)(__u64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_make(float __c0,
                                                            float __c1,
                                                            float __c2,
                                                            float __c3) {
  return (v128_t)(__f32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_make(double __c0,
                                                            double __c1) {
  return (v128_t)(__f64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i8x16_const(int8_t __c0, int8_t __c1, int8_t __c2, int8_t __c3,
                 int8_t __c4, int8_t __c5, int8_t __c6, int8_t __c7,
                 int8_t __c8, int8_t __c9, int8_t __c10, int8_t __c11,
                 int8_t __c12, int8_t __c13, int8_t __c14, int8_t __c15)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) __REQUIRE_CONSTANT(__c8)
                    __REQUIRE_CONSTANT(__c9) __REQUIRE_CONSTANT(__c10)
                        __REQUIRE_CONSTANT(__c11) __REQUIRE_CONSTANT(__c12)
                            __REQUIRE_CONSTANT(__c13) __REQUIRE_CONSTANT(__c14)
                                __REQUIRE_CONSTANT(__c15) {
  return (v128_t)(__i8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u8x16_const(uint8_t __c0, uint8_t __c1, uint8_t __c2, uint8_t __c3,
                 uint8_t __c4, uint8_t __c5, uint8_t __c6, uint8_t __c7,
                 uint8_t __c8, uint8_t __c9, uint8_t __c10, uint8_t __c11,
                 uint8_t __c12, uint8_t __c13, uint8_t __c14, uint8_t __c15)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) __REQUIRE_CONSTANT(__c8)
                    __REQUIRE_CONSTANT(__c9) __REQUIRE_CONSTANT(__c10)
                        __REQUIRE_CONSTANT(__c11) __REQUIRE_CONSTANT(__c12)
                            __REQUIRE_CONSTANT(__c13) __REQUIRE_CONSTANT(__c14)
                                __REQUIRE_CONSTANT(__c15) {
  return (v128_t)(__u8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_const(int16_t __c0, int16_t __c1, int16_t __c2, int16_t __c3,
                 int16_t __c4, int16_t __c5, int16_t __c6, int16_t __c7)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) {
  return (v128_t)(__i16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_const(uint16_t __c0, uint16_t __c1, uint16_t __c2, uint16_t __c3,
                 uint16_t __c4, uint16_t __c5, uint16_t __c6, uint16_t __c7)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) {
  return (v128_t)(__u16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_const(int32_t __c0, int32_t __c1, int32_t __c2, int32_t __c3)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) {
  return (v128_t)(__i32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_const(uint32_t __c0, uint32_t __c1, uint32_t __c2, uint32_t __c3)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) {
  return (v128_t)(__u32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_const(int64_t __c0,
                                                             int64_t __c1)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) {
  return (v128_t)(__i64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_const(uint64_t __c0,
                                                             uint64_t __c1)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) {
  return (v128_t)(__u64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_const(float __c0, float __c1, float __c2, float __c3)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) {
  return (v128_t)(__f32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_const(double __c0,
                                                             double __c1)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) {
  return (v128_t)(__f64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_const_splat(int8_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i8x16){__c, __c, __c, __c, __c, __c, __c, __c,
                           __c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_const_splat(uint8_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u8x16){__c, __c, __c, __c, __c, __c, __c, __c,
                           __c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_const_splat(int16_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i16x8){__c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_const_splat(uint16_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u16x8){__c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_const_splat(int32_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i32x4){__c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_const_splat(uint32_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u32x4){__c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_const_splat(int64_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i64x2){__c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_const_splat(uint64_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u64x2){__c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_const_splat(float __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__f32x4){__c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_const_splat(double __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__f64x2){__c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_splat(int8_t __a) {
  return (v128_t)(__i8x16){__a, __a, __a, __a, __a, __a, __a, __a,
                           __a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_splat(uint8_t __a) {
  return (v128_t)(__u8x16){__a, __a, __a, __a, __a, __a, __a, __a,
                           __a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ int8_t __DEFAULT_FN_ATTRS wasm_i8x16_extract_lane(v128_t __a,
                                                                    int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i8x16)__a)[__i];
}

static __inline__ uint8_t __DEFAULT_FN_ATTRS wasm_u8x16_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__u8x16)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int8_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i8x16 __v = (__i8x16)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    uint8_t __b)
    __REQUIRE_CONSTANT(__i) {
  __u8x16 __v = (__u8x16)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_splat(int16_t __a) {
  return (v128_t)(__i16x8){__a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_splat(uint16_t __a) {
  return (v128_t)(__u16x8){__a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ int16_t __DEFAULT_FN_ATTRS wasm_i16x8_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i16x8)__a)[__i];
}

static __inline__ uint16_t __DEFAULT_FN_ATTRS
wasm_u16x8_extract_lane(v128_t __a, int __i) __REQUIRE_CONSTANT(__i) {
  return ((__u16x8)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int16_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i16x8 __v = (__i16x8)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_replace_lane(
    v128_t __a, int __i, uint16_t __b) __REQUIRE_CONSTANT(__i) {
  __u16x8 __v = (__u16x8)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_splat(int32_t __a) {
  return (v128_t)(__i32x4){__a, __a, __a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_splat(uint32_t __a) {
  return (v128_t)(__u32x4){__a, __a, __a, __a};
}

static __inline__ int32_t __DEFAULT_FN_ATTRS wasm_i32x4_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i32x4)__a)[__i];
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS
wasm_u32x4_extract_lane(v128_t __a, int __i) __REQUIRE_CONSTANT(__i) {
  return ((__u32x4)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int32_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i32x4 __v = (__i32x4)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_replace_lane(
    v128_t __a, int __i, uint32_t __b) __REQUIRE_CONSTANT(__i) {
  __u32x4 __v = (__u32x4)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_splat(int64_t __a) {
  return (v128_t)(__i64x2){__a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_splat(uint64_t __a) {
  return (v128_t)(__u64x2){__a, __a};
}

static __inline__ int64_t __DEFAULT_FN_ATTRS wasm_i64x2_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i64x2)__a)[__i];
}

static __inline__ uint64_t __DEFAULT_FN_ATTRS
wasm_u64x2_extract_lane(v128_t __a, int __i) __REQUIRE_CONSTANT(__i) {
  return ((__u64x2)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int64_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i64x2 __v = (__i64x2)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_replace_lane(
    v128_t __a, int __i, uint64_t __b) __REQUIRE_CONSTANT(__i) {
  __u64x2 __v = (__u64x2)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_splat(float __a) {
  return (v128_t)(__f32x4){__a, __a, __a, __a};
}

static __inline__ float __DEFAULT_FN_ATTRS wasm_f32x4_extract_lane(v128_t __a,
                                                                   int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__f32x4)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    float __b)
    __REQUIRE_CONSTANT(__i) {
  __f32x4 __v = (__f32x4)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_splat(double __a) {
  return (v128_t)(__f64x2){__a, __a};
}

static __inline__ double __DEFAULT_FN_ATTRS wasm_f64x2_extract_lane(v128_t __a,
                                                                    int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__f64x2)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    double __b)
    __REQUIRE_CONSTANT(__i) {
  __f64x2 __v = (__f64x2)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a == (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a != (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a < (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a < (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a > (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a > (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a <= (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a <= (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a >= (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a >= (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a == (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a != (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a < (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a < (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a > (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a > (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a <= (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a <= (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a >= (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a >= (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a == (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a != (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a < (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a < (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a > (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a > (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a <= (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a <= (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a >= (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a >= (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a == (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a != (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a < (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a > (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a <= (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a >= (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a == (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a != (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a < (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a > (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a <= (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a >= (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a == (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a != (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a < (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a > (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a <= (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a >= (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_not(v128_t __a) {
  return ~__a;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_and(v128_t __a,
                                                          v128_t __b) {
  return __a & __b;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_or(v128_t __a,
                                                         v128_t __b) {
  return __a | __b;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_xor(v128_t __a,
                                                          v128_t __b) {
  return __a ^ __b;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_andnot(v128_t __a,
                                                             v128_t __b) {
  return __a & ~__b;
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_v128_any_true(v128_t __a) {
  return __builtin_wasm_any_true_v128((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_bitselect(v128_t __a,
                                                                v128_t __b,
                                                                v128_t __mask) {
  return (v128_t)__builtin_wasm_bitselect((__i32x4)__a, (__i32x4)__b,
                                          (__i32x4)__mask);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i8x16((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_neg(v128_t __a) {
  return (v128_t)(-(__u8x16)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i8x16_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i8x16((__i8x16)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i8x16_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i8x16((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_popcnt(v128_t __a) {
  return (v128_t)__builtin_elementwise_popcount((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i8x16)__a << (__b & 0x7));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i8x16)__a >> (__b & 0x7));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u8x16)__a >> (__b & 0x7));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u8x16)__a + (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u8x16)__a - (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_avgr(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_avgr_u_i8x16((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i16x8((__i16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_neg(v128_t __a) {
  return (v128_t)(-(__u16x8)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i16x8_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i16x8((__i16x8)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i16x8_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i16x8((__i16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i16x8)__a << (__b & 0xF));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i16x8)__a >> (__b & 0xF));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u16x8)__a >> (__b & 0xF));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u16x8)__a + (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__i16x8)__a - (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u16x8)__a * (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_avgr(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_avgr_u_i16x8((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i32x4((__i32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_neg(v128_t __a) {
  return (v128_t)(-(__u32x4)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i32x4_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i32x4((__i32x4)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i32x4_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i32x4((__i32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i32x4)__a << (__b & 0x1F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i32x4)__a >> (__b & 0x1F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u32x4)__a >> (__b & 0x1F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u32x4)__a + (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u32x4)__a - (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u32x4)__a * (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__i32x4)__a, (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__u32x4)__a, (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__i32x4)__a, (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__u32x4)__a, (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_dot_i16x8(v128_t __a,
                                                                 v128_t __b) {
  return (v128_t)__builtin_wasm_dot_s_i32x4_i16x8((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i64x2((__i64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_neg(v128_t __a) {
  return (v128_t)(-(__u64x2)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i64x2_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i64x2((__i64x2)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i64x2_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i64x2((__i64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i64x2)__a << ((int64_t)__b & 0x3F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i64x2)__a >> ((int64_t)__b & 0x3F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u64x2)__a >> ((int64_t)__b & 0x3F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u64x2)__a + (__u64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u64x2)__a - (__u64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u64x2)__a * (__u64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_neg(v128_t __a) {
  return (v128_t)(-(__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_sqrt(v128_t __a) {
  return (v128_t)__builtin_wasm_sqrt_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_ceil(v128_t __a) {
  return (v128_t)__builtin_wasm_ceil_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_floor(v128_t __a) {
  return (v128_t)__builtin_wasm_floor_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_trunc(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_nearest(v128_t __a) {
  return (v128_t)__builtin_wasm_nearest_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a + (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a - (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a * (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_div(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a / (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_min_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_max_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_pmin(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmin_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_pmax(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmax_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_neg(v128_t __a) {
  return (v128_t)(-(__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_sqrt(v128_t __a) {
  return (v128_t)__builtin_wasm_sqrt_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_ceil(v128_t __a) {
  return (v128_t)__builtin_wasm_ceil_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_floor(v128_t __a) {
  return (v128_t)__builtin_wasm_floor_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_trunc(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_nearest(v128_t __a) {
  return (v128_t)__builtin_wasm_nearest_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a + (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a - (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a * (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_div(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a / (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_min_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_max_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_pmin(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmin_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_pmax(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmax_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_trunc_sat_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_s_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_trunc_sat_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_u_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_convert_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__i32x4)__a, __f32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_convert_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__u32x4)__a, __f32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f64x2_convert_low_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__i32x2){__a[0], __a[1]}, __f64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f64x2_convert_low_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__u32x2){__a[0], __a[1]}, __f64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_trunc_sat_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_sat_s_zero_f64x2_i32x4((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_trunc_sat_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_sat_u_zero_f64x2_i32x4((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_demote_f64x2_zero(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      __builtin_shufflevector((__f64x2)__a, (__f64x2){0, 0}, 0, 1, 2, 3),
      __f32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f64x2_promote_low_f32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__f32x2){((__f32x4)__a)[0], ((__f32x4)__a)[1]}, __f64x2);
}

#define wasm_i8x16_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7, __c8, __c9, __c10, __c11, __c12, __c13,       \\
                           __c14, __c15)                                       \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), __c0, __c1, __c2, __c3, __c4, __c5,      \\
      __c6, __c7, __c8, __c9, __c10, __c11, __c12, __c13, __c14, __c15))

#define wasm_i16x8_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7)                                               \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), (__c0)*2, (__c0)*2 + 1, (__c1)*2,        \\
      (__c1)*2 + 1, (__c2)*2, (__c2)*2 + 1, (__c3)*2, (__c3)*2 + 1, (__c4)*2,  \\
      (__c4)*2 + 1, (__c5)*2, (__c5)*2 + 1, (__c6)*2, (__c6)*2 + 1, (__c7)*2,  \\
      (__c7)*2 + 1))

#define wasm_i32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)                   \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), (__c0)*4, (__c0)*4 + 1, (__c0)*4 + 2,    \\
      (__c0)*4 + 3, (__c1)*4, (__c1)*4 + 1, (__c1)*4 + 2, (__c1)*4 + 3,        \\
      (__c2)*4, (__c2)*4 + 1, (__c2)*4 + 2, (__c2)*4 + 3, (__c3)*4,            \\
      (__c3)*4 + 1, (__c3)*4 + 2, (__c3)*4 + 3))

#define wasm_i64x2_shuffle(__a, __b, __c0, __c1)                               \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), (__c0)*8, (__c0)*8 + 1, (__c0)*8 + 2,    \\
      (__c0)*8 + 3, (__c0)*8 + 4, (__c0)*8 + 5, (__c0)*8 + 6, (__c0)*8 + 7,    \\
      (__c1)*8, (__c1)*8 + 1, (__c1)*8 + 2, (__c1)*8 + 3, (__c1)*8 + 4,        \\
      (__c1)*8 + 5, (__c1)*8 + 6, (__c1)*8 + 7))

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_swizzle(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_wasm_swizzle_i8x16((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i8x16_narrow_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_s_i8x16_i16x8((__i16x8)__a,
                                                     (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u8x16_narrow_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_u_i8x16_i16x8((__i16x8)__a,
                                                     (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_narrow_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_s_i16x8_i32x4((__i32x4)__a,
                                                     (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_narrow_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_u_i16x8_i32x4((__i32x4)__a,
                                                     (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extend_low_i8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i8x8){((__i8x16)__a)[0], ((__i8x16)__a)[1], ((__i8x16)__a)[2],
               ((__i8x16)__a)[3], ((__i8x16)__a)[4], ((__i8x16)__a)[5],
               ((__i8x16)__a)[6], ((__i8x16)__a)[7]},
      __i16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extend_high_i8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i8x8){((__i8x16)__a)[8], ((__i8x16)__a)[9], ((__i8x16)__a)[10],
               ((__i8x16)__a)[11], ((__i8x16)__a)[12], ((__i8x16)__a)[13],
               ((__i8x16)__a)[14], ((__i8x16)__a)[15]},
      __i16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extend_low_u8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u8x8){((__u8x16)__a)[0], ((__u8x16)__a)[1], ((__u8x16)__a)[2],
               ((__u8x16)__a)[3], ((__u8x16)__a)[4], ((__u8x16)__a)[5],
               ((__u8x16)__a)[6], ((__u8x16)__a)[7]},
      __u16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extend_high_u8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u8x8){((__u8x16)__a)[8], ((__u8x16)__a)[9], ((__u8x16)__a)[10],
               ((__u8x16)__a)[11], ((__u8x16)__a)[12], ((__u8x16)__a)[13],
               ((__u8x16)__a)[14], ((__u8x16)__a)[15]},
      __u16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extend_low_i16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i16x4){((__i16x8)__a)[0], ((__i16x8)__a)[1], ((__i16x8)__a)[2],
                ((__i16x8)__a)[3]},
      __i32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extend_high_i16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i16x4){((__i16x8)__a)[4], ((__i16x8)__a)[5], ((__i16x8)__a)[6],
                ((__i16x8)__a)[7]},
      __i32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extend_low_u16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u16x4){((__u16x8)__a)[0], ((__u16x8)__a)[1], ((__u16x8)__a)[2],
                ((__u16x8)__a)[3]},
      __u32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extend_high_u16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u16x4){((__u16x8)__a)[4], ((__u16x8)__a)[5], ((__u16x8)__a)[6],
                ((__u16x8)__a)[7]},
      __u32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extend_low_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i32x2){((__i32x4)__a)[0], ((__i32x4)__a)[1]}, __i64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extend_high_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i32x2){((__i32x4)__a)[2], ((__i32x4)__a)[3]}, __i64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extend_low_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u32x2){((__u32x4)__a)[0], ((__u32x4)__a)[1]}, __u64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extend_high_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u32x2){((__u32x4)__a)[2], ((__u32x4)__a)[3]}, __u64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extadd_pairwise_i8x16(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i8x16_s_i16x8((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extadd_pairwise_u8x16(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i8x16_u_i16x8((__u8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extadd_pairwise_i16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i16x8_s_i32x4((__i16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extadd_pairwise_u16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i16x8_u_i32x4((__u16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extmul_low_i8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__i16x8)wasm_i16x8_extend_low_i8x16(__a) *
                  (__i16x8)wasm_i16x8_extend_low_i8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extmul_high_i8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__i16x8)wasm_i16x8_extend_high_i8x16(__a) *
                  (__i16x8)wasm_i16x8_extend_high_i8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extmul_low_u8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__u16x8)wasm_u16x8_extend_low_u8x16(__a) *
                  (__u16x8)wasm_u16x8_extend_low_u8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extmul_high_u8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__u16x8)wasm_u16x8_extend_high_u8x16(__a) *
                  (__u16x8)wasm_u16x8_extend_high_u8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extmul_low_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__i32x4)wasm_i32x4_extend_low_i16x8(__a) *
                  (__i32x4)wasm_i32x4_extend_low_i16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extmul_high_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__i32x4)wasm_i32x4_extend_high_i16x8(__a) *
                  (__i32x4)wasm_i32x4_extend_high_i16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extmul_low_u16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__u32x4)wasm_u32x4_extend_low_u16x8(__a) *
                  (__u32x4)wasm_u32x4_extend_low_u16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extmul_high_u16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__u32x4)wasm_u32x4_extend_high_u16x8(__a) *
                  (__u32x4)wasm_u32x4_extend_high_u16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extmul_low_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__i64x2)wasm_i64x2_extend_low_i32x4(__a) *
                  (__i64x2)wasm_i64x2_extend_low_i32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extmul_high_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__i64x2)wasm_i64x2_extend_high_i32x4(__a) *
                  (__i64x2)wasm_i64x2_extend_high_i32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extmul_low_u32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__u64x2)wasm_u64x2_extend_low_u32x4(__a) *
                  (__u64x2)wasm_u64x2_extend_low_u32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extmul_high_u32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__u64x2)wasm_u64x2_extend_high_u32x4(__a) *
                  (__u64x2)wasm_u64x2_extend_high_u32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_q15mulr_sat(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_q15mulr_sat_s_i16x8((__i16x8)__a, (__i16x8)__b);
}

// Old intrinsic names supported to ease transitioning to the standard names. Do
// not use these; they will be removed in the near future.

#define __DEPRECATED_FN_ATTRS(__replacement)                                   \\
  __DEFAULT_FN_ATTRS __attribute__(                                            \\
      (deprecated("use " __replacement " instead", __replacement)))

#define __WASM_STR(X) #X

#ifdef __DEPRECATED
#define __DEPRECATED_WASM_MACRO(__name, __replacement)                         \\
  _Pragma(__WASM_STR(GCC warning(                                              \\
      "'" __name "' is deprecated: use '" __replacement "' instead")))
#else
#define __DEPRECATED_WASM_MACRO(__name, __replacement)
#endif

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load8_splat")
wasm_v8x16_load_splat(const void *__mem) {
  return wasm_v128_load8_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load16_splat")
wasm_v16x8_load_splat(const void *__mem) {
  return wasm_v128_load16_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load32_splat")
wasm_v32x4_load_splat(const void *__mem) {
  return wasm_v128_load32_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load64_splat")
wasm_v64x2_load_splat(const void *__mem) {
  return wasm_v128_load64_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_load8x8")
wasm_i16x8_load_8x8(const void *__mem) {
  return wasm_i16x8_load8x8(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_load8x8")
wasm_u16x8_load_8x8(const void *__mem) {
  return wasm_u16x8_load8x8(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_load16x4")
wasm_i32x4_load_16x4(const void *__mem) {
  return wasm_i32x4_load16x4(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_load16x4")
wasm_u32x4_load_16x4(const void *__mem) {
  return wasm_u32x4_load16x4(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i64x2_load32x2")
wasm_i64x2_load_32x2(const void *__mem) {
  return wasm_i64x2_load32x2(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u64x2_load32x2")
wasm_u64x2_load_32x2(const void *__mem) {
  return wasm_u64x2_load32x2(__mem);
}

#define wasm_v8x16_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7, __c8, __c9, __c10, __c11, __c12, __c13,       \\
                           __c14, __c15)                                       \\
  __DEPRECATED_WASM_MACRO("wasm_v8x16_shuffle", "wasm_i8x16_shuffle")          \\
  wasm_i8x16_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7, \\
                     __c8, __c9, __c10, __c11, __c12, __c13, __c14, __c15)

#define wasm_v16x8_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7)                                               \\
  __DEPRECATED_WASM_MACRO("wasm_v16x8_shuffle", "wasm_i16x8_shuffle")          \\
  wasm_i16x8_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7)

#define wasm_v32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)                   \\
  __DEPRECATED_WASM_MACRO("wasm_v32x4_shuffle", "wasm_i32x4_shuffle")          \\
  wasm_i32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)

#define wasm_v64x2_shuffle(__a, __b, __c0, __c1)                               \\
  __DEPRECATED_WASM_MACRO("wasm_v64x2_shuffle", "wasm_i64x2_shuffle")          \\
  wasm_i64x2_shuffle(__a, __b, __c0, __c1)

// Relaxed SIMD intrinsics

#define __RELAXED_FN_ATTRS                                                     \\
  __attribute__((__always_inline__, __nodebug__, __target__("relaxed-simd"),   \\
                 __min_vector_width__(128)))

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f32x4_relaxed_madd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_madd_f32x4((__f32x4)__a, (__f32x4)__b,
                                                   (__f32x4)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f32x4_relaxed_nmadd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_nmadd_f32x4((__f32x4)__a, (__f32x4)__b,
                                                    (__f32x4)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f64x2_relaxed_madd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_madd_f64x2((__f64x2)__a, (__f64x2)__b,
                                                   (__f64x2)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f64x2_relaxed_nmadd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_nmadd_f64x2((__f64x2)__a, (__f64x2)__b,
                                                    (__f64x2)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i8x16_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i8x16(
      (__i8x16)__a, (__i8x16)__b, (__i8x16)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i16x8_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i16x8(
      (__i16x8)__a, (__i16x8)__b, (__i16x8)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i32x4(
      (__i32x4)__a, (__i32x4)__b, (__i32x4)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i64x2_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i64x2(
      (__i64x2)__a, (__i64x2)__b, (__i64x2)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i8x16_relaxed_swizzle(v128_t __a, v128_t __s) {
  return (v128_t)__builtin_wasm_relaxed_swizzle_i8x16((__i8x16)__a,
                                                      (__i8x16)__s);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f32x4_relaxed_min(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_min_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f32x4_relaxed_max(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_max_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f64x2_relaxed_min(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_min_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f64x2_relaxed_max(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_max_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_trunc_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_s_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_u32x4_relaxed_trunc_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_u_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_trunc_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_s_zero_i32x4_f64x2((__f64x2)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_u32x4_relaxed_trunc_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_u_zero_i32x4_f64x2((__f64x2)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i16x8_relaxed_q15mulr(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_q15mulr_s_i16x8((__i16x8)__a,
                                                        (__i16x8)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i16x8_relaxed_dot_i8x16_i7x16(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_dot_i8x16_i7x16_s_i16x8((__i8x16)__a,
                                                                (__i8x16)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_dot_i8x16_i7x16_add(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_dot_i8x16_i7x16_add_s_i32x4(
      (__i8x16)__a, (__i8x16)__b, (__i32x4)__c);
}

// FP16 intrinsics
#define __FP16_FN_ATTRS                                                        \\
  __attribute__((__always_inline__, __nodebug__, __target__("fp16"),           \\
                 __min_vector_width__(128)))

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_splat(float __a) {
  return (v128_t)__builtin_wasm_splat_f16x8(__a);
}

#ifdef __wasm_fp16__
// TODO Replace the following macros with regular C functions and use normal
// target-independent vector code like the other replace/extract instructions.

#define wasm_f16x8_extract_lane(__a, __i)                                      \\
  (__builtin_wasm_extract_lane_f16x8((__f16x8)(__a), __i))

#define wasm_f16x8_replace_lane(__a, __i, __b)                                 \\
  ((v128_t)__builtin_wasm_replace_lane_f16x8((__f16x8)(__a), __i, __b))

#endif

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_neg(v128_t __a) {
  return (v128_t)(-(__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_sqrt(v128_t __a) {
  return (v128_t)__builtin_wasm_sqrt_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_ceil(v128_t __a) {
  return (v128_t)__builtin_wasm_ceil_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_floor(v128_t __a) {
  return (v128_t)__builtin_wasm_floor_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_trunc(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_nearest(v128_t __a) {
  return (v128_t)__builtin_wasm_nearest_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_eq(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a == (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_ne(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a != (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_lt(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a < (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_gt(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a > (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_le(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a <= (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_ge(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a >= (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_add(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a + (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_sub(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a - (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_mul(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a * (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_div(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a / (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_min(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)__builtin_wasm_min_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_max(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)__builtin_wasm_max_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_pmin(v128_t __a,
                                                         v128_t __b) {
  return (v128_t)__builtin_wasm_pmin_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_pmax(v128_t __a,
                                                         v128_t __b) {
  return (v128_t)__builtin_wasm_pmax_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS
wasm_i16x8_trunc_sat_f16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_s_i16x8_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS
wasm_u16x8_trunc_sat_f16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_u_i16x8_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_convert_i16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector((__i16x8)__a, __f16x8);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_convert_u16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector((__u16x8)__a, __f16x8);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_relaxed_madd(v128_t __a,
                                                                 v128_t __b,
                                                                 v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_madd_f16x8((__f16x8)__a, (__f16x8)__b,
                                                   (__f16x8)__c);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_relaxed_nmadd(v128_t __a,
                                                                  v128_t __b,
                                                                  v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_nmadd_f16x8((__f16x8)__a, (__f16x8)__b,
                                                    (__f16x8)__c);
}

// Deprecated intrinsics

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i8x16_swizzle")
wasm_v8x16_swizzle(v128_t __a, v128_t __b) {
  return wasm_i8x16_swizzle(__a, __b);
}

static __inline__ bool __DEPRECATED_FN_ATTRS("wasm_v128_any_true")
wasm_i8x16_any_true(v128_t __a) {
  return wasm_v128_any_true(__a);
}

static __inline__ bool __DEPRECATED_FN_ATTRS("wasm_v128_any_true")
wasm_i16x8_any_true(v128_t __a) {
  return wasm_v128_any_true(__a);
}

static __inline__ bool __DEPRECATED_FN_ATTRS("wasm_v128_any_true")
wasm_i32x4_any_true(v128_t __a) {
  return wasm_v128_any_true(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i8x16_add_sat")
wasm_i8x16_add_saturate(v128_t __a, v128_t __b) {
  return wasm_i8x16_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u8x16_add_sat")
wasm_u8x16_add_saturate(v128_t __a, v128_t __b) {
  return wasm_u8x16_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i8x16_sub_sat")
wasm_i8x16_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_i8x16_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u8x16_sub_sat")
wasm_u8x16_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_u8x16_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_add_sat")
wasm_i16x8_add_saturate(v128_t __a, v128_t __b) {
  return wasm_i16x8_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_add_sat")
wasm_u16x8_add_saturate(v128_t __a, v128_t __b) {
  return wasm_u16x8_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_sub_sat")
wasm_i16x8_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_i16x8_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_sub_sat")
wasm_u16x8_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_u16x8_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_extend_low_i8x16")
wasm_i16x8_widen_low_i8x16(v128_t __a) {
  return wasm_i16x8_extend_low_i8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_extend_high_i8x16")
wasm_i16x8_widen_high_i8x16(v128_t __a) {
  return wasm_i16x8_extend_high_i8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_extend_low_u8x16")
wasm_i16x8_widen_low_u8x16(v128_t __a) {
  return wasm_u16x8_extend_low_u8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_extend_high_u8x16")
wasm_i16x8_widen_high_u8x16(v128_t __a) {
  return wasm_u16x8_extend_high_u8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_extend_low_i16x8")
wasm_i32x4_widen_low_i16x8(v128_t __a) {
  return wasm_i32x4_extend_low_i16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_extend_high_i16x8")
wasm_i32x4_widen_high_i16x8(v128_t __a) {
  return wasm_i32x4_extend_high_i16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_extend_low_u16x8")
wasm_i32x4_widen_low_u16x8(v128_t __a) {
  return wasm_u32x4_extend_low_u16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_extend_high_u16x8")
wasm_i32x4_widen_high_u16x8(v128_t __a) {
  return wasm_u32x4_extend_high_u16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_trunc_sat_f32x4")
wasm_i32x4_trunc_saturate_f32x4(v128_t __a) {
  return wasm_i32x4_trunc_sat_f32x4(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_trunc_sat_f32x4")
wasm_u32x4_trunc_saturate_f32x4(v128_t __a) {
  return wasm_u32x4_trunc_sat_f32x4(__a);
}

// Undefine helper macros
#undef __DEFAULT_FN_ATTRS
#undef __DEPRECATED_FN_ATTRS

#endif // __WASM_SIMD128_H
`,"mm_malloc.h":`/*===---- mm_malloc.h - Allocating and Freeing Aligned Memory Blocks -------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __MM_MALLOC_H
#define __MM_MALLOC_H

#include <stdlib.h>

#ifdef _WIN32
#include <malloc.h>
#else
#ifndef __cplusplus
extern int posix_memalign(void **__memptr, size_t __alignment, size_t __size);
#else
// Some systems (e.g. those with GNU libc) declare posix_memalign with an
// exception specifier. Via an "egregious workaround" in
// Sema::CheckEquivalentExceptionSpec, Clang accepts the following as a valid
// redeclaration of glibc's declaration.
extern "C" int posix_memalign(void **__memptr, size_t __alignment, size_t __size);
#endif
#endif

#if !(defined(_WIN32) && defined(_mm_malloc))
static __inline__ void *__attribute__((__always_inline__, __nodebug__,
                                       __malloc__, __alloc_size__(1),
                                       __alloc_align__(2)))
_mm_malloc(size_t __size, size_t __align) {
  if (__align == 1) {
    return malloc(__size);
  }

  if (!(__align & (__align - 1)) && __align < sizeof(void *))
    __align = sizeof(void *);

  void *__mallocedMemory;
#if defined(__MINGW32__)
  __mallocedMemory = __mingw_aligned_malloc(__size, __align);
#elif defined(_WIN32)
  __mallocedMemory = _aligned_malloc(__size, __align);
#else
  if (posix_memalign(&__mallocedMemory, __align, __size))
    return 0;
#endif

  return __mallocedMemory;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_free(void *__p)
{
#if defined(__MINGW32__)
  __mingw_aligned_free(__p);
#elif defined(_WIN32)
  _aligned_free(__p);
#else
  free(__p);
#endif
}
#endif

#endif /* __MM_MALLOC_H */
`});var No="include/wasm-idle/simd",Ar="__wasm_idle_simd_target.h",Ro=`#ifndef __wasm_idle_simd_target_h__
#define __wasm_idle_simd_target_h__
#ifndef __wasm_simd128__
#undef __SSE__
#undef __SSE2__
#undef __SSE3__
#undef __SSSE3__
#undef __SSE4_1__
#undef __SSE4_2__
#undef __AVX__
#undef __AVX2__
#endif
#endif
`;function Er(e){return`${e.replace(/\/+$/,"")}/${No}`}function Sr(e="",_=!0){let n=Er(e);return["-target-feature","+simd128",...wr,"-include",`${n}/${Ar}`,..._?["-internal-isystem",n]:[]]}function Ir(e,_=""){let n=Er(_),t=n.split("/").filter(Boolean);for(let i=1;i<=t.length;i++)e.mkdirTree(`${n.startsWith("/")?"/":""}${t.slice(0,i).join("/")}`);let a=new TextEncoder;e.mkdirTree(`${n}/emscripten`);for(let[i,r]of Object.entries(yr)){let s=i==="xmmintrin.h"?`emscripten/${i}`:i;e.writeFile(`${n}/${s}`,a.encode(r))}e.writeFile(`${n}/xmmintrin.h`,a.encode(`#ifndef __wasm_idle_xmmintrin_h__
#define __wasm_idle_xmmintrin_h__
#include "emscripten/xmmintrin.h"
#undef _mm_malloc
#undef _mm_free
#include <mm_malloc.h>
#endif
`)),e.writeFile(`${n}/x86intrin.h`,a.encode(`#ifndef __wasm_idle_x86intrin_h__
#define __wasm_idle_x86intrin_h__
/* Wasm compatibility for SSE through AVX2; native x86-only intrinsics are excluded. */
#include <immintrin.h>
#endif
`)),e.writeFile(`${n}/${Ar}`,a.encode(Ro))}var ct=Object.freeze({name:"clang",version:"22.1.8",revision:"ca7933e47d3a3451d81e72ac174dcb5aa28b59d1"}),ut=Object.freeze({path:"ostream",bytes:8445,sha256:"f193fb44780e6aed1fb4cf9da83142fcceb62efc7d4087cd051c117db12fce81"}),Nr=Object.freeze({"__algorithm/ranges_contains_subrange.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___ALGORITHM_RANGES_CONTAINS_SUBRANGE_H
#define _LIBCPP___ALGORITHM_RANGES_CONTAINS_SUBRANGE_H

#include <__algorithm/ranges_search.h>
#include <__config>
#include <__functional/identity.h>
#include <__functional/ranges_operations.h>
#include <__functional/reference_wrapper.h>
#include <__iterator/concepts.h>
#include <__iterator/indirectly_comparable.h>
#include <__iterator/projected.h>
#include <__ranges/access.h>
#include <__ranges/concepts.h>
#include <__ranges/size.h>
#include <__ranges/subrange.h>
#include <__utility/move.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_PUSH_MACROS
#include <__undef_macros>

#if _LIBCPP_STD_VER >= 23

_LIBCPP_BEGIN_NAMESPACE_STD

namespace ranges {
struct __contains_subrange {
  template <forward_iterator _Iter1,
            sentinel_for<_Iter1> _Sent1,
            forward_iterator _Iter2,
            sentinel_for<_Iter2> _Sent2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires indirectly_comparable<_Iter1, _Iter2, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool static operator()(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred __pred   = {},
      _Proj1 __proj1 = {},
      _Proj2 __proj2 = {}) {
    if (__first2 == __last2)
      return true;

    auto __ret = ranges::search(
        std::move(__first1), __last1, std::move(__first2), __last2, __pred, std::ref(__proj1), std::ref(__proj2));
    return __ret.empty() == false;
  }

  template <forward_range _Range1,
            forward_range _Range2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires indirectly_comparable<iterator_t<_Range1>, iterator_t<_Range2>, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool static
  operator()(_Range1&& __range1, _Range2&& __range2, _Pred __pred = {}, _Proj1 __proj1 = {}, _Proj2 __proj2 = {}) {
    if constexpr (sized_range<_Range2>) {
      if (ranges::size(__range2) == 0)
        return true;
    } else {
      if (ranges::begin(__range2) == ranges::end(__range2))
        return true;
    }

    auto __ret = ranges::search(__range1, __range2, __pred, std::ref(__proj1), std::ref(__proj2));
    return __ret.empty() == false;
  }
};

inline namespace __cpo {
inline constexpr auto contains_subrange = __contains_subrange{};
} // namespace __cpo
} // namespace ranges

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_STD_VER >= 23

_LIBCPP_POP_MACROS

#endif // _LIBCPP___ALGORITHM_RANGES_CONTAINS_SUBRANGE_H
`,"__algorithm/ranges_ends_with.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___ALGORITHM_RANGES_ENDS_WITH_H
#define _LIBCPP___ALGORITHM_RANGES_ENDS_WITH_H

#include <__algorithm/ranges_equal.h>
#include <__algorithm/ranges_starts_with.h>
#include <__config>
#include <__functional/identity.h>
#include <__functional/ranges_operations.h>
#include <__functional/reference_wrapper.h>
#include <__iterator/advance.h>
#include <__iterator/concepts.h>
#include <__iterator/distance.h>
#include <__iterator/indirectly_comparable.h>
#include <__iterator/reverse_iterator.h>
#include <__ranges/access.h>
#include <__ranges/concepts.h>
#include <__ranges/size.h>
#include <__utility/move.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_PUSH_MACROS
#include <__undef_macros>

#if _LIBCPP_STD_VER >= 23

_LIBCPP_BEGIN_NAMESPACE_STD

namespace ranges {
struct __ends_with {
  template <class _Iter1, class _Sent1, class _Iter2, class _Sent2, class _Pred, class _Proj1, class _Proj2>
  _LIBCPP_HIDE_FROM_ABI static constexpr bool __ends_with_fn_impl_bidirectional(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred& __pred,
      _Proj1& __proj1,
      _Proj2& __proj2) {
    auto __rbegin1 = std::make_reverse_iterator(__last1);
    auto __rend1   = std::make_reverse_iterator(__first1);
    auto __rbegin2 = std::make_reverse_iterator(__last2);
    auto __rend2   = std::make_reverse_iterator(__first2);
    return ranges::starts_with(
        __rbegin1, __rend1, __rbegin2, __rend2, std::ref(__pred), std::ref(__proj1), std::ref(__proj2));
  }

  template <class _Iter1, class _Sent1, class _Iter2, class _Sent2, class _Pred, class _Proj1, class _Proj2>
  _LIBCPP_HIDE_FROM_ABI static constexpr bool __ends_with_fn_impl(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred& __pred,
      _Proj1& __proj1,
      _Proj2& __proj2) {
    if constexpr (std::bidirectional_iterator<_Sent1> && std::bidirectional_iterator<_Sent2> &&
                  (!std::random_access_iterator<_Sent1>) && (!std::random_access_iterator<_Sent2>)) {
      return __ends_with_fn_impl_bidirectional(__first1, __last1, __first2, __last2, __pred, __proj1, __proj2);

    } else {
      auto __n1 = ranges::distance(__first1, __last1);
      auto __n2 = ranges::distance(__first2, __last2);
      if (__n2 == 0)
        return true;
      if (__n2 > __n1)
        return false;

      return __ends_with_fn_impl_with_offset(
          std::move(__first1),
          std::move(__last1),
          std::move(__first2),
          std::move(__last2),
          __pred,
          __proj1,
          __proj2,
          __n1 - __n2);
    }
  }

  template <class _Iter1,
            class _Sent1,
            class _Iter2,
            class _Sent2,
            class _Pred,
            class _Proj1,
            class _Proj2,
            class _Offset>
  static _LIBCPP_HIDE_FROM_ABI constexpr bool __ends_with_fn_impl_with_offset(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred& __pred,
      _Proj1& __proj1,
      _Proj2& __proj2,
      _Offset __offset) {
    if constexpr (std::bidirectional_iterator<_Sent1> && std::bidirectional_iterator<_Sent2> &&
                  !std::random_access_iterator<_Sent1> && !std::random_access_iterator<_Sent2>) {
      return __ends_with_fn_impl_bidirectional(
          std::move(__first1), std::move(__last1), std::move(__first2), std::move(__last2), __pred, __proj1, __proj2);

    } else {
      ranges::advance(__first1, __offset);
      return ranges::equal(
          std::move(__first1),
          std::move(__last1),
          std::move(__first2),
          std::move(__last2),
          std::ref(__pred),
          std::ref(__proj1),
          std::ref(__proj2));
    }
  }

  template <input_iterator _Iter1,
            sentinel_for<_Iter1> _Sent1,
            input_iterator _Iter2,
            sentinel_for<_Iter2> _Sent2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires(forward_iterator<_Iter1> || sized_sentinel_for<_Sent1, _Iter1>) &&
            (forward_iterator<_Iter2> || sized_sentinel_for<_Sent2, _Iter2>) &&
            indirectly_comparable<_Iter1, _Iter2, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool operator()(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred __pred   = {},
      _Proj1 __proj1 = {},
      _Proj2 __proj2 = {}) const {
    return __ends_with_fn_impl(
        std::move(__first1), std::move(__last1), std::move(__first2), std::move(__last2), __pred, __proj1, __proj2);
  }

  template <input_range _Range1,
            input_range _Range2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires(forward_range<_Range1> || sized_range<_Range1>) && (forward_range<_Range2> || sized_range<_Range2>) &&
            indirectly_comparable<iterator_t<_Range1>, iterator_t<_Range2>, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool operator()(
      _Range1&& __range1, _Range2&& __range2, _Pred __pred = {}, _Proj1 __proj1 = {}, _Proj2 __proj2 = {}) const {
    if constexpr (sized_range<_Range1> && sized_range<_Range2>) {
      auto __n1 = ranges::size(__range1);
      auto __n2 = ranges::size(__range2);
      if (__n2 == 0)
        return true;
      if (__n2 > __n1)
        return false;
      auto __offset = __n1 - __n2;

      return __ends_with_fn_impl_with_offset(
          ranges::begin(__range1),
          ranges::end(__range1),
          ranges::begin(__range2),
          ranges::end(__range2),
          __pred,
          __proj1,
          __proj2,
          __offset);

    } else {
      return __ends_with_fn_impl(
          ranges::begin(__range1),
          ranges::end(__range1),
          ranges::begin(__range2),
          ranges::end(__range2),
          __pred,
          __proj1,
          __proj2);
    }
  }
};

inline namespace __cpo {
inline constexpr auto ends_with = __ends_with{};
} // namespace __cpo
} // namespace ranges

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_STD_VER >= 23

_LIBCPP_POP_MACROS

#endif // _LIBCPP___ALGORITHM_RANGES_ENDS_WITH_H
`,"__algorithm/ranges_find_last.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___ALGORITHM_RANGES_FIND_LAST_H
#define _LIBCPP___ALGORITHM_RANGES_FIND_LAST_H

#include <__config>
#include <__functional/identity.h>
#include <__functional/invoke.h>
#include <__functional/ranges_operations.h>
#include <__iterator/concepts.h>
#include <__iterator/indirectly_comparable.h>
#include <__iterator/next.h>
#include <__iterator/prev.h>
#include <__iterator/projected.h>
#include <__ranges/access.h>
#include <__ranges/concepts.h>
#include <__ranges/subrange.h>
#include <__utility/forward.h>
#include <__utility/move.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_PUSH_MACROS
#include <__undef_macros>

#if _LIBCPP_STD_VER >= 23

_LIBCPP_BEGIN_NAMESPACE_STD

namespace ranges {

template <class _Iter, class _Sent, class _Pred, class _Proj>
_LIBCPP_HIDE_FROM_ABI constexpr subrange<_Iter>
__find_last_impl(_Iter __first, _Sent __last, _Pred __pred, _Proj& __proj) {
  if (__first == __last) {
    return subrange<_Iter>(__first, __first);
  }

  if constexpr (bidirectional_iterator<_Iter>) {
    auto __last_it = ranges::next(__first, __last);
    for (auto __it = ranges::prev(__last_it); __it != __first; --__it) {
      if (__pred(std::invoke(__proj, *__it))) {
        return subrange<_Iter>(std::move(__it), std::move(__last_it));
      }
    }
    if (__pred(std::invoke(__proj, *__first))) {
      return subrange<_Iter>(std::move(__first), std::move(__last_it));
    }
    return subrange<_Iter>(__last_it, __last_it);
  } else {
    bool __found = false;
    _Iter __found_it;
    for (; __first != __last; ++__first) {
      if (__pred(std::invoke(__proj, *__first))) {
        __found    = true;
        __found_it = __first;
      }
    }

    if (__found) {
      return subrange<_Iter>(std::move(__found_it), std::move(__first));
    } else {
      return subrange<_Iter>(__first, __first);
    }
  }
}

struct __find_last {
  template <class _Type>
  struct __op {
    const _Type& __value;
    template <class _Elem>
    _LIBCPP_HIDE_FROM_ABI constexpr decltype(auto) operator()(_Elem&& __elem) const {
      return std::forward<_Elem>(__elem) == __value;
    }
  };

  template <forward_iterator _Iter, sentinel_for<_Iter> _Sent, class _Type, class _Proj = identity>
    requires indirect_binary_predicate<ranges::equal_to, projected<_Iter, _Proj>, const _Type*>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static subrange<_Iter>
  operator()(_Iter __first, _Sent __last, const _Type& __value, _Proj __proj = {}) {
    return ranges::__find_last_impl(std::move(__first), std::move(__last), __op<_Type>{__value}, __proj);
  }

  template <forward_range _Range, class _Type, class _Proj = identity>
    requires indirect_binary_predicate<ranges::equal_to, projected<iterator_t<_Range>, _Proj>, const _Type*>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static borrowed_subrange_t<_Range>
  operator()(_Range&& __range, const _Type& __value, _Proj __proj = {}) {
    return ranges::__find_last_impl(ranges::begin(__range), ranges::end(__range), __op<_Type>{__value}, __proj);
  }
};

struct __find_last_if {
  template <class _Pred>
  struct __op {
    _Pred& __pred;
    template <class _Elem>
    _LIBCPP_HIDE_FROM_ABI constexpr decltype(auto) operator()(_Elem&& __elem) const {
      return std::invoke(__pred, std::forward<_Elem>(__elem));
    }
  };

  template <forward_iterator _Iter,
            sentinel_for<_Iter> _Sent,
            class _Proj = identity,
            indirect_unary_predicate<projected<_Iter, _Proj>> _Pred>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static subrange<_Iter>
  operator()(_Iter __first, _Sent __last, _Pred __pred, _Proj __proj = {}) {
    return ranges::__find_last_impl(std::move(__first), std::move(__last), __op<_Pred>{__pred}, __proj);
  }

  template <forward_range _Range,
            class _Proj = identity,
            indirect_unary_predicate<projected<iterator_t<_Range>, _Proj>> _Pred>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static borrowed_subrange_t<_Range>
  operator()(_Range&& __range, _Pred __pred, _Proj __proj = {}) {
    return ranges::__find_last_impl(ranges::begin(__range), ranges::end(__range), __op<_Pred>{__pred}, __proj);
  }
};

struct __find_last_if_not {
  template <class _Pred>
  struct __op {
    _Pred& __pred;
    template <class _Elem>
    _LIBCPP_HIDE_FROM_ABI constexpr decltype(auto) operator()(_Elem&& __elem) const {
      return !std::invoke(__pred, std::forward<_Elem>(__elem));
    }
  };

  template <forward_iterator _Iter,
            sentinel_for<_Iter> _Sent,
            class _Proj = identity,
            indirect_unary_predicate<projected<_Iter, _Proj>> _Pred>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static subrange<_Iter>
  operator()(_Iter __first, _Sent __last, _Pred __pred, _Proj __proj = {}) {
    return ranges::__find_last_impl(std::move(__first), std::move(__last), __op<_Pred>{__pred}, __proj);
  }

  template <forward_range _Range,
            class _Proj = identity,
            indirect_unary_predicate<projected<iterator_t<_Range>, _Proj>> _Pred>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static borrowed_subrange_t<_Range>
  operator()(_Range&& __range, _Pred __pred, _Proj __proj = {}) {
    return ranges::__find_last_impl(ranges::begin(__range), ranges::end(__range), __op<_Pred>{__pred}, __proj);
  }
};

inline namespace __cpo {
inline constexpr auto find_last        = __find_last{};
inline constexpr auto find_last_if     = __find_last_if{};
inline constexpr auto find_last_if_not = __find_last_if_not{};
} // namespace __cpo
} // namespace ranges

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_STD_VER >= 23

_LIBCPP_POP_MACROS

#endif // _LIBCPP___ALGORITHM_RANGES_FIND_LAST_H
`,"__algorithm/ranges_fold.h":`// -*- C++ -*-
//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___ALGORITHM_RANGES_FOLD_H
#define _LIBCPP___ALGORITHM_RANGES_FOLD_H

#include <__concepts/assignable.h>
#include <__concepts/constructible.h>
#include <__concepts/convertible_to.h>
#include <__concepts/invocable.h>
#include <__concepts/movable.h>
#include <__config>
#include <__functional/invoke.h>
#include <__functional/reference_wrapper.h>
#include <__iterator/concepts.h>
#include <__iterator/iterator_traits.h>
#include <__iterator/next.h>
#include <__ranges/access.h>
#include <__ranges/concepts.h>
#include <__ranges/dangling.h>
#include <__type_traits/decay.h>
#include <__type_traits/invoke.h>
#include <__utility/forward.h>
#include <__utility/move.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_PUSH_MACROS
#include <__undef_macros>

_LIBCPP_BEGIN_NAMESPACE_STD

#if _LIBCPP_STD_VER >= 23

namespace ranges {
template <class _Ip, class _Tp>
struct in_value_result {
  _LIBCPP_NO_UNIQUE_ADDRESS _Ip in;
  _LIBCPP_NO_UNIQUE_ADDRESS _Tp value;

  template <class _I2, class _T2>
    requires convertible_to<const _Ip&, _I2> && convertible_to<const _Tp&, _T2>
  _LIBCPP_HIDE_FROM_ABI constexpr operator in_value_result<_I2, _T2>() const& {
    return {in, value};
  }

  template <class _I2, class _T2>
    requires convertible_to<_Ip, _I2> && convertible_to<_Tp, _T2>
  _LIBCPP_HIDE_FROM_ABI constexpr operator in_value_result<_I2, _T2>() && {
    return {std::move(in), std::move(value)};
  }
};

template <class _Ip, class _Tp>
using fold_left_with_iter_result = in_value_result<_Ip, _Tp>;

template <class _Fp, class _Tp, class _Ip, class _Rp, class _Up = decay_t<_Rp>>
concept __indirectly_binary_left_foldable_impl =
    convertible_to<_Rp, _Up> &&                    //
    movable<_Tp> &&                                //
    movable<_Up> &&                                //
    convertible_to<_Tp, _Up> &&                    //
    invocable<_Fp&, _Up, iter_reference_t<_Ip>> && //
    assignable_from<_Up&, invoke_result_t<_Fp&, _Up, iter_reference_t<_Ip>>>;

template <class _Fp, class _Tp, class _Ip>
concept __indirectly_binary_left_foldable =
    copy_constructible<_Fp> &&                     //
    invocable<_Fp&, _Tp, iter_reference_t<_Ip>> && //
    __indirectly_binary_left_foldable_impl<_Fp, _Tp, _Ip, invoke_result_t<_Fp&, _Tp, iter_reference_t<_Ip>>>;

struct __fold_left_with_iter {
  template <input_iterator _Ip, sentinel_for<_Ip> _Sp, class _Tp, __indirectly_binary_left_foldable<_Tp, _Ip> _Fp>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Ip __first, _Sp __last, _Tp __init, _Fp __f) {
    using _Up = decay_t<invoke_result_t<_Fp&, _Tp, iter_reference_t<_Ip>>>;

    if (__first == __last) {
      return fold_left_with_iter_result<_Ip, _Up>{std::move(__first), _Up(std::move(__init))};
    }

    _Up __result = std::invoke(__f, std::move(__init), *__first);
    for (++__first; __first != __last; ++__first) {
      __result = std::invoke(__f, std::move(__result), *__first);
    }

    return fold_left_with_iter_result<_Ip, _Up>{std::move(__first), std::move(__result)};
  }

  template <input_range _Rp, class _Tp, __indirectly_binary_left_foldable<_Tp, iterator_t<_Rp>> _Fp>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Rp&& __r, _Tp __init, _Fp __f) {
    auto __result = operator()(ranges::begin(__r), ranges::end(__r), std::move(__init), std::ref(__f));

    using _Up = decay_t<invoke_result_t<_Fp&, _Tp, range_reference_t<_Rp>>>;
    return fold_left_with_iter_result<borrowed_iterator_t<_Rp>, _Up>{std::move(__result.in), std::move(__result.value)};
  }
};

inline constexpr auto fold_left_with_iter = __fold_left_with_iter();

struct __fold_left {
  template <input_iterator _Ip, sentinel_for<_Ip> _Sp, class _Tp, __indirectly_binary_left_foldable<_Tp, _Ip> _Fp>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Ip __first, _Sp __last, _Tp __init, _Fp __f) {
    return fold_left_with_iter(std::move(__first), std::move(__last), std::move(__init), std::ref(__f)).value;
  }

  template <input_range _Rp, class _Tp, __indirectly_binary_left_foldable<_Tp, iterator_t<_Rp>> _Fp>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Rp&& __r, _Tp __init, _Fp __f) {
    return fold_left_with_iter(ranges::begin(__r), ranges::end(__r), std::move(__init), std::ref(__f)).value;
  }
};

inline constexpr auto fold_left = __fold_left();
} // namespace ranges

#endif // _LIBCPP_STD_VER >= 23

_LIBCPP_END_NAMESPACE_STD

_LIBCPP_POP_MACROS

#endif // _LIBCPP___ALGORITHM_RANGES_FOLD_H
`,"__algorithm/ranges_starts_with.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___ALGORITHM_RANGES_STARTS_WITH_H
#define _LIBCPP___ALGORITHM_RANGES_STARTS_WITH_H

#include <__algorithm/in_in_result.h>
#include <__algorithm/ranges_mismatch.h>
#include <__config>
#include <__functional/identity.h>
#include <__functional/ranges_operations.h>
#include <__iterator/concepts.h>
#include <__iterator/indirectly_comparable.h>
#include <__ranges/access.h>
#include <__ranges/concepts.h>
#include <__utility/move.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_PUSH_MACROS
#include <__undef_macros>

#if _LIBCPP_STD_VER >= 23

_LIBCPP_BEGIN_NAMESPACE_STD

namespace ranges {
struct __starts_with {
  template <input_iterator _Iter1,
            sentinel_for<_Iter1> _Sent1,
            input_iterator _Iter2,
            sentinel_for<_Iter2> _Sent2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires indirectly_comparable<_Iter1, _Iter2, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr bool operator()(
      _Iter1 __first1,
      _Sent1 __last1,
      _Iter2 __first2,
      _Sent2 __last2,
      _Pred __pred   = {},
      _Proj1 __proj1 = {},
      _Proj2 __proj2 = {}) {
    return __mismatch::__go(
               std::move(__first1),
               std::move(__last1),
               std::move(__first2),
               std::move(__last2),
               __pred,
               __proj1,
               __proj2)
               .in2 == __last2;
  }

  template <input_range _Range1,
            input_range _Range2,
            class _Pred  = ranges::equal_to,
            class _Proj1 = identity,
            class _Proj2 = identity>
    requires indirectly_comparable<iterator_t<_Range1>, iterator_t<_Range2>, _Pred, _Proj1, _Proj2>
  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr bool
  operator()(_Range1&& __range1, _Range2&& __range2, _Pred __pred = {}, _Proj1 __proj1 = {}, _Proj2 __proj2 = {}) {
    return __mismatch::__go(
               ranges::begin(__range1),
               ranges::end(__range1),
               ranges::begin(__range2),
               ranges::end(__range2),
               __pred,
               __proj1,
               __proj2)
               .in2 == ranges::end(__range2);
  }
};
inline namespace __cpo {
inline constexpr auto starts_with = __starts_with{};
} // namespace __cpo
} // namespace ranges

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_STD_VER >= 23

_LIBCPP_POP_MACROS

#endif // _LIBCPP___ALGORITHM_RANGES_STARTS_WITH_H
`,"__ostream/print.h":`//===---------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===---------------------------------------------------------------------===//

#ifndef _LIBCPP___OSTREAM_PRINT_H
#define _LIBCPP___OSTREAM_PRINT_H

#include <__config>

#if _LIBCPP_HAS_LOCALIZATION

#  include <__fwd/ostream.h>
#  include <__iterator/ostreambuf_iterator.h>
#  include <__ostream/basic_ostream.h>
#  include <format>
#  include <ios>
#  include <print>
#  include <streambuf>

#  if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#    pragma GCC system_header
#  endif

_LIBCPP_BEGIN_NAMESPACE_STD

#  if _LIBCPP_STD_VER >= 23

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void
__vprint_nonunicode(ostream& __os, string_view __fmt, format_args __args, bool __write_nl) {
  // [ostream.formatted.print]/3
  // Effects: Behaves as a formatted output function
  // ([ostream.formatted.reqmts]) of os, except that:
  // - failure to generate output is reported as specified below, and
  // - any exception thrown by the call to vformat is propagated without regard
  //   to the value of os.exceptions() and without turning on ios_base::badbit
  //   in the error state of os.
  // After constructing a sentry object, the function initializes an automatic
  // variable via
  //   string out = vformat(os.getloc(), fmt, args);

  ostream::sentry __s(__os);
  if (__s) {
    string __o = std::vformat(__os.getloc(), __fmt, __args);
    if (__write_nl)
      __o += '\\n';

#    if _LIBCPP_HAS_EXCEPTIONS
    try {
#    endif // _LIBCPP_HAS_EXCEPTIONS
      if (auto __rdbuf = __os.rdbuf();
          !__rdbuf || __rdbuf->sputn(__o.data(), __o.size()) != static_cast<streamsize>(__o.size()))
        __os.setstate(ios_base::badbit | ios_base::failbit);

#    if _LIBCPP_HAS_EXCEPTIONS
    } catch (...) {
      __os.__set_badbit_and_consider_rethrow();
    }
#    endif // _LIBCPP_HAS_EXCEPTIONS
  }
}

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void vprint_nonunicode(ostream& __os, string_view __fmt, format_args __args) {
  std::__vprint_nonunicode(__os, __fmt, __args, false);
}

// Returns the FILE* associated with the __os.
// Returns a nullptr when no FILE* is associated with __os.
// This function is in the dylib since the type of the buffer associated
// with std::cout, std::cerr, and std::clog is only known in the dylib.
//
// This function implements part of the implementation-defined behavior
// of [ostream.formatted.print]/3
//   If the function is vprint_unicode and os is a stream that refers to
//   a terminal capable of displaying Unicode which is determined in an
//   implementation-defined manner, writes out to the terminal using the
//   native Unicode API;
// Whether the returned FILE* is "a terminal capable of displaying Unicode"
// is determined in the same way as the print(FILE*, ...) overloads.
_LIBCPP_EXPORTED_FROM_ABI FILE* __get_ostream_file(ostream& __os);

#    if _LIBCPP_HAS_UNICODE
template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI void __vprint_unicode(ostream& __os, string_view __fmt, format_args __args, bool __write_nl) {
#      if _LIBCPP_AVAILABILITY_HAS_PRINT == 0
  return std::__vprint_nonunicode(__os, __fmt, __args, __write_nl);
#      else
  FILE* __file = std::__get_ostream_file(__os);
  if (!__file || !__print::__is_terminal(__file))
    return std::__vprint_nonunicode(__os, __fmt, __args, __write_nl);

  // [ostream.formatted.print]/3
  //    If the function is vprint_unicode and os is a stream that refers to a
  //    terminal capable of displaying Unicode which is determined in an
  //    implementation-defined manner, writes out to the terminal using the
  //    native Unicode API; if out contains invalid code units, the behavior is
  //    undefined and implementations are encouraged to diagnose it. If the
  //    native Unicode API is used, the function flushes os before writing out.
  //
  // This is the path for the native API, start with flushing.
  __os.flush();

#        if _LIBCPP_HAS_EXCEPTIONS
  try {
#        endif // _LIBCPP_HAS_EXCEPTIONS
    ostream::sentry __s(__os);
    if (__s) {
#        ifndef _LIBCPP_WIN32API
      __print::__vprint_unicode_posix(__file, __fmt, __args, __write_nl, true);
#        elif _LIBCPP_HAS_WIDE_CHARACTERS
    __print::__vprint_unicode_windows(__file, __fmt, __args, __write_nl, true);
#        else
#          error "Windows builds with wchar_t disabled are not supported."
#        endif
    }

#        if _LIBCPP_HAS_EXCEPTIONS
  } catch (...) {
    __os.__set_badbit_and_consider_rethrow();
  }
#        endif // _LIBCPP_HAS_EXCEPTIONS
#      endif   // _LIBCPP_AVAILABILITY_HAS_PRINT
}

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void vprint_unicode(ostream& __os, string_view __fmt, format_args __args) {
  std::__vprint_unicode(__os, __fmt, __args, false);
}
#    endif // _LIBCPP_HAS_UNICODE

template <class... _Args>
_LIBCPP_HIDE_FROM_ABI void print(ostream& __os, format_string<_Args...> __fmt, _Args&&... __args) {
#    if _LIBCPP_HAS_UNICODE
  if constexpr (__print::__use_unicode_execution_charset)
    std::__vprint_unicode(__os, __fmt.get(), std::make_format_args(__args...), false);
  else
    std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), false);
#    else  // _LIBCPP_HAS_UNICODE
  std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), false);
#    endif // _LIBCPP_HAS_UNICODE
}

template <class... _Args>
_LIBCPP_HIDE_FROM_ABI void println(ostream& __os, format_string<_Args...> __fmt, _Args&&... __args) {
#    if _LIBCPP_HAS_UNICODE
  // Note the wording in the Standard is inefficient. The output of
  // std::format is a std::string which is then copied. This solution
  // just appends a newline at the end of the output.
  if constexpr (__print::__use_unicode_execution_charset)
    std::__vprint_unicode(__os, __fmt.get(), std::make_format_args(__args...), true);
  else
    std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), true);
#    else  // _LIBCPP_HAS_UNICODE
  std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), true);
#    endif // _LIBCPP_HAS_UNICODE
}

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void println(ostream& __os) {
  std::print(__os, "\\n");
}

#  endif // _LIBCPP_STD_VER >= 23

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_HAS_LOCALIZATION

#endif // _LIBCPP___OSTREAM_PRINT_H
`,"__type_traits/is_implicit_lifetime.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___TYPE_TRAITS_IS_IMPLICIT_LIFETIME_H
#define _LIBCPP___TYPE_TRAITS_IS_IMPLICIT_LIFETIME_H

#include <__config>
#include <__type_traits/integral_constant.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_BEGIN_NAMESPACE_STD

#if _LIBCPP_STD_VER >= 23
#  if __has_builtin(__builtin_is_implicit_lifetime)

template <class _Tp>
struct _LIBCPP_NO_SPECIALIZATIONS is_implicit_lifetime : bool_constant<__builtin_is_implicit_lifetime(_Tp)> {};

template <class _Tp>
_LIBCPP_NO_SPECIALIZATIONS inline constexpr bool is_implicit_lifetime_v = __builtin_is_implicit_lifetime(_Tp);

#  endif
#endif

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP___TYPE_TRAITS_IS_IMPLICIT_LIFETIME_H
`,"__type_traits/is_within_lifetime.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___TYPE_TRAITS_IS_WITHIN_LIFETIME_H
#define _LIBCPP___TYPE_TRAITS_IS_WITHIN_LIFETIME_H

#include <__config>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_BEGIN_NAMESPACE_STD

#if _LIBCPP_STD_VER >= 26 && __has_builtin(__builtin_is_within_lifetime)
template <class _Tp>
_LIBCPP_HIDE_FROM_ABI consteval bool is_within_lifetime(const _Tp* __p) noexcept {
  return __builtin_is_within_lifetime(__p);
}
#endif

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP___TYPE_TRAITS_IS_WITHIN_LIFETIME_H
`,"__type_traits/reference_converts_from_temporary.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___TYPE_TRAITS_REFERENCE_CONVERTS_FROM_TEMPORARY_H
#define _LIBCPP___TYPE_TRAITS_REFERENCE_CONVERTS_FROM_TEMPORARY_H

#include <__config>
#include <__type_traits/integral_constant.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

_LIBCPP_BEGIN_NAMESPACE_STD

#if _LIBCPP_STD_VER >= 23

template <class _Tp, class _Up>
struct _LIBCPP_NO_SPECIALIZATIONS reference_converts_from_temporary
    : public bool_constant<__reference_converts_from_temporary(_Tp, _Up)> {};

template <class _Tp, class _Up>
_LIBCPP_NO_SPECIALIZATIONS inline constexpr bool reference_converts_from_temporary_v =
    __reference_converts_from_temporary(_Tp, _Up);

#endif

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP___TYPE_TRAITS_REFERENCE_CONVERTS_FROM_TEMPORARY_H
`,"__vector/vector_bool_formatter.h":`//===----------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===----------------------------------------------------------------------===//

#ifndef _LIBCPP___VECTOR_VECTOR_BOOL_FORMATTER_H
#define _LIBCPP___VECTOR_VECTOR_BOOL_FORMATTER_H

#include <__concepts/same_as.h>
#include <__config>
#include <__format/formatter.h>
#include <__format/formatter_bool.h>
#include <__fwd/vector.h>

#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#  pragma GCC system_header
#endif

#if _LIBCPP_STD_VER >= 23

_LIBCPP_BEGIN_NAMESPACE_STD

template <class _Tp, class _CharT>
// Since is-vector-bool-reference is only used once it's inlined here.
  requires same_as<typename _Tp::__container, vector<bool, typename _Tp::__container::allocator_type>>
struct formatter<_Tp, _CharT> {
private:
  formatter<bool, _CharT> __underlying_;

public:
  template <class _ParseContext>
  _LIBCPP_HIDE_FROM_ABI constexpr typename _ParseContext::iterator parse(_ParseContext& __ctx) {
    return __underlying_.parse(__ctx);
  }

  template <class _FormatContext>
  _LIBCPP_HIDE_FROM_ABI typename _FormatContext::iterator format(const _Tp& __ref, _FormatContext& __ctx) const {
    return __underlying_.format(__ref, __ctx);
  }
};

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_STD_VER >= 23

#endif // _LIBCPP___VECTOR_VECTOR_BOOL_FORMATTER_H
`});async function Rr(e,_){if(_?.name!==ct.name||_.version!==ct.version||_.revision!==ct.revision)return!1;let n="/include/c++/v1/",t=new TextDecoder("utf-8",{fatal:!0}),a=e.readFile(`${n}${ut.path}`);if(a===null||a.byteLength!==ut.bytes)return!1;let i=new Uint8Array(await crypto.subtle.digest("SHA-256",Uint8Array.from(a).buffer));if(Array.from(i,l=>l.toString(16).padStart(2,"0")).join("")!==ut.sha256)return!1;let s=[];for(let[l,m]of Object.entries(Nr)){let d=`${n}${l}`,u=e.readFile(d);if(u===null)s.push([d,m]);else if(t.decode(u)!==m)throw new Error(`Clang ${_.version} C++ header differs from its pinned source: ${l}`)}let o=new TextEncoder;for(let[l,m]of s)e.mkdirTree(l.slice(0,l.lastIndexOf("/"))),e.writeFile(l,o.encode(m));return!0}var Lr=0,Cr=new TextEncoder,Lo=new TextDecoder,Ti=new Uint8Array(0),Mr=()=>{},xi=e=>JSON.stringify(e.length>96?e.slice(0,93)+"...":e),Ie=class e{ready;mem=null;hostMem_=null;stdinStr;stdinDescriptor=0;stdinBytes=Ti;stdinOffset=0;stdin;stdout;trace;isTraceEnabled;instance=null;exports;out=!0;filePaths=new Set;nativeFilePaths=new Set;deletedFilePaths=new Set;fileOverlays=new Map;directoryPaths=new Set;outputDecoders=new Map;module;constructor(_,n){this.stdin=_.stdin,this.stdout=_.stdout,this.stdinStr=_.stdinStr||"",this.trace=_.trace||Mr,this.isTraceEnabled=_.isTraceEnabled;let t=Bn(this,"abort","host_write","host_read","memfs_log","copy_in","copy_out");this.module=n??(_.fetchImpl?hn(_.moduleUrl,_.progress,_.signal,_.maxAssetBytes,_.fetchImpl):_.maxAssetBytes!==void 0?hn(_.moduleUrl,_.progress,_.signal,_.maxAssetBytes):_.signal?hn(_.moduleUrl,_.progress,_.signal):hn(_.moduleUrl,_.progress)),this.ready=this.module.then(a=>WebAssembly.instantiate(a,{env:t})).then(a=>{this.instance=a,this.exports=a.exports,this.mem=new Sn(this.exports.memory),this.exports.init()})}createGuest(){let _=new e({moduleUrl:"",stdin:this.stdin,stdout:this.stdout,stdinStr:this.stdinStr,trace:this.trace,isTraceEnabled:this.isTraceEnabled},this.module);return this.setStdinStr(""),_}set hostMem(_){this.outputDecoders.clear(),this.hostMem_=_}setStdinStr(_){this.stdinStr=_,this.stdinBytes=Ti,this.stdinOffset=0}writePath(_){return this.mem.check(),this.mem.write(this.exports.GetPathBuf(),Cr.encode(_))}addDirectory(_){let n=this.normalizePath(_);this.directoryPaths.has(n)||(this.exports.AddDirectoryNode(this.writePath(_)),this.directoryPaths.add(n))}addFile(_,n){let t=n instanceof ArrayBuffer?n.byteLength:n.length,a=this.exports.AddFileNode(this.writePath(_),t),i=this.exports.GetFileNodeAddress(a);this.mem.check(),this.mem.write(i,n),this.fileOverlays.delete(this.normalizePath(_)),this.deletedFilePaths.delete(this.normalizePath(_)),this.filePaths.add(this.normalizePath(_)),this.nativeFilePaths.add(this.normalizePath(_))}setFile(_,n){let t=this.normalizePath(_);this.filePaths.add(t),this.deletedFilePaths.delete(t),this.fileOverlays.set(t,Uint8Array.from(n))}hasFile(_){return this.filePaths.has(this.normalizePath(_))}getFileSize(_){let n=this.normalizePath(_);if(!this.filePaths.has(n))return;let t=this.fileOverlays.get(n);return t?t.byteLength:this.exports.GetFileNodeSize(this.exports.FindNode(this.writePath(n)))}removeFile(_){let n=this.normalizePath(_);this.fileOverlays.delete(n);let t=this.filePaths.delete(n);return t&&this.nativeFilePaths.has(n)&&this.deletedFilePaths.add(n),t}isFileDeleted(_){return this.deletedFilePaths.has(this.normalizePath(_))}renameFile(_,n){let t=this.normalizePath(_),a=this.normalizePath(n);if(!this.filePaths.has(t))return!1;if(t===a)return!0;let i=this.fileOverlays.get(t)??Uint8Array.from(this.getFileContents(t));return this.fileOverlays.set(a,i),this.filePaths.add(a),this.deletedFilePaths.delete(a),this.removeFile(t),!0}tracingEnabled(){return this.trace!==Mr&&this.isTraceEnabled?.()!==!1}normalizePath(_){return _.replaceAll("\\","/").replace(/^\.\//,"").replace(/^\/+/,"")}getFileContents(_){if(!this.hasFile(_))throw new Error(`File not found: ${_}`);let n=this.fileOverlays.get(this.normalizePath(_));if(n)return n;let t=this.exports.FindNode(this.writePath(_)),a=this.exports.GetFileNodeAddress(t),i=this.exports.GetFileNodeSize(t);return new Uint8Array(this.mem.buffer,a,i)}abort(){throw this.trace("abort()"),new Rn}host_write(_,n,t,a){this.hostMem_.check(),ui(_<=2);let i=0,r="",s=this.outputDecoders.get(_);s||(s=new TextDecoder("utf-8",{ignoreBOM:!0}),this.outputDecoders.set(_,s));for(let o=0;o<t;++o){let l=this.hostMem_.read32(n);n+=4;let m=this.hostMem_.read32(n);n+=4,r+=s.decode(this.hostMem_.u8.subarray(l,l+m),{stream:!0}),i+=m}return this.hostMem_.write32(a,i),this.tracingEnabled()&&this.trace(`host_write(fd=${_}, bytes=${i}, data=${xi(r)})`),this.out&&r&&this.stdout(r),Lr}flushOutput(_){let n=_===void 0?[...this.outputDecoders.keys()]:[_];for(let t of n){let a=this.outputDecoders.get(t);if(!a)continue;this.outputDecoders.delete(t);let i=a.decode();this.out&&i&&this.stdout(i)}}host_read(_,n,t,a){this.hostMem_.check(),ui(_===0);let i=0;for(let r=0;r<t;++r){let s=this.hostMem_.read32(n);n+=4;let o=this.hostMem_.read32(n);if(n+=4,o===0)continue;if(this.stdinOffset===this.stdinBytes.length){let d=this.stdinStr.length?this.stdinStr:this.stdin();this.stdinStr="",this.stdinBytes=Cr.encode(d),this.stdinOffset=0}let l=Math.min(o,this.stdinBytes.length-this.stdinOffset);if(l===0)break;let m=this.stdinBytes.subarray(this.stdinOffset,this.stdinOffset+l);if(this.hostMem_.write(s,m),this.stdinOffset+=l,this.stdinOffset===this.stdinBytes.length&&(this.stdinBytes=Ti,this.stdinOffset=0),i+=l,this.tracingEnabled()&&this.trace(`host_read(fd=${_}, bytes=${l}, data=${xi(Lo.decode(m))})`),l!==o)break}return this.hostMem_.write32(a,i),i===0&&this.tracingEnabled()&&this.trace(`host_read(fd=${_}, bytes=0)`),Lr}memfs_log(_,n){if(!this.tracingEnabled())return;this.mem.check();let t=this.mem.readStr(_,n);this.trace(`memfs_log(${xi(t)})`)}copy_out(_,n,t){this.hostMem_.check();let a=new Uint8Array(this.hostMem_.buffer,_,t);this.mem.check();let i=new Uint8Array(this.mem.buffer,n,t);a.set(i)}copy_in(_,n,t){this.mem.check();let a=new Uint8Array(this.mem.buffer,_,t);this.hostMem_.check();let i=new Uint8Array(this.hostMem_.buffer,n,t);a.set(i)}};var Co=new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0});function Mo(e,_,n){let t=e.subarray(_,_+n),a=t.indexOf(0);return Co.decode(a<0?t:t.subarray(0,a))}function Do(e,_){let n=new Map,t=0;for(;t<e.length;){let a=e.indexOf(32,t),i=a>t?An(e,t,a-t):"",r=t+Number(i),s=e.indexOf(61,a+1);if(!/^[1-9][0-9]*$/.test(i)||!Number.isSafeInteger(r)||r>e.length||e[r-1]!==10||s<=a+1||s>=r-1)throw new Error("Invalid PAX record");let o=An(e,a+1,s-a-1);(o==="path"||o==="size")&&n.set(o,_(e,s+1,r-s-2)),t=r}return n}function Ne(e,_){let n=_.pathEncoding==="utf-8"?Mo:An,t=e instanceof Uint8Array?e:new Uint8Array(e),a=0,i="",r=new Map,s=new Map;for(;a+512<=t.length;){let o=a;if(t[o]===0&&t.subarray(o,o+512).every(h=>h===0))return;let l=s.get("path")??r.get("path"),m=An(t,o+156,1),d=m==="x"||m==="g",u=m==="L",f=!d&&!u&&!l&&!i,p=f?n(t,o,100):"";En(t,o+100,8),En(t,o+108,8),En(t,o+116,8);let c=En(t,o+124,12);En(t,o+136,12),En(t,o+148,8);let b=f&&t[o+257]?n(t,o+345,155):"",v=s.get("size")??r.get("size");if(!d&&!u&&v&&(c=Number(v),!/^[0-9]+$/.test(v)||!Number.isSafeInteger(c)))throw new Error("Invalid PAX file size");let y=o+512;if(a=y+Math.ceil(c/512)*512,c<0||!Number.isSafeInteger(a)||a>t.length)throw new Error("TAR has a truncated or out-of-range payload");if(d){let h=m==="g"?r:s;for(let[T,w]of Do(t.subarray(y,y+c),n))h.set(T,w);continue}if(u){i=n(t,y,c);continue}let E=l||i||(b?`${b}/${p}`:p);switch(i="",s.clear(),m){case"":if(E.endsWith("/")){_.addDirectory(E);break}case"0":_.addFile(E,t.subarray(y,y+c));break;case"5":_.addDirectory(E);break;default:throw new Error(`unsupported tar entry type: ${m}`)}}}var gi="\x1B[92m",ft="\x1B[0m",Dr="\x1B[1;93m";var Fo=e=>Math.max(0,Math.min(1,Number.isFinite(e)?e:0));function Fr(e){let _={clang:0,lld:0,memfs:0},n=()=>{e((_.clang+_.memfs)/2)},t=a=>({set(i){_[a]=Fo(i),n()}});return{clang:t("clang"),lld:t("lld"),memfs:t("memfs")}}var Oo=(e,_)=>{let n=e?.toString().trim();if(!n)throw new Error(`${_} is required`);let t;try{t=new URL(n,typeof location<"u"?location.href:void 0)}catch{throw new Error(`${_} must be an absolute HTTP(S) URL`)}if(t.protocol!=="http:"&&t.protocol!=="https:")throw new Error(`${_} must use HTTP(S)`);return t},Or=e=>{let _=Oo(e,"wasm-clang runtime base URL");return _.pathname.endsWith("/")||(_.pathname+="/"),_.hash="",_},X_=(e,_)=>new URL(_,Or(e)).toString(),Po=(e,_)=>X_(e,_),Pr=e=>Or(e).toString();var Ur=e=>Po(e,"runtime-manifest.v1.json");function kr(e,_){let n=Pr(e),t=_?.compiler.sysroot.profiles;if(t&&(typeof t.c?.asset!="string"||!t.c.asset||typeof t.cppAddon?.asset!="string"||!t.cppAddon.asset))throw new TypeError("Clang sysroot profiles require both C and C++ add-on assets");return{manifest:Ur(n).toString(),memfs:X_(n,_?.compiler.memfs.asset||"bin/memfs.wasm.gz").toString(),clang:X_(n,_?.compiler.clang.asset||"bin/clang.wasm.gz").toString(),lld:X_(n,_?.compiler.lld.asset||"bin/lld.wasm.gz").toString(),sysroot:X_(n,_?.compiler.sysroot.asset||"bin/sysroot.tar.gz").toString(),...t?{cSysroot:X_(n,t.c.asset).toString(),cppAddon:X_(n,t.cppAddon.asset).toString()}:{},..._?.compiler.sysroot.printscanLongDouble?{printscanLongDouble:X_(n,_.compiler.sysroot.printscanLongDouble.asset).toString()}:{},clangdJs:X_(n,_?.clangd.js||"clangd/clangd.js").toString(),clangdWasm:X_(n,_?.clangd.wasm||"clangd/clangd.wasm.gz").toString()}}var g_=e=>e.replaceAll("\\","/").split("/").filter(_=>_&&_!=="."&&_!=="..").join("/"),on=e=>{let _=g_(e);return _.startsWith("workspace/")?_.slice(10):_};function vn(e,_){let n=g_(_||""),t="main",a=n&&/\.[A-Za-z0-9_-]+$/.test(n)?n:`${n||t}.${e==="C"?"c":e==="OBJC"?"m":"cc"}`,i=(a.split("/").pop()||a).replace(/\.[^.]+$/,"")||t;return{input:a,obj:`${i}.o`,wasm:`${i}.wasm`}}async function Gr(e){let _=typeof e=="string"?new TextEncoder().encode(e):e instanceof Uint8Array?new Uint8Array(e):new Uint8Array(e),n=await globalThis.crypto.subtle.digest("SHA-256",_);return Array.from(new Uint8Array(n),t=>t.toString(16).padStart(2,"0")).join("")}async function pt(e,_,n){if(!n)throw new Error("LLDB debug compilation requires compiler provenance in the wasm-clang runtime manifest");let t=e.language||"CPP",a=on(e.activePath||"")||on(e.fileName||"")||void 0,{input:i}=vn(t,a),r=new Map;for(let o of e.workspaceFiles||[]){let l=on(o.path);l&&r.set(l,o.content)}r.set(i,e.code);let s=[...r.entries()].sort(([o],[l])=>o<l?-1:o>l?1:0);return{kind:"dwarf",sourceRoot:"/workspace",moduleSha256:await Gr(_),files:await Promise.all(s.map(async([o,l])=>({path:`/workspace/${o}`,contentSha256:await Gr(l)}))),compiler:n}}var bt=65536;function ee(e){if(e!==void 0){if(!Number.isSafeInteger(e)||e<bt)throw new S_("Clang Wasm memory limit must allow at least one 64 KiB page");return Math.min(65536,Math.floor(e/bt))*bt}}function Hr(e,_){let n=8,t=e.length,a=()=>{let i=0;for(let r=0;r<35;r+=7){if(n>=t)throw new S_("Truncated Wasm memory declaration");let s=e[n++];if(r===28&&s>15)throw new S_("Invalid Wasm section length or memory declaration");if(i+=(s&127)*2**r,!(s&128))return i}throw new S_("Invalid Wasm memory declaration")};for(;n<e.length;){let i=e[n++],r=a(),s=n+r;if(s>e.length)throw new S_("Truncated Wasm section");if(i===5){if(t=s,a()!==1||a()!==1)throw new S_("Clang memory limits require one bounded wasm32 memory");let o=a(),l=a();if(n!==t||o>l||l*bt>_)throw new S_(`Wasm memory declaration exceeds the ${_} byte limit`);return}n=s}throw new S_("Clang memory limits require a bounded memory declaration")}var wi="/include/bits/stdc++.h",q_="__wasm_idle_build/pch/stdc++.pch",Uo=[/^-[DU][A-Za-z_]/,/^-W/,/^-w$/,/^-f[a-z]/,/^-O([0-3sz]|fast)?$/,/^-std=/,/^-pedantic(-errors)?$/],Br=/precompiled (header|file)|PCH file|AST file/i;async function ht(e){try{let _=e.buffer,n=_ instanceof ArrayBuffer&&!("resizable"in _&&_.resizable)?new Uint8Array(_,e.byteOffset,e.byteLength):Uint8Array.from(e);return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",n)),t=>t.toString(16).padStart(2,"0")).join("")}catch{return}}async function Wr(e){let _=new TextEncoder,n=[...e].sort(([r],[s])=>r.localeCompare(s)).map(([r,s])=>({bytes:s,metadata:_.encode(JSON.stringify([r,s.byteLength])+`
`)})),t=n.reduce((r,s)=>r+s.metadata.byteLength+s.bytes.byteLength,0),a=new Uint8Array(t),i=0;for(let{metadata:r,bytes:s}of n)a.set(r,i),i+=r.byteLength,a.set(s,i),i+=s.byteLength;return ht(a)}function zr(e){let _=e.replace(/^\uFEFF/,"");for(;;)if(_=_.replace(/^\s+/,""),_.startsWith("//")){let n=_.indexOf(`
`);if(n<0||_.slice(0,n).trimEnd().endsWith("\\"))return!1;_=_.slice(n+1)}else if(_.startsWith("/*")){let n=_.indexOf("*/",2);if(n<0)return!1;_=_.slice(n+2)}else break;return/^#[ \t]*include[ \t]*<bits\/stdc\+\+\.h>/.test(_)}function Xr(e){return e.every(_=>typeof _=="string"&&_!=="-fsyntax-only"&&Uo.some(n=>n.test(_)))}var ko="/lib/clang/8.0.1",Vr="lib/clang/8.0.1/lib/wasi",V_="__wasm_idle_build",yi=new WeakSet,Ai="lib/wasm32-wasi/libc-printscan-long-double.a",Go=e=>e.some(_=>typeof _!="string"||_.startsWith("-x")||_.startsWith("@")),Ho=new Set(["-target","--target","-triple","-target-feature","-target-cpu","-target-abi","-mcpu","-march","-mattr","-mthread-model","-mllvm","-pthread","-fopenmp","-msimd128","-mno-simd128","-matomics","-mno-atomics","-mmemory64","-mno-memory64","-mshared-memory","-mno-shared-memory","-mmulti-memory","-mno-multi-memory"]),Bo=["-target=","--target=","-triple=","-target-feature=","-target-cpu=","-target-abi=","-mcpu=","-march=","-mattr=","-mthread-model=","-mllvm="],Ei=new TextEncoder;function $r(e){if(/\p{Surrogate}/u.test(e))throw new URIError("URI malformed");return e}function Wo(e,_){let n=[...e],t=_,a,i=!1;for(let r=0;r<e.length;r+=1){let s=e[r],o=e[r+1];if(t){n[r]=" ",s==="*"&&o==="/"&&(n[r+1]=" ",r+=1,t=!1);continue}if(a){n[r]=" ",i?i=!1:s==="\\"?i=!0:s===a&&(a=void 0);continue}if(s==="/"&&o==="*"){n[r]=" ",n[r+1]=" ",r+=1,t=!0;continue}if(s==="/"&&o==="/"){for(let l=r;l<e.length;l+=1)n[l]=" ";break}(s==='"'||s==="'")&&(n[r]=" ",a=s)}return{line:n.join(""),inBlockComment:t}}var Si=class{ready;memfs;stdout;moduleCache;moduleLoads;showTiming;log;debug=!1;debugBreakpoints=new Set;debugPauseOnEntry=!1;debugCommands;debugBuffer;debugInterruptBuffer;debugWatchBuffer;debugWatchResultBuffer;onDebugEvent;debugVariableMetadata={};debugGlobalMetadata=[];debugFunctionMetadata={};lastBuildKey="";precompiledHeaderPlan;usedPrecompiledHeader=!1;mountedPrecompiledHeaderKey="";path;assetUrls;compilerConfig;wasm;lastArtifactPath="main.wasm";traceStartedAt=0;progress;maxAssetBytes;signal;fetchImpl;stdinAsync;cppSysrootReady;printscanLongDoubleReady;persistentCache;sysrootFingerprints=[];runtimeHeaders=new Map;pchFingerprint;guestFiles;mountedWorkspace=new Map;workspaceOverridesSystemHeaders=!1;simdCompatibility=!1;constructor(_){let n=_.maxAssetBytes??ne;if(!Number.isSafeInteger(n)||n<=0)throw new TypeError("Clang maxAssetBytes must be a positive safe integer");this.maxAssetBytes=n,this.signal=_.signal,this.fetchImpl=_.fetchImpl,this.stdinAsync=_.stdinAsync,this.persistentCache=_.persistentCache,this.moduleCache={},this.moduleLoads={},this.stdout=_.stdout||(()=>{}),this.showTiming=_.showTiming||!1,this.log=_.log||!1,this.path=_.runtimeBaseUrl.toString(),this.assetUrls=kr(this.path,_.manifest),this.compilerConfig=_.manifest?.compiler,this.onDebugEvent=_.onDebugEvent,this.progress=Fr(o=>_.progress?.(o)),this.memfs=new Ie({stdout:this.stdout,stdin:_.stdin||(()=>""),moduleUrl:this.assetUrls.memfs,progress:this.progress.memfs,signal:_.signal,fetchImpl:_.fetchImpl,maxAssetBytes:n,trace:o=>this.trace(o),isTraceEnabled:()=>this.debug&&this.log});let t=this.getModule(this.assetUrls.clang,this.progress.clang,_.signal),a=this.assetUrls.cSysroot||this.assetUrls.sysroot,i=this.fetchImpl?K_(a,void 0,n,_.signal,this.fetchImpl):_.signal?K_(a,void 0,n,_.signal):K_(a,void 0,n),s=Promise.all([this.memfs.ready,i]).then(async([,o])=>{this.sysrootFingerprints.push(ht(o)),await this.hostLogAsync(`Untarring ${a}`,Promise.resolve().then(()=>(_.signal?.throwIfAborted(),Ne(o,this.memfs)))),_.signal?.throwIfAborted(),gr({readFile:m=>this.memfs.hasFile(m)?this.memfs.getFileContents(m.replace(/^\/+/,"")):null,mkdirTree:m=>this.memfs.addDirectory(m.replace(/^\/+/,"")),writeFile:(m,d)=>this.installRuntimeHeader(m,d)},this.compilerConfig?.provenance,this.compilerConfig?.resourceDir)&&(Ir({mkdirTree:m=>this.memfs.addDirectory(m.replace(/^\/+/,"")),writeFile:(m,d)=>this.installRuntimeHeader(m,d)}),this.simdCompatibility=!0),this.assetUrls.cppAddon||await this.installCppHeaders()});this.ready=Promise.all([t,s]).then(()=>{})}ensureCppSysroot(){let _=this.assetUrls.cppAddon;if(!_)return this.ready;if(this.cppSysrootReady)return this.cppSysrootReady;let n=this.fetchImpl?K_(_,void 0,this.maxAssetBytes,this.signal,this.fetchImpl):this.signal?K_(_,void 0,this.maxAssetBytes,this.signal):K_(_,void 0,this.maxAssetBytes),t=Promise.all([this.ready,n]).then(async([,a])=>{this.sysrootFingerprints.push(ht(a)),await this.hostLogAsync(`Untarring ${_}`,Promise.resolve().then(()=>(this.signal?.throwIfAborted(),Ne(a,{addDirectory:i=>this.memfs.addDirectory(i),addFile:(i,r)=>this.installSysrootFile(i,r)})))),this.signal?.throwIfAborted(),await this.installCppHeaders()});return this.cppSysrootReady=t,n.catch(()=>{this.cppSysrootReady===t&&(this.cppSysrootReady=void 0)}),t}prefetch(_="CPP"){_!=="C"&&this.ensureCppSysroot().catch(()=>{}),this.ready.then(()=>{this.signal?.aborted||(this.getModule(this.assetUrls.lld).catch(()=>{}),this.prepareLongDoubleLinkArgs().catch(()=>{}))},()=>{})}async installCppHeaders(){Tr({addDirectory:_=>this.memfs.addDirectory(_),addFile:(_,n)=>this.installRuntimeHeader(_,new TextEncoder().encode(n))}),await Rr({readFile:_=>{let n=_.replace(/^\/+/,"");return this.mountedWorkspace.has(n)?this.mountedWorkspace.get(n)??null:this.memfs.hasFile(n)?this.memfs.getFileContents(n):null},mkdirTree:_=>this.memfs.addDirectory(_.replace(/^\/+/,"")),writeFile:(_,n)=>this.installRuntimeHeader(_,n)},this.compilerConfig?.provenance)}installSysrootFile(_,n){if(this.mountedWorkspace.size){let t=g_(_);if(this.mountedWorkspace.has(t)){this.mountedWorkspace.set(t,Uint8Array.from(n));return}}this.memfs.addFile(_,n)}installRuntimeHeader(_,n){let t=_.replace(/^\/+/,"");this.installSysrootFile(t,n),this.runtimeHeaders.set(t,Uint8Array.from(n))}async getCompilerFingerprint(){return za(await this.getModule(this.assetUrls.clang))}async getPrecompiledHeaderFingerprint(){return this.pchFingerprint||(this.pchFingerprint=Promise.all([this.getCompilerFingerprint(),Promise.all(this.sysrootFingerprints),Wr(this.runtimeHeaders)]).then(([_,n,t])=>_&&t&&n.length&&n.every(a=>!!a)?{compiler:_,sysroot:n,runtimeHeaders:t}:void 0).catch(()=>{})),this.pchFingerprint}async prepareLongDoubleLinkArgs(){await this.ready;let _=this.assetUrls.printscanLongDouble;if(_&&!this.memfs.hasFile(Ai)){if(!this.printscanLongDoubleReady){let n=(this.fetchImpl?K_(_,void 0,this.maxAssetBytes,this.signal,this.fetchImpl):this.signal?K_(_,void 0,this.maxAssetBytes,this.signal):K_(_,void 0,this.maxAssetBytes)).then(t=>{this.signal?.throwIfAborted(),this.memfs.addFile(Ai,t)});this.printscanLongDoubleReady=n,n.catch(()=>{this.printscanLongDoubleReady===n&&(this.printscanLongDoubleReady=void 0)})}await this.printscanLongDoubleReady}return this.memfs.hasFile(Ai)?["-lc-printscan-long-double"]:[]}hostLog(_){if(!this.log)return;let n=`${Dr}>${ft} `;this.stdout(`${n}${_}`)}beginTrace(_){this.debug=_,this.traceStartedAt=Date.now()}trace(_){if(!this.debug||!this.log)return;let n=Date.now()-this.traceStartedAt;this.stdout(`\x1B[2m[debug +${n}ms] ${_}\x1B[0m
`)}async hostLogAsync(_,n){let t=+new Date;this.hostLog(`${_}...`);let a=await n,i=+new Date;return this.log&&this.stdout(" done."),this.showTiming&&this.stdout(` ${gi}(${i-t}ms)${ft}
`),this.log&&this.stdout(`
`),a}async getModule(_,n,t=this.signal){if(this.moduleCache[_])return this.moduleCache[_];let a=this.moduleLoads[_];if(a)return await a;let i=this.hostLogAsync(`Fetching and compiling ${_}`,this.fetchImpl?hn(_,n,t,this.maxAssetBytes,this.fetchImpl):hn(_,n,t,this.maxAssetBytes)).then(r=>(this.moduleCache[_]=r,delete this.moduleLoads[_],r),r=>{throw delete this.moduleLoads[_],r});return this.moduleLoads[_]=i,await i}addWorkspaceDirectories(_,n=new Set,t=this.memfs){let a=g_(_).split("/").slice(0,-1),i="";for(let r of a)i=i?`${i}/${r}`:r,n.has(i)||(t.addDirectory(i),n.add(i))}addWorkspaceFiles(_=[],n=""){let t=new Set,a=g_(n);for(let i of _){let r=g_(i.path);!r||r===a||((r.startsWith("include/")||r.startsWith("lib/clang/"))&&(this.workspaceOverridesSystemHeaders=!0),this.addWorkspaceDirectories(r,t),this.memfs.addFile(r,Ei.encode($r(i.content))))}}async compile(_){let n=g_(_.input||"main.cc")||"main.cc",t=_.code,a=_.obj,i=_.language==="C"||_.language==="OBJC"||_.language==="OBJCXX"?_.language:"CPP",r=i==="CPP"||i==="OBJCXX",s=i==="OBJC"||i==="OBJCXX",o=_.compileArgs??_.args??[],{languageArg:l,standardArg:m}=br(i,_),d=I_(_),u=d==="trace",f=d==="lldb";if(f)for(let x of o){if(typeof x!="string")throw new TypeError("LLDB compile arguments must be strings");if(Ho.has(x)||Bo.some(A=>x.startsWith(A)))throw new Error(`LLDB compile argument ${JSON.stringify(x)} cannot change the WAMR debug target profile`)}let p=d==="none"?_.opt||"2":"0";if(u){let x=t.split(`
`),A=!1,S=x.map(F=>{let B=Wo(F,A);return A=B.inBlockComment,B.line}),N=F=>{if(/^(?:do|else)$/.test(F))return!0;if(!/^(?:else\s+)?(?:if|for|while)\s*\(/.test(F))return!1;let B=F.indexOf("("),J=0;for(let w_=B;w_<F.length;w_+=1)if(F[w_]==="("&&(J+=1),F[w_]===")"&&(J-=1,J===0))return F.slice(w_+1).trim()==="";return!1},L=new Set,D=!1,V=!1;for(let F=0;F<S.length;F+=1){let B=S[F].trim();if(!B)continue;let J=V,w_=J;J&&B.includes(";")&&(V=!1),D&&(D=!1,B!=="{"&&(w_=!0,!B.includes(";")&&!B.includes("{")&&!N(B)&&(V=!0))),/^while\s*\(.*\)\s*;$/.test(B)&&(w_=!0),w_&&L.add(F),N(B)&&(D=!0)}let z=0,O=0,I=0,P=1,M=1,j=new Map,t_=new Map,a_=new Map,r_,b_=new Map,e_="",A_=[],j_=!1;for(let F of x){let B=F;if(j_){let c_=B.indexOf("*/");if(c_===-1)continue;B=B.slice(c_+2),j_=!1}let J=B.indexOf("/*");if(J!==-1){let c_=B.indexOf("*/",J+2);c_===-1?(j_=!0,B=B.slice(0,J)):B=B.slice(0,J)+B.slice(c_+2)}let w_=B.indexOf("//");w_!==-1&&(B=B.slice(0,w_));let tn=B.trim();if(!e_){let c_=tn.match(/^struct\s+([A-Za-z_]\w*)\s*\{$/);c_?.[1]&&(e_=c_[1],A_=[]);continue}if(tn==="};"){let c_=0,O_=1,mn=[];for(let an of A_){let W_=an.kind==="double"?8:an.kind==="bool"||an.kind==="char"?1:4;c_%W_!==0&&(c_+=W_-c_%W_),mn.push({name:an.name,kind:an.kind,offset:c_}),c_+=W_,O_=Math.max(O_,W_)}c_%O_!==0&&(c_+=O_-c_%O_),b_.set(e_,{fields:mn,size:Math.max(c_,1)}),e_="",A_=[];continue}let R=tn.match(/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+(.+);$/);if(R)for(let c_ of R[2].split(",")){let O_=c_.split("=")[0]?.trim()||"";if(!O_||/[*&\[]/.test(O_))continue;let mn=O_.match(/([A-Za-z_]\w*)\s*$/)?.[1];mn&&A_.push({name:mn,kind:R[1]})}}this.debugVariableMetadata={},this.debugGlobalMetadata=[],this.debugFunctionMetadata={};let D_=[],F_=r?'extern "C" ':"",gn=[`${F_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_enter"))) void __wasm_idle_debug_enter(int functionId, int line);`,`${F_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_leave"))) void __wasm_idle_debug_leave(int functionId);`,`${F_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_num"))) void __wasm_idle_debug_value_num(int functionId, int slot, double value);`,`${F_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_bool"))) void __wasm_idle_debug_value_bool(int functionId, int slot, int value);`,`${F_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_addr"))) void __wasm_idle_debug_value_addr(int functionId, int slot, int value);`,`${F_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_text"))) void __wasm_idle_debug_value_text(int functionId, int slot, const char* ptr, int len);`,`${F_}__attribute__((import_module("env"), import_name("__wasm_idle_debug_line"))) void __wasm_idle_debug_line(int functionId, int line);`],__=r?["#include <cstdio>","#include <iostream>","#include <map>","#include <set>","#include <string>","#include <type_traits>","#include <vector>",...gn,"template <typename T>","static inline std::string __wasm_idle_debug_format_value(const T& value) {",'    if constexpr (std::is_same_v<T, bool>) return value ? "true" : "false";',`    else if constexpr (std::is_same_v<T, char>) return std::string("'") + value + "'";`,"    else if constexpr (std::is_same_v<T, signed char> || std::is_same_v<T, unsigned char>) return std::to_string((int)value);","    else if constexpr (std::is_integral_v<T> || std::is_floating_point_v<T>) return std::to_string(value);",'    else return "?";',"}","template <typename T>","static inline void __wasm_idle_debug_emit_vector(int functionId, int slot, const std::vector<T>& values) {",'    std::string text = "[";',"    int count = 0;","    for (const auto& value : values) {",'        if (count > 0) text += ", ";','        if (count >= 8) { text += "..."; break; }',"        text += __wasm_idle_debug_format_value(value);","        count += 1;","    }",'    text += "]";',"    __wasm_idle_debug_value_text(functionId, slot, text.c_str(), (int)text.size());","}","template <typename T>","static inline void __wasm_idle_debug_emit_set(int functionId, int slot, const std::set<T>& values) {",'    std::string text = "{";',"    int count = 0;","    for (const auto& value : values) {",'        if (count > 0) text += ", ";','        if (count >= 8) { text += "..."; break; }',"        text += __wasm_idle_debug_format_value(value);","        count += 1;","    }",'    text += "}";',"    __wasm_idle_debug_value_text(functionId, slot, text.c_str(), (int)text.size());","}","template <typename K, typename V>","static inline void __wasm_idle_debug_emit_map(int functionId, int slot, const std::map<K, V>& values) {",'    std::string text = "{";',"    int count = 0;","    for (const auto& entry : values) {",'        if (count > 0) text += ", ";','        if (count >= 8) { text += "..."; break; }',"        text += __wasm_idle_debug_format_value(entry.first);",'        text += ": ";',"        text += __wasm_idle_debug_format_value(entry.second);","        count += 1;","    }",'    text += "}";',"    __wasm_idle_debug_value_text(functionId, slot, text.c_str(), (int)text.size());","}"]:["#include <stdio.h>",...gn],nn=1,en=!0;for(let F=0;F<x.length;F+=1){let B=x[F],J=B.match(/^\s*/)?.[0]||"",w_=B,tn=S[F],R=tn.trim(),c_=L.has(F),O_=O>0&&z>=O,mn=O===0&&z===0&&!R.includes("(")&&!R.startsWith("#"),an=/^(while|if|for)\s*\(/.test(R)&&!R.includes("{"),W_=[],dn=[],Gi=new Set,Ft=mn&&R.match(/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+(.+);$/);if(Ft){let u_=Ft[1]==="bool"?"bool":"number",h_=[],E_="",W=0;for(let G of Ft[2]){if(G===","&&W===0){E_.trim()&&h_.push(E_.trim()),E_="";continue}G==="{"&&(W+=1),G==="}"&&(W=Math.max(0,W-1)),E_+=G}E_.trim()&&h_.push(E_.trim());for(let G of h_){let[X]=G.split("="),s_=X?.trim()||"";if(/[*&\[]/.test(s_))continue;let Y=s_.match(/([A-Za-z_]\w*)\s*$/)?.[1];if(!Y)continue;let n_=M++;t_.set(Y,{slot:n_,kind:u_,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugGlobalMetadata=[...this.debugGlobalMetadata,{slot:n_,name:Y,kind:u_,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}],D_.push(`${u_==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(0, ${n_}, ${Y});`)}}let Un=mn&&R.match(/^(?:const\s+)?([A-Za-z_]\w*)\s+([A-Za-z_]\w*)\s*\[(\d+)\]\s*(?:=.*)?;$/);if(Un){let u_=b_.get(Un[1]);if(u_){let h_=M++;this.debugGlobalMetadata=[...this.debugGlobalMetadata,{slot:h_,name:Un[2],kind:"array",length:Number(Un[3]),dimensions:[Number(Un[3])],structFields:u_.fields,structSize:u_.size,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}],D_.push(`__wasm_idle_debug_value_addr(0, ${h_}, (int)((unsigned long long)(${Un[2]})));`)}}if(O_&&!c_&&R&&!R.startsWith("#")&&R!=="{"&&R!=="}"&&!R.startsWith("else")&&!R.startsWith("case ")&&R!=="case"&&!R.startsWith("default")&&!R.startsWith("catch")&&!/^(public|private|protected)\s*:/.test(R)&&!R.endsWith(":")&&!R.includes(" else ")){W_.push(`${J}__wasm_idle_debug_line(${I}, ${F+1});`);let u_=R.match(/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+(.+);$/),h_=R.match(/^(?:const\s+)?(?:(?:std::)?(vector|set|map))\s*<(.+)>\s+([A-Za-z_]\w*)\s*(?:=.*)?;$/);if(h_&&I){let W=M++,G=h_[1],X=h_[3];Gi.add(X),a_.set(X,{slot:W,container:G,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugVariableMetadata[I]=[...this.debugVariableMetadata[I]||[],{slot:W,name:X,kind:"text",fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}],dn.push(`${J}__wasm_idle_debug_emit_${G}(${I}, ${W}, ${X});`)}if(u_&&I){let W=u_[1]==="bool"?"bool":"number",G=[],X="",s_=0,Y=0;for(let n_ of u_[2]){if(n_===","&&s_===0&&Y===0){X.trim()&&G.push(X.trim()),X="";continue}n_==="("&&(s_+=1),n_===")"&&(s_=Math.max(0,s_-1)),n_==="{"&&(Y+=1),n_==="}"&&(Y=Math.max(0,Y-1)),X+=n_}X.trim()&&G.push(X.trim());for(let n_ of G){let[f_]=n_.split("="),Z=f_?.trim()||"",v_=[];for(let p_ of Z.matchAll(/\[(\d+)\]/g))v_.push(Number(p_[1]));let T_=Z.match(/([A-Za-z_]\w*)\s*(?=\[\d+\])/);if(v_.length&&T_){let p_=M++;this.debugVariableMetadata[I]=[...this.debugVariableMetadata[I]||[],{slot:p_,name:T_[1],kind:"array",elementKind:u_[1],length:v_[0],dimensions:v_,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}],dn.push(`${J}__wasm_idle_debug_value_addr(${I}, ${p_}, (int)((unsigned long long)(${T_[1]})));`);continue}if(/[*&]/.test(Z))continue;let M_=Z.match(/([A-Za-z_]\w*)\s*(?:\[[^\]]*\])?$/)?.[1];if(M_){if(!j.has(M_)){let p_=M++;j.set(M_,{slot:p_,kind:W,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugVariableMetadata[I]=[...this.debugVariableMetadata[I]||[],{slot:p_,name:M_,kind:W,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}]}if(n_.includes("=")){let p_=j.get(M_);p_&&dn.push(`${J}${p_.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${I}, ${p_.slot}, ${M_});`)}}}}let E_=R.match(/^for\s*\(\s*(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+([A-Za-z_]\w*)\s*=/);if(E_&&I){let W=E_[1]==="bool"?"bool":"number",G=E_[2];if(!j.has(G)){let X=M++;j.set(G,{slot:X,kind:W,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugVariableMetadata[I]=[...this.debugVariableMetadata[I]||[],{slot:X,name:G,kind:W,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}]}}if(!an){for(let[W,G]of a_){if(Gi.has(W))continue;let X=W.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");new RegExp(`\\b${X}\\b`).test(R)&&dn.push(`${J}__wasm_idle_debug_emit_${G.container}(${I}, ${G.slot}, ${W});`)}for(let[W,G]of j){let X=W.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");R.startsWith("for")&&G.toLine===F+1||(new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${X}\\b`).test(R)||new RegExp(`\\b${X}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(R)||new RegExp(`&\\s*${X}\\b`).test(R)||new RegExp(`\\b(?:cin|std::cin)\\b[^;]*>>\\s*${X}\\b`).test(R))&&dn.push(`${J}${G.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${I}, ${G.slot}, ${W});`)}for(let[W,G]of t_){if(j.has(W)||a_.has(W))continue;let X=W.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");(new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${X}\\b`).test(R)||new RegExp(`\\b${X}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(R)||new RegExp(`&\\s*${X}\\b`).test(R)||new RegExp(`\\b(?:cin|std::cin)\\b[^;]*>>\\s*${X}\\b`).test(R))&&dn.push(`${J}${G.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(0, ${G.slot}, ${W});`)}}/^return\b/.test(R)&&W_.push(`${J}__wasm_idle_debug_leave(${I});`)}if(O>0&&z===O&&R==="}"&&W_.push(`${J}__wasm_idle_debug_leave(${I});`),O_&&I&&(/^(while|if)\s*\(/.test(R)||/^for\s*\(/.test(R))){let h_=R.match(/^(while|if|for)\b/)?.[1],E_=B.indexOf(h_||""),W=E_>=0?B.indexOf("(",E_):-1;if(W>=0){let G=-1,X=0;for(let s_=W;s_<B.length;s_+=1){let Y=B[s_];if(Y==="("&&(X+=1),Y===")"&&(X-=1,X===0)){G=s_;break}for(let[n_,f_]of t_){if(j.has(n_)||a_.has(n_))continue;let Z=n_.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");!an&&(new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${Z}\\b`).test(R)||new RegExp(`\\b${Z}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(R)||new RegExp(`&\\s*${Z}\\b`).test(R))&&dn.push(`${J}${f_.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(0, ${f_.slot}, ${n_});`)}}if(G>W){let s_=B.slice(W+1,G);if(h_==="for"){let Y=[],n_="",f_=0;for(let Z of s_){if(Z===";"&&f_===0){Y.push(n_),n_="";continue}Z==="("&&(f_+=1),Z===")"&&(f_=Math.max(0,f_-1)),n_+=Z}if(Y.push(n_),Y.length===3&&Y[1]?.trim()){let Z=Y[0].trim(),v_=Y[2].trim(),T_=[],M_=[],p_=[],Bi=/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(?:int|float|double|bool|char)\b/.test(Z);for(let[ze,kn]of j){let Wi=ze.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Ot=new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${Wi}\\b|\\b${Wi}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`);!Bi&&Ot.test(Z)&&T_.push(`${kn.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${I}, ${kn.slot}, ${ze})`),Bi&&Ot.test(Z)&&M_.push(`${kn.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${I}, ${kn.slot}, ${ze})`),Ot.test(v_)&&p_.push(`${kn.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${I}, ${kn.slot}, ${ze})`)}let rs=T_.length&&Z?`(${Z}, ${T_.join(", ")})`:Y[0],ss=p_.length&&v_?`(${v_}, ${p_.join(", ")})`:Y[2];w_=B.slice(0,W+1)+`${rs}; (${M_.length?`${M_.join(", ")}, `:""}__wasm_idle_debug_line(${I}, ${F+1}), (${Y[1].trim()})); ${ss}`+B.slice(G)}}else{let Y=[];if(an){for(let[f_,Z]of j){let v_=f_.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${v_}\\b|\\b${v_}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(s_)&&Y.push(`${Z.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${I}, ${Z.slot}, ${f_})`)}for(let[f_,Z]of t_){if(j.has(f_)||a_.has(f_))continue;let v_=f_.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${v_}\\b|\\b${v_}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(s_)&&Y.push(`${Z.kind==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(0, ${Z.slot}, ${f_})`)}}let n_=Y.length?`((${s_.trim()}) ? (${Y.join(", ")}, 1) : (${Y.join(", ")}, 0))`:`(${s_.trim()})`;w_=B.slice(0,W+1)+`(__wasm_idle_debug_line(${I}, ${F+1}), ${n_})`+B.slice(G)}}}}__.push(...W_),(en||W_.length)&&!/\\\r?$/.test(x[F-1]??"")&&__.push("#line "+nn);let Hi=R.match(/^#\s*(?:line\s+)?(\d+)\b/);nn=Hi?Number(Hi[1]):nn+1,__.push(w_);let is=__.length;__.push(...dn);let We=O===0&&R.includes("(")&&R.includes(")")&&R.includes("{")&&(tn.match(/{/g)||[]).length>(tn.match(/}/g)||[]).length&&!/^(if|for|while|switch|catch)\b/.test(R)&&!/^(class|struct|namespace|enum|union)\b/.test(R),as=O===0&&!!r_&&R==="{";if(z+=(tn.match(/{/g)||[]).length,z-=(tn.match(/}/g)||[]).length,We||as){O=z,I=P++;let u_="anonymous",h_=s&&We?R.match(/^([-+])\s*\([^)]*\)\s*([A-Za-z_]\w*)/):null;if(We?(u_=R.slice(0,R.indexOf("(")).trim().split(/\s+/).pop()||u_,h_&&(u_=`${h_[1]}${h_[2]}`)):r_&&(u_=r_.functionName||u_),this.debugFunctionMetadata[I]=u_,M=1,j=new Map,a_=new Map,__.push(`${J}    __wasm_idle_debug_enter(${I}, ${F+1});`),u_==="main"){r&&(__.push(`${J}    std::cout.setf(std::ios::unitbuf);`),__.push(`${J}    std::cerr.setf(std::ios::unitbuf);`));let W=r?"nullptr":"NULL";__.push(`${J}    setvbuf(stdout, ${W}, _IONBF, 0);`),__.push(`${J}    setvbuf(stderr, ${W}, _IONBF, 0);`)}let E_=We?h_?"":R.slice(R.indexOf("(")+1,R.lastIndexOf(")")):r_?.parameters||"";for(let W of E_.split(",").map(G=>G.trim()).filter(Boolean)){let G=W.split("=")[0]?.trim()||"",X=G.match(/^(?:const\s+)?(?:(?:std::)?(vector|set|map)\s*<.+>)\s*&?\s*([A-Za-z_]\w*)\s*$/);if(X){let T_=M++,M_=X[1],p_=X[2];a_.set(p_,{slot:T_,container:M_,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugVariableMetadata[I]=[...this.debugVariableMetadata[I]||[],{slot:T_,name:p_,kind:"text",fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}],__.push(`${J}    __wasm_idle_debug_emit_${M_}(${I}, ${T_}, ${p_});`);continue}let s_=[];for(let T_ of G.matchAll(/\[(\d+)\]/g))s_.push(Number(T_[1]));let Y=G.match(/([A-Za-z_]\w*)\s*(?=\[\d+\])/);if(s_.length&&Y&&/\b(int|float|double|bool|char)\b/.test(G)){let T_=M++;this.debugVariableMetadata[I]=[...this.debugVariableMetadata[I]||[],{slot:T_,name:Y[1],kind:"array",elementKind:G.match(/\b(int|float|double|bool|char)\b/)?.[1]||"int",length:s_[0],dimensions:s_,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}],__.push(`${J}    __wasm_idle_debug_value_addr(${I}, ${T_}, (int)((unsigned long long)(${Y[1]})));`);continue}if(/[*&\[]/.test(G))continue;let n_=G.match(/([A-Za-z_]\w*)\s*(?:\[[^\]]*\])?\s*$/);if(!n_)continue;let f_=n_[1],Z=/\bbool\b/.test(G)?"bool":/\b(?:int|float|double|char|short|long)\b/.test(G)?"number":"";if(!Z)continue;let v_=M++;j.set(f_,{slot:v_,kind:Z,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}),this.debugVariableMetadata[I]=[...this.debugVariableMetadata[I]||[],{slot:v_,name:f_,kind:Z,fromLine:F+1,toLine:Number.MAX_SAFE_INTEGER}],__.push(`${J}    ${Z==="bool"?"__wasm_idle_debug_value_bool":"__wasm_idle_debug_value_num"}(${I}, ${v_}, ${f_});`)}r_=void 0}else O===0&&R.includes("(")&&R.includes(")")&&!R.includes("{")&&!R.endsWith(";")&&!/^(if|for|while|switch|catch)\b/.test(R)&&!/^(class|struct|namespace|enum|union)\b/.test(R)?r_={functionName:R.slice(0,R.indexOf("(")).trim().split(/\s+/).pop()||"anonymous",parameters:R.slice(R.indexOf("(")+1,R.lastIndexOf(")"))}:R&&R!=="{"&&(r_=void 0);en=__.length>is,O>0&&z<O&&(O=0,I=0,j=new Map,a_=new Map)}D_.length&&(r?(__.push("struct __wasm_idle_debug_globals_init {"),__.push("    __wasm_idle_debug_globals_init() {"),__.push(...D_.map(F=>`        ${F}`)),__.push("    }"),__.push("} __wasm_idle_debug_globals_init_instance;")):(__.push("__attribute__((constructor)) static void __wasm_idle_debug_globals_init(void) {"),__.push(...D_.map(F=>`    ${F}`)),__.push("}"))),t=__.join(`
`)}else this.debugVariableMetadata={},this.debugGlobalMetadata=[],this.debugFunctionMetadata={};typeof _.transformSource=="function"&&(t=_.transformSource(t));let c=$r(t);await(i!=="C"||Go(o)?this.ensureCppSysroot():this.ready),(n.startsWith("include/")||n.startsWith("lib/clang/"))&&(this.workspaceOverridesSystemHeaders=!0),_.sourceAlreadyMounted||(this.addWorkspaceFiles(_.workspaceFiles,n),this.addWorkspaceDirectories(n),this.memfs.addFile(n,Ei.encode(c))),this.memfs.addFile(a,new Uint8Array(0));let v=await this.getModule(this.assetUrls.clang),y=this.compilerConfig?.resourceDir||ko,E=vr(i,"",y).flatMap(x=>["-internal-isystem",x]),h=(x,A,S,N,L=[])=>["-cc1","-triple",cr,x,"-disable-free","-isysroot","/","-resource-dir",y,...this.simdCompatibility&&!f?Sr():[],...hr(i),...E,...s?["-I."]:[],"-ferror-limit","19","-fcolor-diagnostics",...f?[]:["-O"+p],"-o",A,m,"-x",S,...s?ur:[],...L,N,...o,...f?["-O0","-debug-info-kind=standalone","-dwarf-version=4","-debugger-tuning=gdb","-fdebug-compilation-dir=/workspace"]:[]],T=i==="CPP"&&!u&&typeof _.transformSource!="function"&&zr(t)&&Xr(o)&&!this.workspaceOverridesSystemHeaders?await(async()=>{let x=h("-emit-pch",`/${q_}`,"c++-header",wi),A=await this.getPrecompiledHeaderFingerprint();if(!A)return;let S=JSON.stringify({format:"clang-pch-v2",args:x,...A}),N=Bt(je(this.persistentCache,_.persistentCache));return{key:S,args:x,cache:N}})():void 0;if(T&&(this.precompiledHeaderPlan=T),_.planPrecompiledHeaderOnly)return null;let w=_.precompiledHeader;if(T&&w?.key!==T.key){let x=await T.cache.read(T.key,this.signal).catch(()=>{});this.signal?.throwIfAborted(),x?.byteLength&&(w={key:T.key,bytes:x})}if(T&&w?.key===T.key){this.mountedPrecompiledHeaderKey!==w.key&&(this.addWorkspaceDirectories(q_),this.memfs.addFile(q_,w.bytes),this.mountedPrecompiledHeaderKey=w.key),this.trace(`compile ${n} -> ${a} with ${q_}`);let x=[],A=0,S=new TextEncoder,N=this.memfs.stdout;this.memfs.stdout=D=>{if(!D)return;let V=A+S.encode(D).byteLength;_.onBufferedOutput?.(V),A=V,x.push(D)};let L=!1;try{let D=await this.run(v,!0,"clang",...h("-emit-obj",a,l,n,["-include-pch",`/${q_}`]));return this.usedPrecompiledHeader=!0,D}catch(D){if(L=Br.test(x.join("")),!L){if(Uint8Array.from(this.memfs.getFileContents(a)).length>0)return this.usedPrecompiledHeader=!0,null;throw D}await T.cache.remove(T.key,this.signal).catch(()=>{}),this.trace(`precompiled header rejected; compiling ${n} without it`),this.memfs.addFile(a,new Uint8Array(0))}finally{if(this.memfs.stdout=N,!L)for(let D of x)N(D)}}let g=h("-emit-obj",a,l,n);this.trace(`compile ${n} -> ${a}`);try{return await this.run(v,!0,"clang",...g)}catch(x){if(Uint8Array.from(this.memfs.getFileContents(a)).length>0)return this.trace(`recover ${a} after clang output stream exit`),null;throw x}}async compileBitcodeArtifact(_,n={}){if(yi.has(this))throw new Error("Concurrent LLVM bitcode compilation on one Clang runtime is unsupported");yi.add(this);try{let t=_ instanceof Uint8Array?[_]:[..._];if(!t.length||t.some(f=>!(f instanceof Uint8Array)||!f.byteLength))throw new TypeError("At least one nonempty LLVM bitcode module is required");let a=ee(n.maxWasmMemoryBytes),i=n.stackSizeBytes===void 0?1024*1024:n.stackSizeBytes;if(!Number.isSafeInteger(i)||i<=0||i>=2**32||i%16!==0)throw new TypeError("Clang Wasm stack size must be a positive wasm32 byte count aligned to 16 bytes");if(a!==void 0&&i>a)throw new RangeError("Clang Wasm stack size exceeds the Wasm memory limit");await this.ready;let r=await this.getModule(this.assetUrls.clang),s=`${V_}/bitcode`;this.memfs.addDirectory(V_),this.memfs.addDirectory(s);let o=[];for(let[f,p]of t.entries()){let c=`${s}/${f}.bc`,b=`${s}/${f}.o`;if(this.memfs.addFile(c,new Uint8Array(p)),this.memfs.addFile(b,new Uint8Array),await this.run(r,this.log,"clang","-cc1","-triple","wasm32-unknown-wasip1","-emit-obj","-x","ir","-O0",c,"-o",b),!this.memfs.getFileContents(b).byteLength)throw new Error("Clang did not emit an object from LLVM bitcode");o.push(b)}let l=`${s}/output.wasm`;this.memfs.addFile(l,new Uint8Array);let m=await this.getModule(this.assetUrls.lld),d=this.compilerConfig?.compilerRuntimeLibDir||Vr;await this.run(m,this.log,"wasm-ld","--export-dynamic","-z",`stack-size=${i}`,...o,"-Llib/wasm32-wasi","-lc","-lm",`-L${d}`,"-lclang_rt.builtins-wasm32",...a===void 0?[]:[`--max-memory=${a}`],"-o",l);let u=Uint8Array.from(this.memfs.getFileContents(l));if(!u.byteLength)throw new Error("LLD did not emit a WASI module from LLVM bitcode");return u}finally{yi.delete(this)}}async link(_,n,t="none",a="CPP"){let i=typeof _=="string"?[_]:[..._];if(i.length===0||i.some(f=>typeof f!="string"||f.length===0))throw new TypeError("At least one nonempty object file is required for linking");let r=typeof t=="boolean"?I_({debug:t}):I_({debugMode:t}),s=1024*1024,o="lib/wasm32-wasi",l=this.compilerConfig?.compilerRuntimeLibDir||Vr,m=`${o}/crt1.o`;await(a==="C"?this.ready:this.ensureCppSysroot());let d=await this.prepareLongDoubleLinkArgs(),u=await this.getModule(this.assetUrls.lld);return this.trace(`link ${i.join(", ")} -> ${n}`),await this.run(u,this.log,"wasm-ld","--export-dynamic",...r==="trace"?["--allow-undefined"]:[],"-z",`stack-size=${s}`,`-L${o}/noeh`,`-L${o}`,m,...i,...d,"-lc",...a==="C"?[]:["-lc++","-lc++abi"],"-lm",`-L${l}`,"-lclang_rt.builtins-wasm32","-o",n)}async run(_,n,...t){return this.runWithOptions(_,n,t)}async runWithOptions(_,n,t,a={},i,r){let s=_===this.wasm?this.guestFiles:void 0,o=s?this.memfs.createGuest():this.memfs;if(s){await o.ready;let p=new Set;for(let{path:c,content:b}of s)this.addWorkspaceDirectories(c,p,o),o.addFile(c,Ei.encode(b))}o.out=n,this.hostLog(`${t.join(" ")}
`),this.trace(`run ${t.join(" ")}`);let l=+new Date,m=new Se(_,o,t[0],...t.slice(1),{signal:this.signal,extraImports:i,suspendDebug:_===this.wasm&&!!this.debugCommands,stdinAsync:_===this.wasm?this.stdinAsync:void 0,instanceRef:r});m.environ={...m.environ,...a},m.trace=p=>this.trace(p),m.isTraceEnabled=()=>this.debug&&this.log,m.debugSession={commands:this.debugCommands,buffer:this.debugBuffer,interruptBuffer:this.debugInterruptBuffer,watchBuffer:this.debugWatchBuffer,watchResultBuffer:this.debugWatchResultBuffer,breakpoints:new Set(this.debugBreakpoints),breakpointVersion:0,pauseOnEntry:this.debugPauseOnEntry,stepArmed:this.debugPauseOnEntry,nextLineArmed:!1,stepOutArmed:!1,callDepth:0,stepOutDepth:0,currentFunctionId:0,currentLine:0,resumeSkipActive:!1,resumeSkipFunctionId:0,resumeSkipLine:0,nextLineFunctionId:0,nextLineLine:0,variableMetadata:this.debugVariableMetadata,globalVariableMetadata:this.debugGlobalMetadata,functionMetadata:this.debugFunctionMetadata,frames:[],globalValues:new Map,onPause:p=>this.onDebugEvent?.(p)};let d=+new Date,u=await m.run(),f=+new Date;return this.log&&this.stdout(`
`),this.showTiming&&this.stdout(`${gi}(${l-d}ms/${f-d}ms)${ft}
`),u?m:null}async compileLink(_,n={}){let{language:t="CPP",fileName:a,activePath:i,workspaceFiles:r=[],args:s=[],compileArgs:o=s,debugMode:l,debug:m,breakpoints:d=[],pauseOnEntry:u=!1,cppVersion:f,cVersion:p,debugBuffer:c,interruptBuffer:b,watchBuffer:v,watchResultBuffer:y,precompiledHeader:E}=n,h=I_({debugMode:l,debug:m}),T=h==="lldb"?on:g_,w=r.map(M=>({...M,path:T(M.path)})),g=T(i||"")||T(a||"")||void 0,{input:x,obj:A,wasm:S}=vn(t,g),N=new Map;for(let M of w)if(M.path){if(M.path===V_||M.path.startsWith(`${V_}/`))throw new Error(`Workspace path uses reserved build namespace ${JSON.stringify(V_)}`);N.set(M.path,M)}if(x===V_||x.startsWith(`${V_}/`))throw new Error(`Active source path uses reserved build namespace ${JSON.stringify(V_)}`);N.set(x,{path:x,content:_});let L=[...N.values()].sort((M,j)=>M.path<j.path?-1:M.path>j.path?1:0),{units:D,cOnly:V}=dt(L,x,t,o),z=V?["C"]:[],O=h==="trace";if(O&&D.length>1)throw new Error("Trace debug mode does not support multiple C/C++ translation units");this.beginTrace(O),this.debugBreakpoints=new Set(O?d:[]),this.debugPauseOnEntry=O&&u,this.debugCommands=O?n.debugCommands:void 0,this.debugBuffer=c,this.debugInterruptBuffer=b,this.debugWatchBuffer=v,this.debugWatchResultBuffer=y,this.guestFiles=L,this.lastArtifactPath=S;let I=JSON.stringify({code:_,input:x,wasm:S,language:t,compileArgs:o,workspaceFiles:L,cppVersion:f,cVersion:p,debugMode:h});if(this.lastBuildKey===I)return this.trace(`reuse ${S}`),this.wasm;if(this.precompiledHeaderPlan=void 0,this.usedPrecompiledHeader=!1,this.getModule(this.assetUrls.lld).catch(()=>{}),D.length===1)await this.compile({input:x,code:_,obj:A,language:D[0].language,compileArgs:o,workspaceFiles:w,cppVersion:f,cVersion:p,debugMode:h,precompiledHeader:E,persistentCache:n.persistentCache}),await this.link(A,S,h,...z);else{await this.ready,this.addWorkspaceFiles(L),this.memfs.addDirectory(V_),this.memfs.addDirectory(`${V_}/objects`);let M=[];for(let[j,t_]of D.entries()){let a_=`${V_}/objects/${j.toString().padStart(4,"0")}.o`;M.push(a_),await this.compile({input:t_.path,code:t_.content,obj:a_,language:t_.language,compileArgs:o,workspaceFiles:[],cppVersion:f,cVersion:p,debugMode:h,precompiledHeader:E,persistentCache:n.persistentCache,sourceAlreadyMounted:!0})}await this.link(M,S,h,...z)}this.lastBuildKey=I;let P=Uint8Array.from(this.memfs.getFileContents(S));return this.wasm=await this.hostLogAsync(`Compiling ${S}`,WebAssembly.compile(P))}async buildPrecompiledHeader(){let _=this.precompiledHeaderPlan;if(!_)return;await this.ensureCppSysroot(),this.addWorkspaceDirectories(q_),this.memfs.addFile(q_,new Uint8Array(0)),this.mountedPrecompiledHeaderKey="";let n=await this.getModule(this.assetUrls.clang);this.trace(`precompile ${wi} -> ${q_}`);try{await this.run(n,!1,"clang",..._.args)}catch{}let t=Uint8Array.from(this.memfs.getFileContents(q_));if(t.length!==0)return this.mountedPrecompiledHeaderKey=_.key,await _.cache?.write(_.key,t,this.signal).catch(()=>!1),this.signal?.throwIfAborted(),{key:_.key,bytes:t}}async buildPrecompiledHeaderFor(_,n={}){let{language:t="CPP",fileName:a,activePath:i,args:r=[],compileArgs:s=r}=n,o=I_(n),l=o==="lldb"?on:g_,m=l(i||"")||l(a||"")||void 0,{input:d,obj:u}=vn(t,m);return this.precompiledHeaderPlan=void 0,await this.compile({input:d,code:_,obj:u,language:t,compileArgs:s,cppVersion:n.cppVersion,cVersion:n.cVersion,debugMode:o,planPrecompiledHeaderOnly:!0,persistentCache:n.persistentCache}),this.buildPrecompiledHeader()}async compileArtifact(_,n={}){let t=I_(n),a=await this.compileLink(_,n),i=Uint8Array.from(this.memfs.getFileContents(this.lastArtifactPath)),r=n.language||"CPP",s={code:_,language:r,fileName:n.fileName,activePath:n.activePath,workspaceFiles:n.workspaceFiles,compileArgs:n.compileArgs,cppVersion:n.cppVersion,cVersion:n.cVersion,debugMode:t};return{bytes:i,wasm:a,target:"wasm32-wasi",format:"wasi-core-wasm",fileName:this.lastArtifactPath,language:r,...t==="trace"?{debugMetadata:{variableMetadata:this.debugVariableMetadata,globalVariableMetadata:this.debugGlobalMetadata,functionMetadata:this.debugFunctionMetadata}}:{},...t==="lldb"?{debug:await pt(s,i,this.compilerConfig?.provenance)}:{}}}async compileLinkRun(_,n={}){let{language:t="CPP",fileName:a,activePath:i,workspaceFiles:r=[],args:s=[],compileArgs:o=s,programArgs:l=[],breakpoints:m=[],pauseOnEntry:d=!1,...u}=n,f=I_(n);if(f==="lldb")throw new Error("compileLinkRun() cannot execute LLDB artifacts in the browser WebAssembly engine. Use compileArtifact() and @wasm-idle/llvm-core/debug instead.");this.debug=f==="trace";let p=g_(i||"")||g_(a||"")||void 0,{wasm:c}=vn(t,p);return await this.run(await this.compileLink(_,{...u,language:t,fileName:a,activePath:i,workspaceFiles:r,compileArgs:o,debugMode:f,breakpoints:m,pauseOnEntry:d}),!0,c,...l)}};var jr=Si;var Qr="__wasm_idle_build/incremental",vt=`${Qr}/current.ii`,Tt=`${Qr}/current.d`,zo=1024*1024,Xo=new TextEncoder,Yr=new TextDecoder("utf-8",{fatal:!0});function xt(e,_,n){let t=e??_;if(!Number.isSafeInteger(t)||t<=0)throw new TypeError(`${n} must be a positive safe integer`);return t}async function Ii(e){let _=await crypto.subtle.digest("SHA-256",Uint8Array.from(e).buffer);return Array.from(new Uint8Array(_),n=>n.toString(16).padStart(2,"0")).join("")}function Vo(e){if(!e.startsWith("wasm_idle_cache:"))return;let _=e.slice(16),n=[],t="",a=()=>{t&&n.push(t),t=""};for(let i=0;i<_.length;i+=1){let r=_[i];if(r==="\\"){let s=_[++i];if(s===void 0)return;if(s===`
`){a();continue}if(s==="\r"&&_[i+1]===`
`){i+=1,a();continue}if(![" ","	","#","\\",":"].includes(s))return;t+=s}else if(r==="$"){if(_[++i]!=="$")return;t+="$"}else{if(r===":"||r==="#"||r==="\0")return;/\s/.test(r)?a():t+=r}}return a(),n.length?[...new Set(n)].sort():void 0}function Kr(e){return e.every(_=>typeof _=="string"&&(/^-O[0-3sz]$/.test(_)||/^-std=[a-zA-Z0-9+]+$/.test(_)||/^-[DU][A-Za-z_][^\r\n]*$/.test(_)||/^-I[^\r\n]+$/.test(_)||/^-W[a-zA-Z0-9=-]+$/.test(_)||["-w","-pedantic","-pedantic-errors","-ffreestanding","-fno-builtin","-fexceptions","-fno-exceptions","-frtti","-fno-rtti","-funsigned-char","-fsigned-char","-fwrapv","-fno-strict-aliasing"].includes(_)))}var gt=class{entries=new Map;maxEntries;maxBytes;maxPreprocessedBytes;maxDependencyBytes;bytes=0;active=!1;generation=0;counters={hits:0,misses:0,bypasses:0,preprocesses:0};constructor(_={}){this.maxEntries=xt(_.maxEntries,16,"maxEntries"),this.maxBytes=xt(_.maxBytes,32*1024*1024,"maxBytes"),this.maxPreprocessedBytes=xt(_.maxPreprocessedBytes,16*1024*1024,"maxPreprocessedBytes"),this.maxDependencyBytes=xt(_.maxDependencyBytes,64*1024*1024,"maxDependencyBytes")}get stats(){return{...this.counters,entries:this.entries.size,accountedBytes:this.bytes}}clear(){this.generation+=1,this.entries.clear(),this.bytes=0}async compile(_,n,t,a,i){if(this.active)throw new Error("Concurrent incremental compilations are unsupported");this.active=!0;try{return _.signal?.throwIfAborted(),await this.compileExclusive(_,n,t,a,i)}finally{try{_.write(vt,new Uint8Array)}catch{}try{_.write(Tt,new Uint8Array)}catch{}this.active=!1}}async compileExclusive(_,n,t,a,i){let r=this.generation,s=async()=>(await _.execute([...n],!0)).value,o=n.indexOf("-emit-obj"),l=n.indexOf("-o");if(o<0||l<0||n[l+1]!==a||n.includes("-include-pch")||!n.includes(t))return this.counters.bypasses+=1,s();let m;try{let f=[...n];f[o]="-E",f[l+1]=vt,f.push("-C","-dependency-file",Tt,"-MT","wasm_idle_cache","-sys-header-deps","-Werror=date-time"),_.write(vt,new Uint8Array),_.write(Tt,new Uint8Array),this.counters.preprocesses+=1;let p=await _.execute(f,!1);if(!p.cacheable)throw new Error("Preprocessing was not a complete successful run");let c=_.read(vt);if(c.byteLength>this.maxPreprocessedBytes)throw new Error("Preprocessed input exceeds cache budget");let b=await Ii(c),v=_.read(Tt);if(v.byteLength>zo)throw new Error("Dependency file exceeds cache budget");let y=Vo(Yr.decode(v));if(!y)throw new Error("Cannot safely parse compiler dependencies");let E=0,h=[];for(let w of[...new Set([t,...y])].sort()){_.signal?.throwIfAborted();let g=_.read(w);if(E+=g.byteLength,E>this.maxDependencyBytes)throw new Error("Dependencies exceed cache budget");let x=Yr.decode(g);if(/\b__(?:DATE|TIME|TIMESTAMP)__\b|date-time/.test(x))throw new Error("Time-dependent preprocessing is not cacheable");h.push([w,await Ii(g)])}let T=[...n];T[l+1]="<object-output>",m=await Ii(Xo.encode(JSON.stringify({format:"clang-object-v1",compilerIdentity:_.store?.identity??i,args:T,input:t,preprocessedHash:b,dependencies:h,preprocessingDiagnostics:p.diagnostics})))}catch{return _.signal?.throwIfAborted(),this.counters.bypasses+=1,s()}_.signal?.throwIfAborted();let d=_.store?await _.store.get(m):this.entries.get(m);if(_.signal?.throwIfAborted(),d){if(!_.store){let f=this.entries.get(m);this.entries.delete(m),this.entries.set(m,f)}return _.write(a,Uint8Array.from(d.bytes)),_.replay(d.diagnostics),this.counters.hits+=1,null}this.counters.misses+=1;let u=await _.execute([...n],!0);if(_.signal?.throwIfAborted(),u.cacheable&&u.value===null&&r===this.generation){let f=_.read(a),p=f.byteLength+2*u.diagnostics.length+2*m.length;if(f.byteLength>=8&&f[0]===0&&f[1]===97&&f[2]===115&&f[3]===109&&p<=this.maxBytes){if(_.store)return _.store.set(m,Uint8Array.from(f),u.diagnostics),u.value;for(;this.entries.size>=this.maxEntries||this.bytes+p>this.maxBytes;){let c=this.entries.keys().next().value;if(c===void 0)break;this.bytes-=this.entries.get(c).cost,this.entries.delete(c)}this.entries.set(m,{bytes:Uint8Array.from(f),diagnostics:u.diagnostics,cost:p}),this.bytes+=p}}return u.value}};var Re=class extends jr{objectCacheEnabled=!0;translationUnitStore;objects;cacheSignal;compilerIds=new WeakMap;nextCompilerId=0;compilation;constructor(_){let n=new gt(_.objectCache);super(_),this.objects=n,this.cacheSignal=_.signal}get incrementalCompilationStats(){return this.objects.stats}clearIncrementalCompilationCache(){this.objects.clear()}async compileLink(_,n={}){try{return await super.compileLink(_,n)}catch(t){throw this.lastBuildKey="",this.wasm=void 0,t}}async compile(_){if(this.compilation)throw new Error("Concurrent Clang compilations are unsupported");let n=g_(_.input||"main.cc")||"main.cc",t=_.compileArgs??_.args??[],a=[n,_.obj,...(_.workspaceFiles??[]).map(r=>g_(r.path))].every(r=>typeof r=="string"&&!r.replace(/^\/+/,"").startsWith("__wasm_idle_build/incremental"));if(!(this.objectCacheEnabled&&I_(_)==="none"&&(_.language===void 0||_.language==="C"||_.language==="CPP")&&typeof _.transformSource!="function"&&!_.planPrecompiledHeaderOnly&&Array.isArray(t)&&Kr(t)&&a))return super.compile(_);this.compilation={input:n,object:_.obj};try{return await super.compile(_)}finally{this.compilation=void 0}}async run(_,n,...t){let a=this.compilation;if(!a||!n||t[0]!=="clang"||!t.includes("-emit-obj")||t.includes("-include-pch"))return super.run(_,n,...t);let i=this.compilerIds.get(_);return i||(i=`runtime-module-${++this.nextCompilerId}`,this.compilerIds.set(_,i)),this.objects.compile({signal:this.cacheSignal,store:this.translationUnitStore,read:r=>this.memfs.getFileContents(r.replace(/^\/+/,"")),write:(r,s)=>{this.addWorkspaceDirectories(r),this.memfs.setFile(r,s)},replay:r=>{this.memfs.out=n,n&&r&&this.memfs.stdout(r)},execute:async(r,s)=>{let o=this.memfs.stdout,l="",m=!0;this.memfs.stdout=d=>{l.length+d.length<=128*1024?l+=d:m=!1,s&&o(d)};try{let d=await super.run(_,!0,...r);return{value:d,diagnostics:l,cacheable:m&&d===null}}finally{this.memfs.stdout=o}}},t,a.input,a.object,i)}};var Tn="__wasm_idle_build",te=class e extends Re{objectCacheEnabled=!1;cacheTranslationUnits="auto";exportDynamic=!1;minimalLink=!1;memoryLimit;linked;invalidateArtifact(){this.linked=void 0,this.lastBuildKey="",this.wasm=void 0}async compile(_){return this.invalidateArtifact(),super.compile(_)}async link(_,n,t="none",a="CPP"){this.invalidateArtifact();let i=typeof t=="boolean"?I_({debug:t}):I_({debugMode:t}),r=this.minimalLink;this.minimalLink=i==="none"&&!this.exportDynamic;try{return await super.link(_,n,i,a)}finally{this.minimalLink=r}}async run(_,n,...t){return this.minimalLink&&t[0]==="wasm-ld"&&(t=t.filter(a=>a!=="--export-dynamic")),this.memoryLimit!==void 0&&t[0]==="wasm-ld"&&(t=[...t,`--max-memory=${this.memoryLimit}`]),super.run(_,n,...t)}async buildBytes(_,n){try{return await this.buildLinkedBytes(_,n)}catch(t){throw this.invalidateArtifact(),t}}async buildLinkedBytes(_,n){let{language:t="CPP",fileName:a,activePath:i,workspaceFiles:r=[],args:s=[],compileArgs:o=s,cppVersion:l,cVersion:m,breakpoints:d=[],pauseOnEntry:u=!1,debugBuffer:f,interruptBuffer:p,watchBuffer:c,watchResultBuffer:b,precompiledHeader:v}=n,y=I_(n),E=ee(n.maxWasmMemoryBytes),h=y==="lldb"?on:g_,T=r.map(P=>({...P,path:h(P.path)})),{input:w,wasm:g}=vn(t,h(i||"")||h(a||"")||void 0),x=new Map;for(let P of[...T,{path:w,content:_}])if(P.path){if(P.path===Tn||P.path.startsWith(`${Tn}/`))throw new Error(`Workspace path uses reserved build namespace ${JSON.stringify(Tn)}`);x.set(P.path,P)}let A=[...x.values()].sort((P,M)=>P.path<M.path?-1:P.path>M.path?1:0);this.guestFiles=A;let{units:S,cOnly:N}=dt(A,w,t,o);if(y==="trace"&&S.length>1)throw new Error("Trace debug mode does not support multiple C/C++ translation units");this.beginTrace(y==="trace"),this.debugBreakpoints=new Set(y==="trace"?d:[]),this.debugPauseOnEntry=y==="trace"&&u,this.debugCommands=y==="trace"?n.debugCommands:void 0,this.debugBuffer=f,this.debugInterruptBuffer=p,this.debugWatchBuffer=c,this.debugWatchResultBuffer=b;let L=JSON.stringify({input:w,wasm:g,language:t,compileArgs:o,workspaceFiles:A,cppVersion:l,cVersion:m,debugMode:y,memoryLimit:E,exportDynamic:this.exportDynamic});if(this.linked?.key===L)return this.lastArtifactPath=g,this.trace(`reuse ${g}`),this.linked;this.invalidateArtifact(),this.precompiledHeaderPlan=void 0,this.usedPrecompiledHeader=!1,this.getModule(this.assetUrls.lld).catch(()=>{});let D={compileArgs:o,cppVersion:l,cVersion:m,debugMode:y,precompiledHeader:v,persistentCache:n.persistentCache,onBufferedOutput:n.onBufferedOutput},V=[];await this.ready;for(let[P,M]of this.mountedWorkspace)x.has(P)||(M?this.memfs.setFile(P,M):this.memfs.removeFile(P),this.mountedWorkspace.delete(P));for(let{path:P}of A)this.mountedWorkspace.has(P)||this.mountedWorkspace.set(P,this.memfs.hasFile(P)?Uint8Array.from(this.memfs.getFileContents(P)):void 0);this.memfs.addDirectory(Tn),this.memfs.addDirectory(`${Tn}/objects`);let z=`${Tn}/${g}`;if(S.length===1){let P=`${Tn}/objects/0000.o`;await this.compile({...D,input:w,code:_,obj:P,language:S[0].language,workspaceFiles:T}),V.push(P)}else{this.addWorkspaceFiles(A);let P=this.objectCacheEnabled;try{for(let[M,j]of S.entries()){this.objectCacheEnabled=y==="none"&&(this.cacheTranslationUnits===!0||this.cacheTranslationUnits==="auto"&&j.language==="CPP");let t_=`${Tn}/objects/${M.toString().padStart(4,"0")}.o`;await this.compile({...D,input:j.path,code:j.content,obj:t_,language:j.language,workspaceFiles:[],sourceAlreadyMounted:!0}),V.push(t_)}}finally{this.objectCacheEnabled=P}}this.memfs.addFile(z,new Uint8Array(0));let O=this.memoryLimit;this.memoryLimit=E;try{await this.link(V,z,y,N?"C":"CPP")}finally{this.memoryLimit=O}let I=Uint8Array.from(this.memfs.getFileContents(z));if(!I.length)throw new Error(`Linker produced an empty artifact: ${g}`);return this.lastArtifactPath=g,this.lastBuildKey=L,this.linked={key:L,bytes:I}}async compileLink(_,n={}){return this.compileLinkedModule(await this.buildBytes(_,n))}async compileLinkedModule(_){try{return _.module||(_.module=await this.hostLogAsync(`Compiling ${this.lastArtifactPath}`,Vi(_.bytes))),this.wasm=_.module,_.module}catch(n){throw this.invalidateArtifact(),n}}async compileArtifact(_,n={}){let t=await this.buildBytes(_,n),a=I_(n),i;a!=="lldb"&&!n.bytesOnly&&(i=this.compileLink===e.prototype.compileLink?await this.compileLinkedModule(t):await this.compileLink(_,n));let r=Uint8Array.from(t.bytes),s=n.language||"CPP";return{bytes:r,...i?{wasm:i}:{},target:"wasm32-wasi",format:"wasi-core-wasm",fileName:this.lastArtifactPath,language:s,...a==="trace"?{debugMetadata:{variableMetadata:this.debugVariableMetadata,globalVariableMetadata:this.debugGlobalMetadata,functionMetadata:this.debugFunctionMetadata}}:{},...a==="lldb"?{debug:await pt({code:_,language:s,fileName:n.fileName,activePath:n.activePath,workspaceFiles:n.workspaceFiles,compileArgs:n.compileArgs??n.args,cppVersion:n.cppVersion,cVersion:n.cVersion,debugMode:a},r,this.compilerConfig?.provenance)}:{}}}};var d_={};zi(d_,{ADVICE_DONTNEED:()=>Xm,ADVICE_NOREUSE:()=>Vm,ADVICE_NORMAL:()=>Hm,ADVICE_RANDOM:()=>Wm,ADVICE_SEQUENTIAL:()=>Bm,ADVICE_WILLNEED:()=>zm,CLOCKID_MONOTONIC:()=>Fe,CLOCKID_PROCESS_CPUTIME_ID:()=>Qo,CLOCKID_REALTIME:()=>De,CLOCKID_THREAD_CPUTIME_ID:()=>Ko,Ciovec:()=>ae,Dirent:()=>Cn,ERRNO_2BIG:()=>qo,ERRNO_ACCES:()=>Jo,ERRNO_ADDRINUSE:()=>Zo,ERRNO_ADDRNOTAVAIL:()=>_l,ERRNO_AFNOSUPPORT:()=>nl,ERRNO_AGAIN:()=>el,ERRNO_ALREADY:()=>tl,ERRNO_BADF:()=>k,ERRNO_BADMSG:()=>il,ERRNO_BUSY:()=>al,ERRNO_CANCELED:()=>rl,ERRNO_CHILD:()=>sl,ERRNO_CONNABORTED:()=>ol,ERRNO_CONNREFUSED:()=>ll,ERRNO_CONNRESET:()=>ml,ERRNO_DEADLK:()=>dl,ERRNO_DESTADDRREQ:()=>cl,ERRNO_DOM:()=>ul,ERRNO_DQUOT:()=>fl,ERRNO_EXIST:()=>re,ERRNO_FAULT:()=>pl,ERRNO_FBIG:()=>bl,ERRNO_HOSTUNREACH:()=>hl,ERRNO_IDRM:()=>vl,ERRNO_ILSEQ:()=>Tl,ERRNO_INPROGRESS:()=>xl,ERRNO_INTR:()=>gl,ERRNO_INVAL:()=>J_,ERRNO_IO:()=>wl,ERRNO_ISCONN:()=>yl,ERRNO_ISDIR:()=>yt,ERRNO_LOOP:()=>Al,ERRNO_MFILE:()=>El,ERRNO_MLINK:()=>Sl,ERRNO_MSGSIZE:()=>Il,ERRNO_MULTIHOP:()=>Nl,ERRNO_NAMETOOLONG:()=>Ni,ERRNO_NETDOWN:()=>Rl,ERRNO_NETRESET:()=>Ll,ERRNO_NETUNREACH:()=>Cl,ERRNO_NFILE:()=>Ml,ERRNO_NOBUFS:()=>Dl,ERRNO_NODEV:()=>Fl,ERRNO_NOENT:()=>ln,ERRNO_NOEXEC:()=>Ol,ERRNO_NOLCK:()=>Pl,ERRNO_NOLINK:()=>Ul,ERRNO_NOMEM:()=>kl,ERRNO_NOMSG:()=>Gl,ERRNO_NOPROTOOPT:()=>Hl,ERRNO_NOSPC:()=>Bl,ERRNO_NOSYS:()=>Ri,ERRNO_NOTCAPABLE:()=>Et,ERRNO_NOTCONN:()=>Wl,ERRNO_NOTDIR:()=>$_,ERRNO_NOTEMPTY:()=>At,ERRNO_NOTRECOVERABLE:()=>zl,ERRNO_NOTSOCK:()=>Xl,ERRNO_NOTSUP:()=>q,ERRNO_NOTTY:()=>Vl,ERRNO_NXIO:()=>$l,ERRNO_OVERFLOW:()=>jl,ERRNO_OWNERDEAD:()=>Yl,ERRNO_PERM:()=>se,ERRNO_PIPE:()=>Ql,ERRNO_PROTO:()=>Kl,ERRNO_PROTONOSUPPORT:()=>ql,ERRNO_PROTOTYPE:()=>Jl,ERRNO_RANGE:()=>Zl,ERRNO_ROFS:()=>_m,ERRNO_SPIPE:()=>nm,ERRNO_SRCH:()=>em,ERRNO_STALE:()=>tm,ERRNO_SUCCESS:()=>$,ERRNO_TIMEDOUT:()=>im,ERRNO_TXTBSY:()=>am,ERRNO_XDEV:()=>rm,EVENTRWFLAGS_FD_READWRITE_HANGUP:()=>ed,EVENTTYPE_CLOCK:()=>Li,EVENTTYPE_FD_READ:()=>_d,EVENTTYPE_FD_WRITE:()=>nd,Event:()=>Ce,FDFLAGS_APPEND:()=>Nt,FDFLAGS_DSYNC:()=>$m,FDFLAGS_NONBLOCK:()=>jm,FDFLAGS_RSYNC:()=>Ym,FDFLAGS_SYNC:()=>Qm,FD_STDERR:()=>Yo,FD_STDIN:()=>$o,FD_STDOUT:()=>jo,FILETYPE_BLOCK_DEVICE:()=>Pm,FILETYPE_CHARACTER_DEVICE:()=>qr,FILETYPE_DIRECTORY:()=>C_,FILETYPE_REGULAR_FILE:()=>Fn,FILETYPE_SOCKET_DGRAM:()=>Um,FILETYPE_SOCKET_STREAM:()=>km,FILETYPE_SYMBOLIC_LINK:()=>Gm,FILETYPE_UNKNOWN:()=>Om,FSTFLAGS_ATIM:()=>Km,FSTFLAGS_ATIM_NOW:()=>qm,FSTFLAGS_MTIM:()=>Jm,FSTFLAGS_MTIM_NOW:()=>Zm,Fdstat:()=>Mn,Filestat:()=>Dn,Iovec:()=>ie,OFLAGS_CREAT:()=>Ue,OFLAGS_DIRECTORY:()=>On,OFLAGS_EXCL:()=>Rt,OFLAGS_TRUNC:()=>ke,PREOPENTYPE_DIR:()=>Jr,Prestat:()=>Me,PrestatDir:()=>wt,RIFLAGS_RECV_PEEK:()=>Fd,RIFLAGS_RECV_WAITALL:()=>Od,RIGHTS_FD_ADVISE:()=>um,RIGHTS_FD_ALLOCATE:()=>fm,RIGHTS_FD_DATASYNC:()=>sm,RIGHTS_FD_FDSTAT_SET_FLAGS:()=>mm,RIGHTS_FD_FILESTAT_GET:()=>Im,RIGHTS_FD_FILESTAT_SET_SIZE:()=>Nm,RIGHTS_FD_FILESTAT_SET_TIMES:()=>Rm,RIGHTS_FD_READ:()=>om,RIGHTS_FD_READDIR:()=>xm,RIGHTS_FD_SEEK:()=>lm,RIGHTS_FD_SYNC:()=>dm,RIGHTS_FD_TELL:()=>cm,RIGHTS_FD_WRITE:()=>Oe,RIGHTS_PATH_CREATE_DIRECTORY:()=>pm,RIGHTS_PATH_CREATE_FILE:()=>bm,RIGHTS_PATH_FILESTAT_GET:()=>Am,RIGHTS_PATH_FILESTAT_SET_SIZE:()=>Em,RIGHTS_PATH_FILESTAT_SET_TIMES:()=>Sm,RIGHTS_PATH_LINK_SOURCE:()=>hm,RIGHTS_PATH_LINK_TARGET:()=>vm,RIGHTS_PATH_OPEN:()=>Tm,RIGHTS_PATH_READLINK:()=>gm,RIGHTS_PATH_REMOVE_DIRECTORY:()=>Cm,RIGHTS_PATH_RENAME_SOURCE:()=>wm,RIGHTS_PATH_RENAME_TARGET:()=>ym,RIGHTS_PATH_SYMLINK:()=>Lm,RIGHTS_PATH_UNLINK_FILE:()=>Mm,RIGHTS_POLL_FD_READWRITE:()=>Dm,RIGHTS_SOCK_SHUTDOWN:()=>Fm,ROFLAGS_RECV_DATA_TRUNCATED:()=>Pd,SDFLAGS_RD:()=>Ud,SDFLAGS_WR:()=>kd,SIGNAL_ABRT:()=>ld,SIGNAL_ALRM:()=>hd,SIGNAL_BUS:()=>md,SIGNAL_CHLD:()=>Td,SIGNAL_CONT:()=>xd,SIGNAL_FPE:()=>dd,SIGNAL_HUP:()=>id,SIGNAL_ILL:()=>sd,SIGNAL_INT:()=>ad,SIGNAL_KILL:()=>cd,SIGNAL_NONE:()=>td,SIGNAL_PIPE:()=>bd,SIGNAL_POLL:()=>Cd,SIGNAL_PROF:()=>Rd,SIGNAL_PWR:()=>Md,SIGNAL_QUIT:()=>rd,SIGNAL_SEGV:()=>fd,SIGNAL_STOP:()=>gd,SIGNAL_SYS:()=>Dd,SIGNAL_TERM:()=>vd,SIGNAL_TRAP:()=>od,SIGNAL_TSTP:()=>wd,SIGNAL_TTIN:()=>yd,SIGNAL_TTOU:()=>Ad,SIGNAL_URG:()=>Ed,SIGNAL_USR1:()=>ud,SIGNAL_USR2:()=>pd,SIGNAL_VTALRM:()=>Nd,SIGNAL_WINCH:()=>Ld,SIGNAL_XCPU:()=>Sd,SIGNAL_XFSZ:()=>Id,SUBCLOCKFLAGS_SUBSCRIPTION_CLOCK_ABSTIME:()=>Ci,Subscription:()=>Le,WHENCE_CUR:()=>It,WHENCE_END:()=>Pe,WHENCE_SET:()=>St});var $o=0,jo=1,Yo=2,De=0,Fe=1,Qo=2,Ko=3,$=0,qo=1,Jo=2,Zo=3,_l=4,nl=5,el=6,tl=7,k=8,il=9,al=10,rl=11,sl=12,ol=13,ll=14,ml=15,dl=16,cl=17,ul=18,fl=19,re=20,pl=21,bl=22,hl=23,vl=24,Tl=25,xl=26,gl=27,J_=28,wl=29,yl=30,yt=31,Al=32,El=33,Sl=34,Il=35,Nl=36,Ni=37,Rl=38,Ll=39,Cl=40,Ml=41,Dl=42,Fl=43,ln=44,Ol=45,Pl=46,Ul=47,kl=48,Gl=49,Hl=50,Bl=51,Ri=52,Wl=53,$_=54,At=55,zl=56,Xl=57,q=58,Vl=59,$l=60,jl=61,Yl=62,se=63,Ql=64,Kl=65,ql=66,Jl=67,Zl=68,_m=69,nm=70,em=71,tm=72,im=73,am=74,rm=75,Et=76,sm=1,om=2,lm=4,mm=8,dm=16,cm=32,Oe=64,um=128,fm=256,pm=512,bm=1024,hm=2048,vm=4096,Tm=8192,xm=16384,gm=32768,wm=65536,ym=131072,Am=262144,Em=524288,Sm=1048576,Im=2097152,Nm=4194304,Rm=8388608,Lm=16777216,Cm=33554432,Mm=67108864,Dm=134217728,Fm=268435456,ie=class e{static read_bytes(_,n){let t=new e;return t.buf=_.getUint32(n,!0),t.buf_len=_.getUint32(n+4,!0),t}static read_bytes_array(_,n,t){let a=[];for(let i=0;i<t;i++)a.push(e.read_bytes(_,n+8*i));return a}},ae=class e{static read_bytes(_,n){let t=new e;return t.buf=_.getUint32(n,!0),t.buf_len=_.getUint32(n+4,!0),t}static read_bytes_array(_,n,t){let a=[];for(let i=0;i<t;i++)a.push(e.read_bytes(_,n+8*i));return a}},St=0,It=1,Pe=2,Om=0,Pm=1,qr=2,C_=3,Fn=4,Um=5,km=6,Gm=7,Cn=class{head_length(){return 24}name_length(){return this.dir_name.byteLength}write_head_bytes(_,n){_.setBigUint64(n,this.d_next,!0),_.setBigUint64(n+8,this.d_ino,!0),_.setUint32(n+16,this.dir_name.length,!0),_.setUint8(n+20,this.d_type)}write_name_bytes(_,n,t){_.set(this.dir_name.slice(0,Math.min(this.dir_name.byteLength,t)),n)}constructor(_,n,t,a){let i=new TextEncoder().encode(t);this.d_next=_,this.d_ino=n,this.d_namlen=i.byteLength,this.d_type=a,this.dir_name=i}},Hm=0,Bm=1,Wm=2,zm=3,Xm=4,Vm=5,Nt=1,$m=2,jm=4,Ym=8,Qm=16,Mn=class{write_bytes(_,n){_.setUint8(n,this.fs_filetype),_.setUint16(n+2,this.fs_flags,!0),_.setBigUint64(n+8,this.fs_rights_base,!0),_.setBigUint64(n+16,this.fs_rights_inherited,!0)}constructor(_,n){this.fs_rights_base=0n,this.fs_rights_inherited=0n,this.fs_filetype=_,this.fs_flags=n}},Km=1,qm=2,Jm=4,Zm=8,Ue=1,On=2,Rt=4,ke=8,Dn=class{write_bytes(_,n){_.setBigUint64(n,this.dev,!0),_.setBigUint64(n+8,this.ino,!0),_.setUint8(n+16,this.filetype),_.setBigUint64(n+24,this.nlink,!0),_.setBigUint64(n+32,this.size,!0),_.setBigUint64(n+38,this.atim,!0),_.setBigUint64(n+46,this.mtim,!0),_.setBigUint64(n+52,this.ctim,!0)}constructor(_,n,t){this.dev=0n,this.nlink=0n,this.atim=0n,this.mtim=0n,this.ctim=0n,this.ino=_,this.filetype=n,this.size=t}},Li=0,_d=1,nd=2,ed=1,Ci=1,Le=class e{static read_bytes(_,n){return new e(_.getBigUint64(n,!0),_.getUint8(n+8),_.getUint32(n+16,!0),_.getBigUint64(n+24,!0),_.getUint16(n+36,!0))}constructor(_,n,t,a,i){this.userdata=_,this.eventtype=n,this.clockid=t,this.timeout=a,this.flags=i}},Ce=class{write_bytes(_,n){_.setBigUint64(n,this.userdata,!0),_.setUint16(n+8,this.error,!0),_.setUint8(n+10,this.eventtype)}constructor(_,n,t){this.userdata=_,this.error=n,this.eventtype=t}},td=0,id=1,ad=2,rd=3,sd=4,od=5,ld=6,md=7,dd=8,cd=9,ud=10,fd=11,pd=12,bd=13,hd=14,vd=15,Td=16,xd=17,gd=18,wd=19,yd=20,Ad=21,Ed=22,Sd=23,Id=24,Nd=25,Rd=26,Ld=27,Cd=28,Md=29,Dd=30,Fd=1,Od=2,Pd=1,Ud=1,kd=2,Jr=0,wt=class{write_bytes(_,n){_.setUint32(n,this.pr_name.byteLength,!0)}constructor(_){this.pr_name=new TextEncoder().encode(_)}},Me=class e{static dir(_){let n=new e;return n.tag=Jr,n.inner=new wt(_),n}write_bytes(_,n){_.setUint32(n,this.tag,!0),this.inner.write_bytes(_,n+4)}};var Gd=class{enable(_){this.log=Hd(_===void 0?!0:_,this.prefix)}get enabled(){return this.isEnabled}constructor(_){this.isEnabled=_,this.prefix="wasi:",this.enable(_)}};function Hd(e,_){return e?console.log.bind(console,"%c%s","color: #265BA0",_):()=>{}}var x_=new Gd(!1);var Pn=class extends Error{constructor(_){super("exit with exit code "+_),this.code=_}},Mi=class{start(_){this.inst=_;try{return _.exports._start(),0}catch(n){if(n instanceof Pn)return n.code;throw n}}initialize(_){this.inst=_,_.exports._initialize&&_.exports._initialize()}constructor(_,n,t,a={}){this.args=[],this.env=[],this.fds=[],x_.enable(a.debug),this.args=_,this.env=n,this.fds=t;let i=this;this.wasiImport={args_sizes_get(r,s){let o=new DataView(i.inst.exports.memory.buffer);o.setUint32(r,i.args.length,!0);let l=0;for(let m of i.args)l+=m.length+1;return o.setUint32(s,l,!0),x_.log(o.getUint32(r,!0),o.getUint32(s,!0)),0},args_get(r,s){let o=new DataView(i.inst.exports.memory.buffer),l=new Uint8Array(i.inst.exports.memory.buffer),m=s;for(let d=0;d<i.args.length;d++){o.setUint32(r,s,!0),r+=4;let u=new TextEncoder().encode(i.args[d]);l.set(u,s),o.setUint8(s+u.length,0),s+=u.length+1}return x_.enabled&&x_.log(new TextDecoder("utf-8").decode(l.slice(m,s))),0},environ_sizes_get(r,s){let o=new DataView(i.inst.exports.memory.buffer);o.setUint32(r,i.env.length,!0);let l=0;for(let m of i.env)l+=new TextEncoder().encode(m).length+1;return o.setUint32(s,l,!0),x_.log(o.getUint32(r,!0),o.getUint32(s,!0)),0},environ_get(r,s){let o=new DataView(i.inst.exports.memory.buffer),l=new Uint8Array(i.inst.exports.memory.buffer),m=s;for(let d=0;d<i.env.length;d++){o.setUint32(r,s,!0),r+=4;let u=new TextEncoder().encode(i.env[d]);l.set(u,s),o.setUint8(s+u.length,0),s+=u.length+1}return x_.enabled&&x_.log(new TextDecoder("utf-8").decode(l.slice(m,s))),0},clock_res_get(r,s){let o;switch(r){case 1:{o=5000n;break}case 0:{o=1000000n;break}default:return 52}return new DataView(i.inst.exports.memory.buffer).setBigUint64(s,o,!0),0},clock_time_get(r,s,o){let l=new DataView(i.inst.exports.memory.buffer);if(r===0)l.setBigUint64(o,BigInt(new Date().getTime())*1000000n,!0);else if(r==1){let m;try{m=BigInt(Math.round(performance.now()*1e6))}catch{m=0n}l.setBigUint64(o,m,!0)}else l.setBigUint64(o,0n,!0);return 0},fd_advise(r,s,o,l){return i.fds[r]!=null?0:8},fd_allocate(r,s,o){return i.fds[r]!=null?i.fds[r].fd_allocate(s,o):8},fd_close(r){if(i.fds[r]!=null){let s=i.fds[r].fd_close();return i.fds[r]=void 0,s}else return 8},fd_datasync(r){return i.fds[r]!=null?i.fds[r].fd_sync():8},fd_fdstat_get(r,s){if(i.fds[r]!=null){let{ret:o,fdstat:l}=i.fds[r].fd_fdstat_get();return l?.write_bytes(new DataView(i.inst.exports.memory.buffer),s),o}else return 8},fd_fdstat_set_flags(r,s){return i.fds[r]!=null?i.fds[r].fd_fdstat_set_flags(s):8},fd_fdstat_set_rights(r,s,o){return i.fds[r]!=null?i.fds[r].fd_fdstat_set_rights(s,o):8},fd_filestat_get(r,s){if(i.fds[r]!=null){let{ret:o,filestat:l}=i.fds[r].fd_filestat_get();return l?.write_bytes(new DataView(i.inst.exports.memory.buffer),s),o}else return 8},fd_filestat_set_size(r,s){return i.fds[r]!=null?i.fds[r].fd_filestat_set_size(s):8},fd_filestat_set_times(r,s,o,l){return i.fds[r]!=null?i.fds[r].fd_filestat_set_times(s,o,l):8},fd_pread(r,s,o,l,m){let d=new DataView(i.inst.exports.memory.buffer),u=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let f=ie.read_bytes_array(d,s,o),p=0;for(let c of f){let{ret:b,data:v}=i.fds[r].fd_pread(c.buf_len,l);if(b!=0)return d.setUint32(m,p,!0),b;if(u.set(v,c.buf),p+=v.length,l+=BigInt(v.length),v.length!=c.buf_len)break}return d.setUint32(m,p,!0),0}else return 8},fd_prestat_get(r,s){let o=new DataView(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let{ret:l,prestat:m}=i.fds[r].fd_prestat_get();return m?.write_bytes(o,s),l}else return 8},fd_prestat_dir_name(r,s,o){if(i.fds[r]!=null){let{ret:l,prestat:m}=i.fds[r].fd_prestat_get();if(m==null)return l;let d=m.inner.pr_name;return new Uint8Array(i.inst.exports.memory.buffer).set(d.slice(0,o),s),d.byteLength>o?37:0}else return 8},fd_pwrite(r,s,o,l,m){let d=new DataView(i.inst.exports.memory.buffer),u=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let f=ae.read_bytes_array(d,s,o),p=0;for(let c of f){let b=u.slice(c.buf,c.buf+c.buf_len),{ret:v,nwritten:y}=i.fds[r].fd_pwrite(b,l);if(v!=0)return d.setUint32(m,p,!0),v;if(p+=y,l+=BigInt(y),y!=b.byteLength)break}return d.setUint32(m,p,!0),0}else return 8},fd_read(r,s,o,l){let m=new DataView(i.inst.exports.memory.buffer),d=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let u=ie.read_bytes_array(m,s,o),f=0;for(let p of u){let{ret:c,data:b}=i.fds[r].fd_read(p.buf_len);if(c!=0)return m.setUint32(l,f,!0),c;if(d.set(b,p.buf),f+=b.length,b.length!=p.buf_len)break}return m.setUint32(l,f,!0),0}else return 8},fd_readdir(r,s,o,l,m){let d=new DataView(i.inst.exports.memory.buffer),u=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let f=0;for(;;){let{ret:p,dirent:c}=i.fds[r].fd_readdir_single(l);if(p!=0)return d.setUint32(m,f,!0),p;if(c==null)break;if(o-f<c.head_length()){f=o;break}let b=new ArrayBuffer(c.head_length());if(c.write_head_bytes(new DataView(b),0),u.set(new Uint8Array(b).slice(0,Math.min(b.byteLength,o-f)),s),s+=c.head_length(),f+=c.head_length(),o-f<c.name_length()){f=o;break}c.write_name_bytes(u,s,o-f),s+=c.name_length(),f+=c.name_length(),l=c.d_next}return d.setUint32(m,f,!0),0}else return 8},fd_renumber(r,s){if(i.fds[r]!=null&&i.fds[s]!=null){let o=i.fds[s].fd_close();return o!=0?o:(i.fds[s]=i.fds[r],i.fds[r]=void 0,0)}else return 8},fd_seek(r,s,o,l){let m=new DataView(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let{ret:d,offset:u}=i.fds[r].fd_seek(s,o);return m.setBigInt64(l,u,!0),d}else return 8},fd_sync(r){return i.fds[r]!=null?i.fds[r].fd_sync():8},fd_tell(r,s){let o=new DataView(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let{ret:l,offset:m}=i.fds[r].fd_tell();return o.setBigUint64(s,m,!0),l}else return 8},fd_write(r,s,o,l){let m=new DataView(i.inst.exports.memory.buffer),d=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let u=ae.read_bytes_array(m,s,o),f=0;for(let p of u){let c=d.slice(p.buf,p.buf+p.buf_len),{ret:b,nwritten:v}=i.fds[r].fd_write(c);if(b!=0)return m.setUint32(l,f,!0),b;if(f+=v,v!=c.byteLength)break}return m.setUint32(l,f,!0),0}else return 8},path_create_directory(r,s,o){let l=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let m=new TextDecoder("utf-8").decode(l.slice(s,s+o));return i.fds[r].path_create_directory(m)}else return 8},path_filestat_get(r,s,o,l,m){let d=new DataView(i.inst.exports.memory.buffer),u=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let f=new TextDecoder("utf-8").decode(u.slice(o,o+l)),{ret:p,filestat:c}=i.fds[r].path_filestat_get(s,f);return c?.write_bytes(d,m),p}else return 8},path_filestat_set_times(r,s,o,l,m,d,u){let f=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let p=new TextDecoder("utf-8").decode(f.slice(o,o+l));return i.fds[r].path_filestat_set_times(s,p,m,d,u)}else return 8},path_link(r,s,o,l,m,d,u){let f=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null&&i.fds[m]!=null){let p=new TextDecoder("utf-8").decode(f.slice(o,o+l)),c=new TextDecoder("utf-8").decode(f.slice(d,d+u)),{ret:b,inode_obj:v}=i.fds[r].path_lookup(p,s);return v==null?b:i.fds[m].path_link(c,v,!1)}else return 8},path_open(r,s,o,l,m,d,u,f,p){let c=new DataView(i.inst.exports.memory.buffer),b=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let v=new TextDecoder("utf-8").decode(b.slice(o,o+l));x_.log(v);let{ret:y,fd_obj:E}=i.fds[r].path_open(s,v,m,d,u,f);if(y!=0)return y;i.fds.push(E);let h=i.fds.length-1;return c.setUint32(p,h,!0),0}else return 8},path_readlink(r,s,o,l,m,d){let u=new DataView(i.inst.exports.memory.buffer),f=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let p=new TextDecoder("utf-8").decode(f.slice(s,s+o));x_.log(p);let{ret:c,data:b}=i.fds[r].path_readlink(p);if(b!=null){let v=new TextEncoder().encode(b);if(v.length>m)return u.setUint32(d,0,!0),8;f.set(v,l),u.setUint32(d,v.length,!0)}return c}else return 8},path_remove_directory(r,s,o){let l=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let m=new TextDecoder("utf-8").decode(l.slice(s,s+o));return i.fds[r].path_remove_directory(m)}else return 8},path_rename(r,s,o,l,m,d){let u=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null&&i.fds[l]!=null){let f=new TextDecoder("utf-8").decode(u.slice(s,s+o)),p=new TextDecoder("utf-8").decode(u.slice(m,m+d)),{ret:c,inode_obj:b}=i.fds[r].path_unlink(f);if(b==null)return c;if(c=i.fds[l].path_link(p,b,!0),c!=0&&i.fds[r].path_link(f,b,!0)!=0)throw"path_link should always return success when relinking an inode back to the original place";return c}else return 8},path_symlink(r,s,o,l,m){let d=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[o]!=null){let u=new TextDecoder("utf-8").decode(d.slice(r,r+s)),f=new TextDecoder("utf-8").decode(d.slice(l,l+m));return 58}else return 8},path_unlink_file(r,s,o){let l=new Uint8Array(i.inst.exports.memory.buffer);if(i.fds[r]!=null){let m=new TextDecoder("utf-8").decode(l.slice(s,s+o));return i.fds[r].path_unlink_file(m)}else return 8},poll_oneoff(r,s,o){if(o===0)return 28;if(o>1)return x_.log("poll_oneoff: only a single subscription is supported"),58;let l=new DataView(i.inst.exports.memory.buffer),m=Le.read_bytes(l,r),d=m.eventtype,u=m.clockid,f=m.timeout;if(d!==Li)return x_.log("poll_oneoff: only clock subscriptions are supported"),58;let p;if(u===1)p=()=>BigInt(Math.round(performance.now()*1e6));else if(u===0)p=()=>BigInt(new Date().getTime())*1000000n;else return 28;let c=(m.flags&Ci)!==0?f:p()+f;for(;c>p(););return new Ce(m.userdata,0,d).write_bytes(l,s),0},proc_exit(r){throw new Pn(r)},proc_raise(r){throw"raised signal "+r},sched_yield(){},random_get(r,s){let o=new Uint8Array(i.inst.exports.memory.buffer).subarray(r,r+s);if("crypto"in globalThis&&(typeof SharedArrayBuffer>"u"||!(i.inst.exports.memory.buffer instanceof SharedArrayBuffer)))for(let l=0;l<s;l+=65536)crypto.getRandomValues(o.subarray(l,l+65536));else for(let l=0;l<s;l++)o[l]=Math.random()*256|0},sock_recv(r,s,o){throw"sockets not supported"},sock_send(r,s,o){throw"sockets not supported"},sock_shutdown(r,s){throw"sockets not supported"},sock_accept(r,s){throw"sockets not supported"}}}};var Z_=class{fd_allocate(_,n){return 58}fd_close(){return 0}fd_fdstat_get(){return{ret:58,fdstat:null}}fd_fdstat_set_flags(_){return 58}fd_fdstat_set_rights(_,n){return 58}fd_filestat_get(){return{ret:58,filestat:null}}fd_filestat_set_size(_){return 58}fd_filestat_set_times(_,n,t){return 58}fd_pread(_,n){return{ret:58,data:new Uint8Array}}fd_prestat_get(){return{ret:58,prestat:null}}fd_pwrite(_,n){return{ret:58,nwritten:0}}fd_read(_){return{ret:58,data:new Uint8Array}}fd_readdir_single(_){return{ret:58,dirent:null}}fd_seek(_,n){return{ret:58,offset:0n}}fd_sync(){return 0}fd_tell(){return{ret:58,offset:0n}}fd_write(_){return{ret:58,nwritten:0}}path_create_directory(_){return 58}path_filestat_get(_,n){return{ret:58,filestat:null}}path_filestat_set_times(_,n,t,a,i){return 58}path_link(_,n,t){return 58}path_unlink(_){return{ret:58,inode_obj:null}}path_lookup(_,n){return{ret:58,inode_obj:null}}path_open(_,n,t,a,i,r){return{ret:54,fd_obj:null}}path_readlink(_){return{ret:58,data:null}}path_remove_directory(_){return 58}path_rename(_,n,t){return 58}path_unlink_file(_){return 58}},B_=class e{static issue_ino(){return e.next_ino++}static root_ino(){return 0n}constructor(){this.ino=e.issue_ino()}};B_.next_ino=1n;var Lt=class extends Z_{fd_allocate(_,n){if(!(this.file.size>_+n)){let t=new Uint8Array(Number(_+n));t.set(this.file.data,0),this.file.data=t}return 0}fd_fdstat_get(){return{ret:0,fdstat:new Mn(Fn,0)}}fd_filestat_set_size(_){if(this.file.size>_)this.file.data=new Uint8Array(this.file.data.buffer.slice(0,Number(_)));else{let n=new Uint8Array(Number(_));n.set(this.file.data,0),this.file.data=n}return 0}fd_read(_){let n=this.file.data.slice(Number(this.file_pos),Number(this.file_pos+BigInt(_)));return this.file_pos+=BigInt(n.length),{ret:0,data:n}}fd_pread(_,n){return{ret:0,data:this.file.data.slice(Number(n),Number(n+BigInt(_)))}}fd_seek(_,n){let t;switch(n){case St:t=_;break;case It:t=this.file_pos+_;break;case Pe:t=BigInt(this.file.data.byteLength)+_;break;default:return{ret:28,offset:0n}}return t<0?{ret:28,offset:0n}:(this.file_pos=t,{ret:0,offset:this.file_pos})}fd_tell(){return{ret:0,offset:this.file_pos}}fd_write(_){if(this.file.readonly)return{ret:8,nwritten:0};if(this.file_pos+BigInt(_.byteLength)>this.file.size){let n=this.file.data;this.file.data=new Uint8Array(Number(this.file_pos+BigInt(_.byteLength))),this.file.data.set(n)}return this.file.data.set(_,Number(this.file_pos)),this.file_pos+=BigInt(_.byteLength),{ret:0,nwritten:_.byteLength}}fd_pwrite(_,n){if(this.file.readonly)return{ret:8,nwritten:0};if(n+BigInt(_.byteLength)>this.file.size){let t=this.file.data;this.file.data=new Uint8Array(Number(n+BigInt(_.byteLength))),this.file.data.set(t)}return this.file.data.set(_,Number(n)),{ret:0,nwritten:_.byteLength}}fd_filestat_get(){return{ret:0,filestat:this.file.stat()}}constructor(_){super(),this.file_pos=0n,this.file=_}},Ge=class extends Z_{fd_seek(_,n){return{ret:8,offset:0n}}fd_tell(){return{ret:8,offset:0n}}fd_allocate(_,n){return 8}fd_fdstat_get(){return{ret:0,fdstat:new Mn(C_,0)}}fd_readdir_single(_){if(x_.enabled&&(x_.log("readdir_single",_),x_.log(_,this.dir.contents.keys())),_==0n)return{ret:0,dirent:new Cn(1n,this.dir.ino,".",C_)};if(_==1n)return{ret:0,dirent:new Cn(2n,this.dir.parent_ino(),"..",C_)};if(_>=BigInt(this.dir.contents.size)+2n)return{ret:0,dirent:null};let[n,t]=Array.from(this.dir.contents.entries())[Number(_-2n)];return{ret:0,dirent:new Cn(_+1n,t.ino,n,t.stat().filetype)}}path_filestat_get(_,n){let{ret:t,path:a}=xn.from(n);if(a==null)return{ret:t,filestat:null};let{ret:i,entry:r}=this.dir.get_entry_for_path(a);return r==null?{ret:i,filestat:null}:{ret:0,filestat:r.stat()}}path_lookup(_,n){let{ret:t,path:a}=xn.from(_);if(a==null)return{ret:t,inode_obj:null};let{ret:i,entry:r}=this.dir.get_entry_for_path(a);return r==null?{ret:i,inode_obj:null}:{ret:0,inode_obj:r}}path_open(_,n,t,a,i,r){let{ret:s,path:o}=xn.from(n);if(o==null)return{ret:s,fd_obj:null};let{ret:l,entry:m}=this.dir.get_entry_for_path(o);if(m==null){if(l!=44)return{ret:l,fd_obj:null};if((t&Ue)==Ue){let{ret:d,entry:u}=this.dir.create_entry_for_path(n,(t&On)==On);if(u==null)return{ret:d,fd_obj:null};m=u}else return{ret:44,fd_obj:null}}else if((t&Rt)==Rt)return{ret:20,fd_obj:null};return(t&On)==On&&m.stat().filetype!==C_?{ret:54,fd_obj:null}:m.path_open(t,a,r)}path_create_directory(_){return this.path_open(0,_,Ue|On,0n,0n,0).ret}path_link(_,n,t){let{ret:a,path:i}=xn.from(_);if(i==null)return a;if(i.is_dir)return 44;let{ret:r,parent_entry:s,filename:o,entry:l}=this.dir.get_parent_dir_and_entry_for_path(i,!0);if(s==null||o==null)return r;if(l!=null){let m=n.stat().filetype==C_,d=l.stat().filetype==C_;if(m&&d)if(t&&l instanceof _n){if(l.contents.size!=0)return 55}else return 20;else{if(m&&!d)return 54;if(!m&&d)return 31;if(!(n.stat().filetype==Fn&&l.stat().filetype==Fn))return 20}}return!t&&n.stat().filetype==C_?63:(s.contents.set(o,n),0)}path_unlink(_){let{ret:n,path:t}=xn.from(_);if(t==null)return{ret:n,inode_obj:null};let{ret:a,parent_entry:i,filename:r,entry:s}=this.dir.get_parent_dir_and_entry_for_path(t,!0);return i==null||r==null?{ret:a,inode_obj:null}:s==null?{ret:44,inode_obj:null}:(i.contents.delete(r),{ret:0,inode_obj:s})}path_unlink_file(_){let{ret:n,path:t}=xn.from(_);if(t==null)return n;let{ret:a,parent_entry:i,filename:r,entry:s}=this.dir.get_parent_dir_and_entry_for_path(t,!1);return i==null||r==null||s==null?a:s.stat().filetype===C_?31:(i.contents.delete(r),0)}path_remove_directory(_){let{ret:n,path:t}=xn.from(_);if(t==null)return n;let{ret:a,parent_entry:i,filename:r,entry:s}=this.dir.get_parent_dir_and_entry_for_path(t,!1);return i==null||r==null||s==null?a:!(s instanceof _n)||s.stat().filetype!==C_?54:s.contents.size!==0?55:i.contents.delete(r)?0:44}fd_filestat_get(){return{ret:0,filestat:this.dir.stat()}}fd_filestat_set_size(_){return 8}fd_read(_){return{ret:8,data:new Uint8Array}}fd_pread(_,n){return{ret:8,data:new Uint8Array}}fd_write(_){return{ret:8,nwritten:0}}fd_pwrite(_,n){return{ret:8,nwritten:0}}constructor(_){super(),this.dir=_}},oe=class extends Ge{fd_prestat_get(){return{ret:0,prestat:Me.dir(this.prestat_name)}}constructor(_,n){super(new _n(n)),this.prestat_name=_}},le=class extends B_{path_open(_,n,t){if(this.readonly&&(n&BigInt(64))==BigInt(64))return{ret:63,fd_obj:null};if((_&ke)==ke){if(this.readonly)return{ret:63,fd_obj:null};this.data=new Uint8Array([])}let a=new Lt(this);return t&Nt&&a.fd_seek(0n,Pe),{ret:0,fd_obj:a}}get size(){return BigInt(this.data.byteLength)}stat(){return new Dn(this.ino,Fn,this.size)}constructor(_,n){super(),this.data=new Uint8Array(_),this.readonly=!!n?.readonly}},xn=class Zr{static from(_){let n=new Zr;if(n.is_dir=_.endsWith("/"),_.startsWith("/"))return{ret:76,path:null};if(_.includes("\0"))return{ret:28,path:null};for(let t of _.split("/"))if(!(t===""||t===".")){if(t===".."){if(n.parts.pop()==null)return{ret:76,path:null};continue}n.parts.push(t)}return{ret:0,path:n}}to_path_string(){let _=this.parts.join("/");return this.is_dir&&(_+="/"),_}constructor(){this.parts=[],this.is_dir=!1}},_n=class e extends B_{parent_ino(){return this.parent==null?B_.root_ino():this.parent.ino}path_open(_,n,t){return{ret:0,fd_obj:new Ge(this)}}stat(){return new Dn(this.ino,C_,0n)}get_entry_for_path(_){let n=this;for(let t of _.parts){if(!(n instanceof e))return{ret:54,entry:null};let a=n.contents.get(t);if(a!==void 0)n=a;else return x_.log(t),{ret:44,entry:null}}return _.is_dir&&n.stat().filetype!=C_?{ret:54,entry:null}:{ret:0,entry:n}}get_parent_dir_and_entry_for_path(_,n){let t=_.parts.pop();if(t===void 0)return{ret:28,parent_entry:null,filename:null,entry:null};let{ret:a,entry:i}=this.get_entry_for_path(_);if(i==null)return{ret:a,parent_entry:null,filename:null,entry:null};if(!(i instanceof e))return{ret:54,parent_entry:null,filename:null,entry:null};let r=i.contents.get(t);return r===void 0?n?{ret:0,parent_entry:i,filename:t,entry:null}:{ret:44,parent_entry:null,filename:null,entry:null}:_.is_dir&&r.stat().filetype!=C_?{ret:54,parent_entry:null,filename:null,entry:null}:{ret:0,parent_entry:i,filename:t,entry:r}}create_entry_for_path(_,n){let{ret:t,path:a}=xn.from(_);if(a==null)return{ret:t,entry:null};let{ret:i,parent_entry:r,filename:s,entry:o}=this.get_parent_dir_and_entry_for_path(a,!0);if(r==null||s==null)return{ret:i,entry:null};if(o!=null)return{ret:20,entry:null};x_.log("create",a);let l;return n?l=new e(new Map):l=new le(new ArrayBuffer(0)),r.contents.set(s,l),o=l,{ret:0,entry:o}}constructor(_){super(),this.parent=null,_ instanceof Array?this.contents=new Map(_):this.contents=_;for(let n of this.contents.values())n instanceof e&&(n.parent=this)}};function Bd(e){let _=e.replace(/\\/g,"/"),n=_.startsWith("/")?_:`/${_}`,t=[];for(let a of n.split("/"))if(!(!a||a===".")){if(a==="..")throw new Error(`wasm-clang does not allow guest path traversal: ${e}`);t.push(a)}return`/${t.join("/")}`}function Wd(e){return typeof e=="string"?new TextEncoder().encode(e):e instanceof Uint8Array?new Uint8Array(e):new Uint8Array(e)}var Ct=class extends Z_{capture;reserve;ino=B_.issue_ino();decoder=new TextDecoder("utf-8",{ignoreBOM:!0});chunks=[];output;constructor(_,n=!0,t){super(),this.capture=n,this.reserve=t,this.output=_}fd_filestat_get(){return{ret:d_.ERRNO_SUCCESS,filestat:new d_.Filestat(this.ino,d_.FILETYPE_CHARACTER_DEVICE,0n)}}fd_fdstat_get(){let _=new d_.Fdstat(d_.FILETYPE_CHARACTER_DEVICE,0);return _.fs_rights_base=BigInt(d_.RIGHTS_FD_WRITE),{ret:d_.ERRNO_SUCCESS,fdstat:_}}fd_write(_){this.reserve?.(_.byteLength);let n=this.decoder.decode(_,{stream:!0});return this.capture&&n&&this.chunks.push(n),this.output?.(n),{ret:d_.ERRNO_SUCCESS,nwritten:_.byteLength}}getText(){let _=this.decoder.decode();return _&&(this.capture&&this.chunks.push(_),this.output?.(_)),this.chunks.join("")}},Mt=class extends Z_{ino=B_.issue_ino();source;constructor(_){super(),this.source=_}fd_filestat_get(){return{ret:d_.ERRNO_SUCCESS,filestat:new d_.Filestat(this.ino,d_.FILETYPE_CHARACTER_DEVICE,0n)}}fd_fdstat_get(){let _=new d_.Fdstat(d_.FILETYPE_CHARACTER_DEVICE,0);return _.fs_rights_base=BigInt(d_.RIGHTS_FD_READ),{ret:d_.ERRNO_SUCCESS,fdstat:_}}fd_read(_){let n=this.source.read(_,!1);return{ret:d_.ERRNO_SUCCESS,data:n}}},Di=class e extends Map{owner;constructor(_){super(),this.owner=_}set(_,n){if(n instanceof _n&&(n.parent_ino=()=>this.owner.ino,!(n.contents instanceof e))){let t=new e(n);for(let[a,i]of n.contents)t.set(a,i);n.contents=t}return super.set(_,n)}};function _s(e={}){let _=(e.files||[]).map(f=>({...f,path:Bd(f.path)})),n=new Set;for(let f of _){if(f.path==="/")throw new un("invalid-path","A guest file cannot replace the root directory");if(f.path==="/tmp")throw new un("path-prefix-collision","Guest file /tmp conflicts with the preopened temporary directory",{path:f.path});if(n.has(f.path))throw new un("duplicate-path",`Duplicate guest file path: ${f.path}`,{path:f.path});n.add(f.path)}for(let f of _){let p=f.path.slice(1).split("/");for(let c=1;c<p.length;c++){let b=`/${p.slice(0,c).join("/")}`;if(n.has(b))throw new un("path-prefix-collision",`Guest file ${b} conflicts with descendant ${f.path}`,{path:f.path})}}let t=new oe("/",new Map),a=t.dir;a.contents=new Di(a);let i=new oe("/tmp",new Map);a.contents.set("tmp",i.dir);for(let f of _){let p=f.path.slice(1).split("/"),c=a;for(let b of p.slice(0,-1)){let v=c.contents.get(b);if(v instanceof _n){c=v;continue}let y=new _n(new Map);c.contents.set(b,y),c=y}c.contents.set(p.at(-1),new le(Wd(f.contents)))}let r=new cn(e.stdin),s=e.maxOutputBytes;if(s!==void 0&&(!Number.isSafeInteger(s)||s<0))throw new S_("Invalid Clang output byte limit");let o=0,l=f=>{if(o+=f,s!==void 0&&o>s)throw new ce(`Program output exceeded ${s} bytes`,{limit:s,actual:o})},m=new Ct(e.stdout,e.captureOutput,l),d=new Ct(e.stderr,e.captureOutput,l),u=new Map([["PWD","/"]]);for(let[f,p]of Object.entries(e.env||{}))u.set(f,p);return{args:[e.programName||"main.wasm",...e.args||[]],envEntries:Array.from(u.entries()).map(([f,p])=>`${f}=${p}`),rootDirectory:a,stdout:m,stderr:d,fds:[new Mt(r),m,d,i,t]}}async function Fi(e,_={}){if(e.target!=="wasm32-wasi"||e.format!=="wasi-core-wasm")throw new Error("wasm-clang currently executes only wasm32-wasi preview1 core wasm artifacts.");let n=_s({..._,programName:_.programName||e.fileName}),t=new Mi(n.args,n.envEntries,n.fds,{debug:!1});Object.assign(t.wasiImport,fe(()=>t.inst.exports.memory.buffer,n.args,n.envEntries));let a=ee(_.maxWasmMemoryBytes),i=e.wasm;if(a!==void 0||!i){let b=e.bytes,v=b instanceof Uint8Array?b:new Uint8Array(b),y=i&&$i(i,v),E=y??Uint8Array.from(v);a!==void 0&&Hr(E,a),(!i||!y)&&(i=await WebAssembly.compile(E))}if(a!==void 0&&WebAssembly.Module.imports(i).some(b=>b.kind==="memory"))throw new S_("Clang memory limits do not support imported memory");let r={current:null},s=typeof _.extraImports=="function"?await _.extraImports({host:n,module:i,instance:r}):_.extraImports||{},o=n.fds[0],l=de(i),m=o instanceof Mt&&_.stdin?o:void 0,d=l||m?me():void 0,u=d&&m?Pt(d,t,m,m.source):{...t.wasiImport};d&&l&&(u.poll_oneoff=new d.Suspending(pe(()=>t.inst.exports.memory.buffer,t.wasiImport.poll_oneoff,_.signal)));let f=await WebAssembly.instantiate(i,{...s,wasi_unstable:u,wasi_snapshot_preview1:u});r.current=f;let p=f,c=0;if(d){t.inst=p;try{await d.promising(p.exports._start)()}catch(b){if(!(b instanceof Pn))throw b;c=b.code}}else c=t.start(p);return{exitCode:c,stdout:n.stdout.getText(),stderr:n.stderr.getText()}}var ns={manifestVersion:1,version:"llvmorg-22.1.8",defaultTarget:"wasm32-wasi",compiler:{memfs:{asset:"bin/memfs.wasm.gz",argv0:"memfs"},clang:{asset:"bin/clang.wasm.gz",argv0:"clang"},lld:{asset:"bin/lld.wasm.gz",argv0:"wasm-ld"},sysroot:{asset:"bin/sysroot.tar.gz"},provenance:{name:"clang",version:"22.1.8",revision:"ca7933e47d3a3451d81e72ac174dcb5aa28b59d1"},resourceDir:"/lib/clang/22",compilerRuntimeLibDir:"lib/clang/22/lib/wasi"},clangd:{js:"clangd/clangd.js",wasm:"clangd/clangd.wasm.gz"},targets:{"wasm32-wasi":{artifactFormat:"wasi-core-wasm",execution:{kind:"wasi-preview1"}}}};var Xd=/\u001b\[[0-9;]*[A-Za-z]/g,Vd=e=>String(e??"").replace(Xd,""),$d=/^\s*>|^\s*done\.?\s*$/,Oi=e=>Vd(e).split(/\r?\n/).map(_=>_.replace(/\s+$/,"")).filter(_=>_&&!$d.test(_));var es=e=>{if(e==null||e.length===0)return()=>null;let _=!1;return()=>_?null:(_=!0,e)};typeof globalThis.SharedArrayBuffer>"u"&&(globalThis.SharedArrayBuffer=class{});var Ui=128*1024*1024,ki=65536,He,Be="",Dt;function Pi(e,_=1){return{exitCode:_,stdout:"",stderr:e.slice(0,ki)}}function ts(e){let _=String(e?.message||e);return/output exceeded/i.test(_)?"\u8F93\u51FA\u8D85\u8FC7 64 KiB\uFF0C\u8BF7\u68C0\u67E5\u8F93\u51FA\u6B21\u6570\u548C\u5FAA\u73AF\u7684\u7ED3\u675F\u6761\u4EF6\u3002":/out of bounds/i.test(_)?`\u8BBF\u95EE\u8D8A\u754C\uFF0C\u8BF7\u68C0\u67E5\u6570\u7EC4\u4E0B\u6807\u3001\u6307\u9488\u548C\u5C40\u90E8\u6570\u7EC4\u5927\u5C0F\u3002
`+_:/maximum call stack|stack overflow/i.test(_)?`\u8C03\u7528\u6808\u6EA2\u51FA\uFF0C\u8BF7\u68C0\u67E5\u9012\u5F52\u51FA\u53E3\u6216\u9012\u5F52\u6DF1\u5EA6\u3002
`+_:/divide by zero/i.test(_)?`\u6574\u6570\u9664\u4EE5\u96F6\uFF0C\u8BF7\u68C0\u67E5\u9664\u6570\u3002
`+_:_}async function jd(e){if(He||(He=new te({runtimeBaseUrl:new URL("./",location.href),manifest:ns,maxAssetBytes:Ui,stdin:()=>"",progress:()=>{},stdout:n=>{Be.length<ki&&(Be+=n)},fetchImpl:async n=>{let t=new URL(n.url||n).pathname.split("/").pop();if(!["clang.wasm.gz","lld.wasm.gz","memfs.wasm.gz","sysroot.tar.gz"].includes(t))throw Error("\u672A\u8BC6\u522B\u7684\u7F16\u8BD1\u5668\u6587\u4EF6 "+t);let a=await fetch(new URL(t+".bin",location.href),{mode:"same-origin",credentials:"omit",redirect:"error"});if(!a.ok)throw Error("\u7F16\u8BD1\u5668\u6587\u4EF6\u52A0\u8F7D\u5931\u8D25 "+t+" (HTTP "+a.status+")");return new Response(a.body,{headers:a.headers})}}),await He.ready,He.log=!0),Be="",Dt&&Dt.source===e)return Dt;let _=await He.compileArtifact(e,{language:"C",fileName:"main.c",maxWasmMemoryBytes:Ui,compileArgs:["-fgnuc-version=4.2.1","-std=c11","-Wall","-Wextra"]});return Dt={source:e,artifact:_,remarks:Oi(Be).join(`
`)}}globalThis.onmessage=async({data:{source:e,inputs:_}})=>{try{let{artifact:n,remarks:t}=await jd(e);for(let a of _){postMessage({started:!0});try{let{stdout:i,stderr:r,exitCode:s}=await Fi(n,{stdin:es(a),maxOutputBytes:ki,maxWasmMemoryBytes:Ui});postMessage({result:{stdout:i,stderr:[t,r].filter(Boolean).join(`
`),exitCode:s??1}})}catch(i){postMessage({result:Pi("\u8FD0\u884C\u51FA\u9519\u3002"+ts(i),2)})}}postMessage({finished:!0})}catch(n){let t=Oi(Be).join(`
`)||ts(n);if(/\berror:/i.test(t)){for(let a of _)postMessage({result:Pi(t,1)});postMessage({finished:!0})}else postMessage({error:Pi(t,1)})}};})();
