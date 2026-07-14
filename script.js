if (window.location.hash) {
    history.replaceState("", document.title, window.location.pathname);
}
// ======================================
// ELEMENTS
// ======================================

const loader = document.getElementById("loader");
const website = document.getElementById("website");
const lockScreen = document.getElementById("lockScreen");
const hero = document.getElementById("hero");

const passwordInput = document.getElementById("password");
const unlockBtn = document.getElementById("unlock");
const error = document.getElementById("error");
const dots = document.querySelectorAll("#dots span");

const correctPassword = "11072006";

// ======================================
// LOADER
// ======================================

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.transition = "opacity 1s";

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },1000);

    },2000);

});

// ======================================
// PASSWORD DOTS
// ======================================

passwordInput.addEventListener("input",()=>{

    const value=passwordInput.value;

    dots.forEach((dot,index)=>{

        if(index<value.length){

            dot.style.background="#FFD166";
            dot.style.boxShadow="0 0 12px #FFD166";

        }

        else{

            dot.style.background="#444";
            dot.style.boxShadow="none";

        }

    });

});

// ======================================
// ENTER KEY
// ======================================

passwordInput.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        checkPassword();

    }

});

unlockBtn.addEventListener("click",checkPassword);

// ======================================
// PASSWORD CHECK
// ======================================

function checkPassword(){

    if(passwordInput.value===correctPassword){

        unlockWebsite();

    }

    else{

        wrongPassword();

    }

}

// ======================================
// WRONG PASSWORD
// ======================================

function wrongPassword(){

    error.innerHTML="❌ Wrong Password";

    lockScreen.animate([

        {transform:"translateX(-8px)"},
        {transform:"translateX(8px)"},
        {transform:"translateX(-8px)"},
        {transform:"translateX(8px)"},
        {transform:"translateX(0)"}

    ],{

        duration:400

    });

    passwordInput.value="";

    dots.forEach(dot=>{

        dot.style.background="#444";
        dot.style.boxShadow="none";

    });

}

// ======================================
// UNLOCK WEBSITE
// ======================================

function unlockWebsite(){

    error.style.color="#FFD166";

    error.innerHTML="✨ Unlocking...";

    unlockBtn.disabled=true;

    passwordInput.disabled=true;

    setTimeout(()=>{

        lockScreen.style.transition="opacity 1s";

        lockScreen.style.opacity="0";

    },500);

    setTimeout(()=>{

lockScreen.style.display="none";

website.style.display="block";
history.replaceState("", document.title, window.location.pathname);

window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant"
});

window.scrollTo({
    top:0,
    left:0,
    behavior:"instant"
});

hero.scrollIntoView({
    behavior:"instant",
    block:"start"
});

hero.animate([

            {
                opacity:0,
                transform:"translateY(60px)"
            },

            {
                opacity:1,
                transform:"translateY(0)"
            }

        ],{

            duration:1200,
            fill:"forwards"

        });

        // Auto Music

        const music=document.getElementById("bgMusic");

        if(music){

            music.play().catch(()=>{});

        }

    },1500);

}

// ======================================
// GALLERY LIGHTBOX
// ======================================

const lightbox=document.getElementById("lightbox");
const lightboxImage=document.getElementById("lightboxImage");
const closeLightbox=document.getElementById("closeLightbox");

document.querySelectorAll(".galleryItem img").forEach(img=>{

    img.addEventListener("click",()=>{

        lightbox.style.display="flex";

        lightboxImage.src=img.src;

    });

});

if(closeLightbox){

    closeLightbox.onclick=()=>{

        lightbox.style.display="none";

    };

}

lightbox.onclick=(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

};
// ======================================
// LETTER
// ======================================

const envelope = document.getElementById("envelope");

if(envelope){

    envelope.addEventListener("click",()=>{

        envelope.classList.add("open");

    });

}

// ======================================
// MUSIC BUTTON
// ======================================

const music=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicBtn");

let musicPlaying=false;

if(musicBtn && music){

    musicBtn.addEventListener("click",()=>{

        if(music.paused){

            music.play().catch(()=>{});
            musicBtn.innerHTML="⏸";
            musicPlaying=true;

        }else{

            music.pause();
            musicBtn.innerHTML="🎵";
            musicPlaying=false;

        }

    });

}

// ======================================
// CAKE + FIREWORKS
// ======================================

const wishButton=document.getElementById("wishBtn");

if(wishButton){

    wishButton.addEventListener("click",()=>{

        document.querySelectorAll(".flame").forEach(flame=>{

            flame.style.opacity="0";

        });

        wishButton.innerHTML="🎉 Happy Birthday Tamali ❤️";

        if(typeof confetti==="function"){

            confetti({
                particleCount:220,
                spread:180,
                origin:{y:0.65}
            });

            setTimeout(()=>{

                confetti({
                    particleCount:120,
                    angle:60,
                    spread:70,
                    origin:{x:0,y:0.8}
                });

            },300);

            setTimeout(()=>{

                confetti({
                    particleCount:120,
                    angle:120,
                    spread:70,
                    origin:{x:1,y:0.8}
                });

            },600);

        }

    });

}

// ======================================
// FLOATING PARTICLES
// ======================================

const particleContainer=document.getElementById("particles");

if(particleContainer){

    for(let i=0;i<40;i++){

        const particle=document.createElement("div");

        particle.className="particle";

        particle.style.left=Math.random()*100+"%";

        particle.style.animationDuration=(8+Math.random()*12)+"s";

        particle.style.animationDelay=Math.random()*10+"s";

        particle.style.opacity=Math.random()*0.5;

        particleContainer.appendChild(particle);

    }

}

// ======================================
// CURSOR
// ======================================

const cursor=document.getElementById("cursorGlow");

if(cursor){

    document.addEventListener("mousemove",(e)=>{

        cursor.style.left=e.clientX+"px";
        cursor.style.top=e.clientY+"px";

    });

}

// ======================================
// SECTION REVEAL
// ======================================

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});

// ======================================
// REPLAY
// ======================================

const replay=document.getElementById("replay");

if(replay){

    replay.addEventListener("click",()=>{

        location.reload();

    });

}