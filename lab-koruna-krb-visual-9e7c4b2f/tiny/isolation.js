(()=>{const pre='visual-tiny:', proto=Storage.prototype;
const g=proto.getItem,s=proto.setItem,r=proto.removeItem,k=proto.key;
const mine=x=>typeof x==='string'&&(x.startsWith('kk')||x.startsWith('koruna-krb'));
const map=x=>mine(x)?pre+x:x;
proto.getItem=function(x){return g.call(this,map(String(x)))};
proto.setItem=function(x,y){return s.call(this,map(String(x)),y)};
proto.removeItem=function(x){return r.call(this,map(String(x)))};
proto.key=function(i){const x=k.call(this,i);return x&&x.startsWith(pre)?x.slice(pre.length):mine(x)?null:x};
try{localStorage.setItem('koruna-krb-analytics-consent','no')}catch(e){}
})();