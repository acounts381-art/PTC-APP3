/* App ke liye: database (phone me save) aur file download (share) */
(function(){
  function B64(buf){var b=new Uint8Array(buf),s="";for(var i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s)}
  var db={doc:function(path){var key="ptcdb:"+path;return{
    get:function(){return Promise.resolve().then(function(){var v=null;try{v=localStorage.getItem(key)}catch(e){}
      return{exists:v!==null,data:function(){try{return JSON.parse(v)}catch(e){return null}}}})},
    set:function(o){return Promise.resolve().then(function(){try{localStorage.setItem(key,JSON.stringify(o))}catch(e){}})}}}};
  var dl={save:function(o){
    var d=o.data;if(d&&d.buffer&&!(d instanceof ArrayBuffer))d=d.buffer;
    var P=window.Capacitor&&window.Capacitor.Plugins;
    if(P&&P.Filesystem&&P.Share){
      return P.Filesystem.writeFile({path:o.filename,data:B64(d),directory:"CACHE"}).then(function(r){return P.Share.share({title:o.filename,url:r.uri})});
    }
    var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([d]));a.download=o.filename;document.body.appendChild(a);a.click();a.remove();return Promise.resolve();
  }};
  window.claude=window.claude||{};
  window.claude.use=function(n){return Promise.resolve(n=="db"?db:n=="downloads"?dl:null)};
})();
