const stars=document.getElementById("stars");for(let i=0;i<70;i++){const s=document.createElement("i");s.style.cssText=`position:absolute;width:${Math.random()*3+1}px;height:${Math.random()*3+1}px;border-radius:50%;background:#fff;left:${Math.random()*100}%;top:${Math.random()*100}%;opacity:${Math.random()*.6+.15};box-shadow:0 0 8px #fff;animation:twinkle ${Math.random()*4+3}s ease-in-out infinite`;stars.appendChild(s)}const style=document.createElement("style");style.textContent="@keyframes twinkle{50%{opacity:.05;transform:scale(.5)}}";document.head.appendChild(style);

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>{document.querySelectorAll(".nav-links a").forEach(x=>x.classList.remove("active"));a.classList.add("active");document.getElementById("navLinks").classList.remove("open")}));

const menuBtn=document.getElementById("menuBtn");menuBtn?.addEventListener("click",()=>document.getElementById("navLinks").classList.toggle("open"));

document.querySelectorAll("[data-tilt]").forEach(card=>{card.addEventListener("mousemove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${-y*7}deg) rotateY(${x*9}deg) translateY(-7px)`});card.addEventListener("mouseleave",()=>card.style.transform="")});

document.querySelectorAll(".magnetic").forEach(btn=>{btn.addEventListener("mousemove",e=>{const r=btn.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)*.12,y=(e.clientY-r.top-r.height/2)*.12;btn.style.transform=`translate(${x}px,${y}px)`});btn.addEventListener("mouseleave",()=>btn.style.transform="")});

const sections=[...document.querySelectorAll("main section[id]")],links=[...document.querySelectorAll(".nav-links a")];window.addEventListener("scroll",()=>{let current="home";sections.forEach(s=>{if(scrollY>=s.offsetTop-180)current=s.id});links.forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+current))},{passive:true});

document.querySelectorAll('a[href="#"]').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();a.style.transform="scale(.96)";setTimeout(()=>a.style.transform="",160)}));


// =========================================
// SMARTPASTE DOWNLOAD BUTTON FORCE FIX
// =========================================

const smartPasteReleaseUrl =
  "https://github.com/jitendra-creates/SmartPaste-AI/releases";


// Hero aur download section ke
// saare download buttons select karo

const smartPasteDownloadButtons =
  document.querySelectorAll(

    ".hero-buttons .btn, .download-actions .btn"

  );


// Har download button par direct click handler

smartPasteDownloadButtons.forEach(

  (button) => {

    button.addEventListener(

      "click",

      (event) => {

        // Kisi purane handler ko click rokne mat do

        event.preventDefault();

        event.stopPropagation();

        event.stopImmediatePropagation();


        // GitHub Releases new tab me kholo

        window.open(

          smartPasteReleaseUrl,

          "_blank",

          "noopener,noreferrer"

        );

      },

      true

    );

  }

);