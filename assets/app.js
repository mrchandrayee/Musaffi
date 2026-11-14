/* Everwell app.js — Aurora-pattern JS wired to Everwell's HTML */

const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];

const toast=(msg)=>{
  const t=$("#toast");
  if(!t)return;
  t.textContent=msg;
  t.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer=setTimeout(()=>t.classList.remove("show"),2600);
};

/* ---- Loader ---- */
window.addEventListener("load",()=>setTimeout(()=>$("#loader")?.classList.add("done"),500));

/* ---- Mobile menu toggle ---- */
const nav=$("#mainNav"), menu=$(".menu-toggle");
if(menu&&nav){
  menu.addEventListener("click",()=>{
    const open=menu.getAttribute("aria-expanded")==="true";
    menu.setAttribute("aria-expanded",String(!open));
    nav.classList.toggle("open",!open);
  });
  $$(".main-nav a").forEach(a=>a.addEventListener("click",()=>{
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded","false");
  }));
}

/* ---- Reveal on scroll ---- */
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target);}
}),{threshold:.12});
$$(".reveal").forEach(el=>revealObserver.observe(el));

/* ---- Active nav section observer (index only) ---- */
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){
    $$(".main-nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id));
  }
}),{rootMargin:"-35% 0px -55% 0px"});
$$("main section[id]").forEach(s=>sectionObserver.observe(s));

/* ---- Sticky header ---- */
const hdr=$(".site-header");
window.addEventListener("scroll",()=>{
  hdr?.classList.toggle("scrolled",scrollY>60);
  backTop?.classList.toggle("show",scrollY>650);
});

/* ---- Back to top ---- */
const backTop=$("button.back-top");
if(backTop)backTop.onclick=()=>scrollTo({top:0,behavior:"smooth"});

/* ---- Search panel ---- */
const searchPanel=$("#searchPanel");
$$(".search-open").forEach(btn=>btn?.addEventListener("click",()=>{
  searchPanel?.classList.add("open");
  document.body.style.overflow="hidden";
}));
$(".search-close")?.addEventListener("click",()=>{
  searchPanel?.classList.remove("open");
  document.body.style.overflow="";
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    searchPanel?.classList.remove("open");
    document.body.style.overflow="";
    lessonModal?.classList.remove("open");
  }
});

/* ---- Heart / favourites ---- */
$$(".heart-btn").forEach(b=>b.addEventListener("click",()=>{
  b.classList.toggle("liked");
  b.textContent=b.classList.contains("liked")?"♥":"♡";
  toast(b.classList.contains("liked")?"Saved to favourites":"Removed from favourites");
}));

/* ---- Academy filter + lesson modal ---- */
const lessonModal=$(".lesson-modal");
const modalTitle=$(".modal-title");

$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  $$(".filter").forEach(f=>f.classList.remove("active"));
  btn.classList.add("active");
  const cat=btn.dataset.filter;
  $$(".module-card").forEach(card=>{
    if(cat==="all"||card.dataset.category===cat){
      card.style.display="";
    } else {
      card.style.display="none";
    }
  });
}));

$$(".module-link").forEach(btn=>btn.addEventListener("click",()=>{
  if(!lessonModal)return;
  if(modalTitle)modalTitle.textContent=btn.dataset.title||"Lesson";
  lessonModal.classList.add("open");
  document.body.style.overflow="hidden";
}));

function closeModal(){
  lessonModal?.classList.remove("open");
  document.body.style.overflow="";
}

$(".modal-x")?.addEventListener("click",closeModal);
$(".modal-done")?.addEventListener("click",closeModal);
lessonModal?.addEventListener("click",e=>{if(e.target===lessonModal)closeModal();});

/* ---- Interest form (opportunity page) ---- */
$(".interest-form")?.addEventListener("submit",e=>{
  e.preventDefault();
  toast("Information request captured (demo)");
  const msg=$(".form-msg");
  if(msg)msg.textContent="Thank you — this is a frontend demo and no data has been sent.";
  e.target.reset();
});

/* ---- Newsletter form ---- */
$("form.newsletter-form")?.addEventListener("submit",e=>{
  e.preventDefault();
  toast("You're on the list (demo)");
  const msg=$(".newsletter-msg");
  if(msg)msg.textContent="Thanks for subscribing — this is a front-end demo.";
  e.target.reset();
});

/* ---- Ripple on interactive buttons ---- */
$$(".pill-btn,.header-cta,.pill-cta,.send-btn,.primary-btn").forEach(btn=>btn.addEventListener("pointerdown",e=>{
  const r=btn.getBoundingClientRect();
  const dot=document.createElement("span");
  dot.className="ripple-dot";
  dot.style.left=(e.clientX-r.left)+"px";
  dot.style.top=(e.clientY-r.top)+"px";
  btn.style.position="relative";
  btn.style.overflow="hidden";
  btn.append(dot);
  dot.addEventListener("animationend",()=>dot.remove(),{once:true});
}));
