const header = document.querySelector(".header");
const hamburger = document.querySelector(".hamburger");
const navGroup = header.querySelector(".navGroup");
const navIntObs = new IntersectionObserver((enries)=>{
    enries.forEach((entry)=>{
        if(entry.isIntersecting){
            navGroup.classList.add("animateOnce");
            navIntObs.unobserve(navGroup);
            setTimeout(()=>{
                navGroup.classList.remove("animateOnce");
            }, 1000)

        }
    })
})
navIntObs.observe(navGroup);
hamburger.addEventListener("click", ()=>{
    header.classList.toggle("open");
    // cursor trailer
    const openHeader = (document.querySelector(".header.open .headerWrap"));
    if(openHeader){
        window.onkeydown = (key) => {
            if(key.code == "Escape"){
                header.classList.remove("open");
            }
        }
        const svgCursor = document.querySelector(".header #cursorShape");
        const deviceStatus = document.querySelector(".high-performance");

        openHeader.addEventListener("pointermove", (pointer)=>{
            const headerBounds = openHeader.getBoundingClientRect();
            svgCursor.style.left = `${pointer.clientX - headerBounds.left}px`;
            svgCursor.style.top = `${pointer.clientY - headerBounds.top}px`;
            if(deviceStatus){
                if(svgCursor.classList.contains("active")){
                    setInterval(()=>{
                        svgCursor.classList.remove("active")
                    }, 2100)
                }
                else{
                    svgCursor.classList.add("active");
                }
                    

            }
        })
        if(deviceStatus){
            openHeader.querySelector("#cursorShape").classList.add("active");
        }
    }

})

// }