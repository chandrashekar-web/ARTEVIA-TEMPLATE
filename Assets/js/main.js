(function () {
    const markPageLoaded = () => {
        document.documentElement.classList.add("page-loaded");
    };

    if (document.readyState === "complete") {
        markPageLoaded();
    } else {
        window.addEventListener("load", markPageLoaded, { once: true });
    }

    const memory = navigator.deviceMemory || 8;
    const cores = navigator.hardwareConcurrency || 8;
    const lowPerformance = memory <= 4 || cores <= 4;
    const oldBrowser =
        !window.IntersectionObserver ||
        !window.ResizeObserver ||
        !window.requestAnimationFrame;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (lowPerformance) {
        document.documentElement.classList.add("low-performance");
    }

    if (oldBrowser) {
        document.documentElement.classList.add("old-browser");
    }

    if (reducedMotion) {
        document.documentElement.classList.add("reduce-motion");
    }

    const counterValues = document.querySelectorAll(".heroCounter .counterVal");

    const animateCounter = (counter) => {
        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || "";

        if (!Number.isFinite(target) || reducedMotion) {
            counter.textContent = `${target}${suffix}`;
            return;
        }

        const duration = 1400;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.round(target * easedProgress);

            counter.textContent = `${currentValue}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };

        counter.textContent = `0${suffix}`;
        requestAnimationFrame(updateCounter);
    };

    if (counterValues.length) {
        if (oldBrowser) {
            counterValues.forEach(animateCounter);
        } else {
            const counterObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.5
            });

            counterValues.forEach((counter) => {
                counterObserver.observe(counter);
            });
        }
    }
    function isSvgSupported() {
  return document
    .createElementNS("http://www.w3.org/2000/svg", "svg")
    .createSVGRect !== undefined;
}
if(isSvgSupported()){
    return null;
}
else{
    document.querySelector(".heroCTAButtons .primary-btn-theme").classList.add("noSVG")
}
})();


// dialog close handler
const gsdForm = document.querySelector("#gsdForm");
const dialogFormSubmitBtn = document.querySelector("#dialogFormSubmitBtn");

const startProjectDialogBtn = document.querySelector("#startProjectDialogBtn");
const dialogCloseBtn = document.querySelector("dialog .dialogCloseBtn");
const successToast = document.querySelector("#successToast");

gsdForm.addEventListener("submit", (eve)=>{
    eve.preventDefault();
    document.querySelector("#getStartedDialog").close();
    // Success Toast Notification
    const successToast = document.getElementById("successToast");
    const toastClose = successToast.querySelector(".success-toast-close");
    
    let toastTimer;
    
    function showSuccessToast() {
        clearTimeout(toastTimer);
    
        successToast.classList.add("show");
    
        toastTimer = setTimeout(() => {
            hideSuccessToast();
        }, 5000);
    }
    showSuccessToast();

    function hideSuccessToast() {
        successToast.classList.remove("show");
        clearTimeout(toastTimer);
    }

    // Close button
    toastClose.addEventListener("click", hideSuccessToast);

})
startProjectDialogBtn.addEventListener("click", ()=>{
    document.querySelector("#getStartedDialog").showModal();
})
dialogCloseBtn.addEventListener("click", ()=>{
    document.querySelector("#getStartedDialog").close();
})


