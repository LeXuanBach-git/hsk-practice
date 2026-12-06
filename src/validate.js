// usage: node validate.js <file> <level 3|4>
// Loads a set file (pushes into EXS[level]) and checks structure, counts, answers and duplicates against all other data files.
var fs=require('fs'),path=require('path');
var file=process.argv[2],lvl=+process.argv[3];
var COUNT={3:{L:30,R:30,W:10,S:15},4:{L:32,R:32,W:6,S:15}};
function load(f){global.window=global;global.EXS={3:[],4:[]};global.EXD={};try{delete require.cache[require.resolve(f)]}catch(e){}require(f);return{exs:global.EXS,exd:global.EXD}}
var errs=[];
function err(m){errs.push(m)}
var r=load(path.resolve(file));
var set=r.exs[lvl]&&r.exs[lvl][0];
if(!set){console.log('FAIL: no set pushed to EXS['+lvl+']');process.exit(1)}
['L','R','W','S'].forEach(function(k){
  var parts=set[k];if(!Array.isArray(parts)||!parts.length){err('missing section '+k);return}
  var n=0;
  parts.forEach(function(p,pi){
    if(!p.t||!p.d)err(k+' part '+pi+' needs t and d');
    (p.items||[]).forEach(function(it){
      n++;var id=k+n;
      if(!it.vi)err(id+' missing vi');if(!it.why)err(id+' missing why');
      if(it.t==='mc'){
        if(!Array.isArray(it.opts)||it.opts.length<2)err(id+' bad opts');
        else{if(!(Number.isInteger(it.a)&&it.a>=0&&it.a<it.opts.length))err(id+' bad a');
          if(new Set(it.opts).size!==it.opts.length)err(id+' duplicate options');
          if(it.tf&&(it.opts[0]!=='Đúng'||it.opts[1]!=='Sai'))err(id+' tf opts must be Đúng/Sai')}
        if(k==='L'&&!it.say)err(id+' listening needs say');
        if(k!=='L'&&it.say)err(id+' only listening may have say');
        if(!it.q&&!it.say)err(id+' needs q');
      }else if(it.t==='order'){
        if(!Array.isArray(it.words)||it.words.length<3)err(id+' bad words');
        else if(!Array.isArray(it.a)||!it.a.length)err(id+' bad a');
        else it.a.forEach(function(s){var norm=function(x){return x.replace(/[。，、？！,.?!\s]/g,'').split('').sort().join('')};if(norm(s)!==norm(it.words.join('')))err(id+' answer chars do not match words: '+s)});
      }else if(it.t==='fill'){
        if((it.q.match(/\{\}/g)||[]).length!==1)err(id+' fill needs exactly one {}');
        if(!it.a||it.a.length!==1)err(id+' fill answer must be one character');
      }else if(it.t==='write'){
        if(!it.q||!it.model)err(id+' write needs q and model');
        if(it.long&&(!it.min||(it.model.match(/[一-鿿]/g)||[]).length<it.min))err(id+' long model shorter than min');
      }else if(it.t==='speak'){
        if(!['repeat','answer','open'].includes(it.kind))err(id+' bad kind');
        if(!it.say||!it.model)err(id+' speak needs say and model');
        if(it.kind!=='repeat'&&!(it.keys&&it.keys.length))err(id+' needs keys');
      }else err(id+' unknown type '+it.t);
    });
  });
  if(n!==COUNT[lvl][k])err('section '+k+' has '+n+' items, need '+COUNT[lvl][k]);
  if(k==='S'){var kc={};parts.forEach(function(p){p.items.forEach(function(i){kc[i.kind]=(kc[i.kind]||0)+1})});if(!(kc.repeat===5&&kc.answer===5&&kc.open===5))err('speaking kinds must be 5/5/5, got '+JSON.stringify(kc))}
});
// duplicates against every other data file
var dir=path.dirname(path.resolve(file)),mine=path.basename(file);
var key=function(it){return(it.say||it.q||'')+'|'+(it.ctx||'')};
var mineKeys={};
['L','R','W','S'].forEach(function(k){(set[k]||[]).forEach(function(p){(p.items||[]).forEach(function(it){mineKeys[key(it)]=k})})});
fs.readdirSync(dir).filter(function(f){return /^(ex[34]|s[34]_\d+)\.js$/.test(f)&&f!==mine}).forEach(function(f){
  var o;try{o=load(path.join(dir,f))}catch(e){return}
  var sets=[];Object.keys(o.exd).forEach(function(l){if(+l===lvl)sets.push(o.exd[l])});(o.exs[lvl]||[]).forEach(function(s){sets.push(s)});
  var dup=0;sets.forEach(function(s){['L','R','W','S'].forEach(function(k){(s[k]||[]).forEach(function(p){(p.items||[]).forEach(function(it){if(mineKeys[key(it)]!==undefined&&key(it)!=='|')dup++})})})});
  if(dup>2)err('duplicates '+dup+' items with '+f);
});
if(errs.length){console.log('FAIL ('+errs.length+')');errs.slice(0,25).forEach(function(e){console.log(' - '+e)});process.exit(1)}
console.log('OK '+file+' L'+lvl+' counts '+JSON.stringify(COUNT[lvl]));
