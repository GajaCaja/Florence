gsap.registerPlugin(ScrollTrigger);

let section = document.getElementById("poem-section");
let mask = document.querySelectorAll(".poem-mask"); //Se llama a todo el ID que se llame así

let timeline; //Variable vacía para tener órden

timeline = gsap.timeline({
    scrollTrigger:{
        trigger: section,
        start: "top top",
        end: "+=2500",
        scrub: 1,
        pin: true,
        

        }
});

timeline.to(mask,{
    xPercent: 101,
    stagger: 0.6,
    ease: "none",

});