/* CleanWaterNow — accessible progressive enhancement */
(function(){
  "use strict";
  function init(){
    document.body.classList.add("motion-ready");
    const bar=document.createElement("div");bar.className="scroll-progress";bar.setAttribute("aria-hidden","true");document.body.appendChild(bar);
    const top=document.createElement("button");top.className="back-top";top.type="button";top.setAttribute("aria-label","Back to top");top.textContent="↑";document.body.appendChild(top);
    const nav=document.querySelector(".top-nav");
    if(nav){
      const links=Array.from(nav.querySelectorAll(":scope > a"));
      if(links.length){
        const wrap=document.createElement("div");wrap.className="nav-links";
        links.forEach(function(link){wrap.appendChild(link);});
        const toggle=document.createElement("button");toggle.className="menu-toggle";toggle.type="button";toggle.setAttribute("aria-label","Toggle navigation");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";
        nav.appendChild(toggle);nav.appendChild(wrap);
        toggle.addEventListener("click",function(){const open=nav.classList.toggle("menu-open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"✕":"☰";});
        wrap.addEventListener("click",function(e){if(e.target.closest("a")){nav.classList.remove("menu-open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";}});
      }
    }
    const revealTargets=document.querySelectorAll("main section, .intro, .ccol, .conta .item, .images img, .coneff li");
    revealTargets.forEach(function(el){if(!el.closest(".image"))el.setAttribute("data-reveal","");});
    if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      const observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}});},{threshold:.12,rootMargin:"0px 0px -35px 0px"});
      document.querySelectorAll("[data-reveal]").forEach(function(el){observer.observe(el);});
    }else{document.querySelectorAll("[data-reveal]").forEach(function(el){el.classList.add("is-visible");});}
    function onScroll(){const max=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=(max>0?(window.scrollY/max)*100:0)+"%";top.classList.toggle("visible",window.scrollY>420);}
    window.addEventListener("scroll",onScroll,{passive:true});onScroll();
    top.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
    document.querySelectorAll("img").forEach(function(img){if(!img.hasAttribute("loading")&&!img.closest(".image"))img.loading="lazy";if(!img.hasAttribute("decoding"))img.decoding="async";});
    document.querySelectorAll(".mySlides img").forEach(function(img){img.loading="eager";});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();