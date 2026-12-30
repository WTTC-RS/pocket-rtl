import init,{set_hook,revision,build,format,simulate} from './vendor/veryl_wasm.js';
const utf8=new TextEncoder(), dec=new TextDecoder();
function report(r,wave=false){let diagnostics;try{diagnostics=JSON.parse(r.diagnostics())}catch{diagnostics=[]}return {err:r.err(),text:(wave?r.console():r.content()).replace(/\x1b\]8;;[^\x1b]*\x1b\\/g,''),diagnostics,wave:wave?r.vcd():'',top:wave?r.top_module():''}}
function single(fn,src,wave=false){const r=fn(src);try{return report(r,wave)}finally{r.free()}}
self.onmessage=async ({data:{cmd,files,active}})=>{
 try{
  self.postMessage({phase:'エンジン読込み中'});await init();set_hook();self.postMessage({phase:cmd==='sim'?'テストベンチ実行中':cmd==='fmt'?'整形中':'ビルド中'});const rev=revision();
  const names=cmd==='fmt'?[active]:Object.keys(files);let bytes=0,src='';const map=[];
  for(const f of names){const t=files[f];const u=utf8.encode(t);if(map.length){src+='\n\n';bytes+=2}map.push({f,t,u,start:bytes});src+=t;bytes+=u.length}
  let res=single(cmd==='sim'?simulate:cmd==='fmt'?format:build,src,cmd==='sim');
  res.diagnostics=res.diagnostics.map(d=>{const m=map.findLast?.(p=>p.start<=d.from)||[...map].reverse().find(p=>p.start<=d.from)||map[0];const off=b=>dec.decode(m.u.subarray(0,Math.max(0,b-m.start))).length;return {...d,file:m.f,from:off(d.from),to:off(d.to),line:m.t.slice(0,off(d.from)).split('\n').length}});
  self.postMessage({done:true,rev,...res});
 }catch(e){self.postMessage({done:true,err:true,text:'エンジンエラー: '+String(e),diagnostics:[],wave:''})}
};
