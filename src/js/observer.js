function runAnimations(){
    const aboutImage  = document.getElementById('about').querySelector(".about-content_figure__content");
    const techArticle = document.getElementById("tech").querySelector(".tech-content_article");
    const sections    = document.querySelectorAll(".animation-fadeIn_section");
    const elementsToAnimate = Array.from(sections).concat([aboutImage, techArticle]);

    function observeElement(element){
        const observer = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting){
                element.style.animationPlayState = "running";
                observer.disconnect();
            }
        }, { threshold: 0.3 })

        observer.observe(element);
    }

    elementsToAnimate.forEach(element => observeElement(element));
}

runAnimations();