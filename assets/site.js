var top_=document.querySelector('.back-to-top-fixed');
if(top_)addEventListener('scroll',function(){top_.classList.toggle('show',scrollY>500)},{passive:true});
var imgs=[].slice.call(document.querySelectorAll('.project-module img')),box=null,at=0;
function show(i){at=(i+imgs.length)%imgs.length;box.querySelector('img').src=imgs[at].currentSrc||imgs[at].src;box.querySelector('img').alt=imgs[at].alt}
function close(){if(box){box.remove();box=null;document.body.style.overflow=''}}
imgs.forEach(function(im,i){if(im.closest('a'))return;im.addEventListener('click',function(){
 box=document.createElement('div');box.className='lightbox';
 box.innerHTML='<img alt=""><button class="prev" aria-label="Previous">&#8249;</button><button class="next" aria-label="Next">&#8250;</button>';
 box.addEventListener('click',function(e){var b=e.target.closest('button');if(b)show(at+(b.className==='next'?1:-1));else close()});
 document.body.appendChild(box);document.body.style.overflow='hidden';show(i)})});
addEventListener('keydown',function(e){if(!box)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
