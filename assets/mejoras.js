(()=>{
 const toc=document.querySelector('.index7');
 if(toc){
  const links=[...toc.querySelectorAll('a')];
  const titles=links.map(a=>document.getElementById(a.hash.slice(1)));
  const list=toc.querySelector('div');
  let previous=-1;
  function update(){
    let current=0;
    titles.forEach((title,i)=>{if(title.getBoundingClientRect().top<=Math.max(70,toc.offsetWidth>innerWidth*.7?120:70))current=i});
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)current=links.length-1;
    if(current===previous)return;
    previous=current;
    links.forEach((link,i)=>{if(i===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
    const box=list.getBoundingClientRect(), active=links[current].getBoundingClientRect();
    if(active.bottom>box.bottom||active.top<box.top)list.scrollTop+=active.top-box.top-8;
    if(active.right>box.right||active.left<box.left)list.scrollLeft+=active.left-box.left-8;
  }
  addEventListener('scroll',update,{passive:true});addEventListener('resize',()=>{previous=-1;update()});update();
 }
 const paths=document.querySelectorAll('.signal7 details');
 paths.forEach(path=>path.addEventListener('toggle',()=>{if(path.open)paths.forEach(other=>{if(other!==path)other.open=false})}));
})();
