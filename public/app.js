const $=id=>document.getElementById(id);let token='',user='',editing='',items=[];
async function api(path,method='GET',body){const r=await fetch('/api/'+path,{method,headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:body?JSON.stringify(body):undefined});const data=await r.json();if(!r.ok)throw Error(data.error);return data}
async function run(fn){try{await fn()}catch(e){$('message').textContent=e.message}}
function credentials(){return {email:$('email').value,password:$('password').value}}
$('register').onclick=()=>run(async()=>{await api('register','POST',credentials());$('message').textContent='Registered. Please log in.'});
$('login').onclick=()=>run(async()=>{const data=await api('login','POST',credentials());token=data.token;user=data.id;$('password').value='';$('message').textContent='Logged in';await load()});
$('logout').onclick=()=>{token='';user='';reset();render();$('message').textContent='Logged out'};
function reset(){editing='';$('report').reset()}
$('cancel').onclick=reset;
$('report').onsubmit=e=>{e.preventDefault();run(async()=>{await api(editing?'items/'+editing:'items',editing?'PATCH':'POST',Object.fromEntries(new FormData(e.target)));reset();$('message').textContent='Report saved';await load()})};
function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>run(fn);return b}
function render(){const root=$('items');root.replaceChildren();const q=$('search').value.toLowerCase();for(const item of items.filter(i=>(i.name+' '+i.category).toLowerCase().includes(q))){const a=document.createElement('article');for(const [tag,value] of [['h3',item.name],['p',item.type+' · '+item.status],['p',item.category+' · '+item.location],['p',item.description]]){const el=document.createElement(tag);el.textContent=value;a.append(el)}if(item.owner===user){a.append(button('Edit',()=>{editing=item._id;for(const k of ['name','category','location','description','type'])$('report').elements[k].value=item[k];$('report').scrollIntoView()}),button('Recovered',async()=>{await api('items/'+item._id,'PATCH',{status:'recovered'});await load()}),button('Delete',async()=>{if(confirm('Delete this report?')){await api('items/'+item._id,'DELETE');await load()}}))}root.append(a)}}
async function load(){items=await api('items');render()}$('search').oninput=render;run(load);
