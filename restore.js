async function restoreShiv(load,progress=()=>{},verify=true) {
  const digest=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
  const manifest=JSON.parse(new TextDecoder().decode(await load('manifest.json')));
  const dst=new Uint8Array(manifest.size);
  const total=manifest.files.reduce((n,f)=>n+f.size,0);
  let done=0;
  for(const f of manifest.files) {
    const src=await load(f.name);
    if(src.length!==f.size || (verify && await digest(src)!==f.sha)) throw Error('Invalid '+f.name);
    const data=f.codec==='raw'?src:new Uint8Array(await new Response(new Blob([src]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    if(data.length!==f.unpacked) throw Error('Length mismatch '+f.name);
    let p=0;
    for(const [start,len,u,c,step] of f.ops){
      if(!u){dst.set(data.subarray(p,p+len),start);p+=len;continue}
      const stride=u*c;
      for(let k=0;k<stride;k++) for(let i=start+k;i<start+len;i+=stride)dst[i]=data[p++];
      if(step){
        const buf=u===2?new Uint16Array(dst.buffer,start,len/u):new Uint32Array(dst.buffer,start,len/u);
        const d=step*c;
        for(let i=d;i<buf.length;i++)buf[i]+=buf[i-d];
      }
    }
    if(p!==data.length)throw Error('Bad offset '+f.name);
    done+=src.length;progress(done,total);
  }
  for(const [start,len,from] of manifest.copies)dst.copyWithin(start,from,from+len);
  return dst.buffer;
}
if(typeof module!=='undefined')module.exports=restoreShiv;
else {
  let pending;
  window.__package11=()=>pending??=restoreShiv(async file=>{
    const r=await fetch(new URL(file,location.href));
    if(!r.ok)throw Error(file+' '+r.status);
    return new Uint8Array(await r.arrayBuffer());
  },(n,total)=>{
    const el=document.querySelector('#waitLive p');
    if(el)el.textContent='正在加载完整精度模型  '+Math.floor(n*100/total)+'%';
  },!!globalThis.crypto?.subtle);
}
