const Lab = (function engine(){
 const T=new Uint8Array(65536),I=new Uint8Array(256);
 for(let a=0;a<256;a++)for(let b=0;b<256;b++){let x=a,y=b,c=0;while(y){if(y&1)c^=x;y>>>=1;x<<=1;if(x&256)x^=285}T[(a<<8)|b]=c;if(c===1)I[a]=b}
 const mul=(a,b)=>T[(a<<8)|b],div=(a,b)=>{if(!b)throw Error("Zero divisor");return mul(a,I[b])},eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]),rng=s=>{let x=s>>>0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return x>>>0}};
 function solve(A,b){let m=A.map((r,i)=>[...r,b[i]]),n=b.length;for(let j=0;j<n;j++){let p=m.findIndex((r,i)=>i>=j&&r[j]);if(p<0)throw Error("Singular");[m[j],m[p]]=[m[p],m[j]];let d=m[j][j];m[j]=m[j].map(v=>div(v,d));for(let i=0;i<n;i++)if(i!==j){let f=m[i][j];m[i]=m[i].map((v,k)=>v^mul(f,m[j][k]))}}return m.map(r=>r[n])}
 function code(n,groups,k){if(n>255||groups.length!==8*k)throw Error("Unsupported layout");let V=Array.from({length:n},(_,i)=>{let v=[1];for(let j=1;j<k;j++)v.push(mul(v[j-1],i+1));return v}),w=Array(n).fill(1);
 groups.forEach((g,j)=>{let t=Array(k).fill(0);t[j>>3]=1<<(j%8);let A=Array.from({length:k},(_,h)=>g.slice(0,k).map(i=>mul(128,V[i][h]))),tail=Array(k).fill(0);for(const i of g.slice(k+1))for(let h=0;h<k;h++)tail[h]^=mul(128,V[i][h]);let found=false;for(let f=1;f<=255;f++){let b=t.map((x,h)=>x^tail[h]^mul(128,mul(f,V[g[k]][h]))),u=solve(A,b);if(u.every(Boolean)){u.forEach((v,l)=>w[g[l]]=v);w[g[k]]=f;found=true;break}}if(!found)throw Error("Layout failure")});
 let H=V.map((v,i)=>v.map(x=>mul(x,w[i])));
 function syndrome(a){let s=Array(k).fill(0);for(let i=0;i<n;i++)for(let j=0;j<k;j++)s[j]^=mul(a[i],H[i][j]);return s}
 function gauge(a,flips){let b=a.slice();for(const j of flips)for(const i of groups[j])b[i]^=128;return b}
 function encode(a){let s=syndrome(a),flips=groups.map((_,j)=>j).filter(j=>s[j>>3]&(1<<(j%8))),words=gauge(a,flips);if(syndrome(words).some(Boolean))throw Error("Encoding failure");return {words,flips}}
 function decode(a,target=Array(k).fill(0)){let s=syndrome(a).map((v,j)=>v^target[j]),errors=[];if(!s.some(Boolean))return {status:"clean",words:a.slice(),errors};if(s[0]){let x=div(s[1],s[0]),i=x-1;if(i>=0&&i<n&&V[i].every((v,j)=>mul(v,s[0])===s[j]))errors=[[i,div(s[0],w[i])]]}
 if(!errors.length&&k===5){let det=mul(s[1],s[1])^mul(s[0],s[2]);if(det){let a1=div(mul(s[2],s[1])^mul(s[0],s[3]),det),b1=div(mul(s[1],s[3])^mul(s[2],s[2]),det),roots=[];for(let x=1;x<=n;x++)if(mul(x,x)===(mul(a1,x)^b1))roots.push(x);if(roots.length===2){let [x,y]=roots,p=div(s[1]^mul(s[0],y),x^y),q=s[0]^p;if(p&&q)errors=[[x-1,div(p,w[x-1])],[y-1,div(q,w[y-1])]]}}}
 if(!errors.length)return {status:"rejected",errors:[]};let b=a.slice();for(const [i,e] of errors)b[i]^=e;if(!eq(syndrome(b),target))return {status:"rejected",errors:[]};return {status:"corrected",words:b,errors}}
 const certify=()=>w.every(Boolean)&&groups.every((g,j)=>{let a=Array(n).fill(0);for(const i of g)a[i]=128;return syndrome(a).every((v,h)=>v===(h===(j>>3)?1<<(j%8):0))});
 return {n,k,w,groups,syndrome,gauge,encode,decode,certify}
 }
 function model(k){if(![3,5].includes(k))throw Error("Choose 3 or 5 checks");let h=k*8,d=k===3?4:5,size=d+1,n=h*size,groups=Array.from({length:h},(_,j)=>Array.from({length:size},(_,l)=>j*size+l));return {h,d,size,n,C:code(n,groups,k)}}
 const weights=(n,r)=>Array.from({length:n},()=>((r()&1)?128:0)|(1+r()%31)),real=x=>(x&128?-1:1)*(x&127)/16;
 function predict(a,M,x){let y=0;for(let j=0;j<M.h;j++){let z=0;for(let l=0;l<M.d;l++)z+=real(a[j*M.size+l])*x[l];y+=real(a[j*M.size+M.d])*Math.tanh(z)}return y/M.h}
 function faults(n,c,r,pattern,mask){let idx=[],start=r()%n;if(pattern==="burst")idx=Array.from({length:c},(_,j)=>(start+j)%n);else{let s=new Set();while(s.size<c)s.add(r()%n);idx=[...s]}return idx.map(i=>[i,mask||1+r()%255])}
 function apply(a,e){let b=a.slice();for(const [i,x] of e)b[i]^=x;return b}
 function experiment(cfg){let M=model(cfg.k),C=M.C,r=rng(cfg.seed),raw=weights(M.n,r),enc=C.encode(raw),target=C.syndrome(raw),rows=[];for(let j=0;j<cfg.trials;j++){let x=Array.from({length:M.d},()=>((r()%201)-100)/100),f=faults(M.n,cfg.count,r,cfg.pattern,cfg.mask),c=apply(enc.words,f),u=apply(raw,f),D=C.decode(c),B=C.decode(u,target),ref=predict(raw,M,x);
 rows.push({trial:j+1,input:x,faults:f,embeddedStatus:D.status,embeddedExact:!!D.words&&eq(D.words,enc.words),externalStatus:B.status,externalExact:!!B.words&&eq(B.words,raw),encodingDrift:Math.abs(predict(enc.words,M,x)-ref),unprotectedDrift:Math.abs(predict(u,M,x)-ref),corruptedDrift:Math.abs(predict(c,M,x)-ref),decodedDrift:D.words?Math.abs(predict(D.words,M,x)-ref):null,syndrome:C.syndrome(c),decodedErrors:D.errors})}return {config:cfg,model:{inputs:M.d,hidden:M.h,words:M.n,checks:cfg.k,correction:(cfg.k-1)/2,certificate:C.certify()},publicMultipliers:C.w,raw,encoded:enc.words,flips:enc.flips,externalReference:target,rows}}
 function train(cfg){let M=model(3),n=M.n,C=code(2*n+2,M.C.groups.map(g=>[...g,...g.map(i=>i+n)]),3),r=rng(cfg.seed),raw=[...weights(n,r),...Array(n+2).fill(0)],enc=C.encode(raw),state=enc.words,g=new Set(enc.flips),base=raw.slice(),rows=[];
 const sint=x=>(x&128?-1:1)*(x&127),quant=(x,old)=>{let m=Math.min(127,Math.floor(Math.abs(x)+.5));return m?m|(x<0?128:0):old&128};
 function sample(){let x=Array.from({length:4},()=>((r()%201)-100)/100);return {x,y:.7*x[0]-.3*x[1]+.2*x[2]*x[3]}}
 let batches=Array.from({length:cfg.steps},sample),held=Array.from({length:32},sample);
 function loss(a){return held.reduce((s,b)=>s+(predict(a,M,b.x)-b.y)**2/2,0)/held.length}
 function step(a,b){let err=predict(a,M,b.x)-b.y,next=a.slice();for(let j=0;j<M.h;j++){let off=j*M.size,z=0;for(let l=0;l<M.d;l++)z+=real(a[off+l])*b.x[l];let h=Math.tanh(z),go=err*h/M.h,gi=err*real(a[off+M.d])*(1-h*h)/M.h;for(let l=0;l<M.size;l++){let i=off+l,grad=l===M.d?go:gi*b.x[l],m=quant(.8*sint(a[n+i])+128*grad,a[n+i]);next[n+i]=m;next[i]=quant(sint(a[i])-sint(m)/8,a[i])}}let c=((a[2*n]|(a[2*n+1]<<8))+1)&65535;next[2*n]=c&255;next[2*n+1]=c>>8;return next}
 const initialLoss=loss(base);let stopped=false;for(let t=0;t<cfg.steps;t++){let f=[];if(cfg.every&&((t+1)%cfg.every===0)){let i=cfg.domain==="weight"?r()%n:cfg.domain==="momentum"?n+r()%n:cfg.domain==="counter"?2*n+r()%2:r()%(2*n+2);f=[[i,1+r()%255]]}
 let D=C.decode(apply(state,f));if(!D.words){stopped=true;break}let recovered=eq(D.words,state);base=step(base,batches[t]);let candidate=step(D.words,batches[t]),e=C.encode(candidate);for(const j of e.flips){if(g.has(j))g.delete(j);else g.add(j)}state=e.words;let canonical=C.gauge(state,[...g]);rows.push({step:t+1,faults:f,status:D.status,exactRecovery:recovered,canonicalExact:eq(canonical,base),ordinaryLoss:loss(base),protectedLoss:loss(state),syndrome:C.syndrome(state),gauge:[...g]})}
 return {config:cfg,words:2*n+2,certificate:C.certify(),initialLoss,rows,stopped,baselineFinal:base,protectedFinal:state,publicMultipliers:C.w}
 }
 return {model,experiment,train}
})();
if(typeof module!=="undefined") module.exports=Lab;
