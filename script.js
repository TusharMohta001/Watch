const scroll = new LocomotiveScroll({
    el:document.querySelector("#main")
    
})




var body = document.querySelector("#hero1");
var img = document.querySelector("#img");
var maimg =  document.querySelector(".img-m")

body.addEventListener("mousemove",function(dets){
    gsap.to(img,{
         x : (window.innerWidth / 2 - dets.clientX) / 50,
         y : (window.innerHeight / 2 - dets.clientY) / 50
    })
})




var st = gsap.timeline({})
st.from("#nav #logo , #text, #nav2 ",{
    y: -50,
    x: -100,
    duration: 0.5,
    opacity: 0,
    stagger: 0.4
},"a")

st.from("#hero1-m #img img", {    
    scale:0,
    opacity:0,
    duration:1,
    dealy:1,
    
},"a")

st.from("#hero1-m h5, #hero1-m h1",{
    y:150,
    duration:1,
    opacity:0,
    stagger:0.3,
    ease: "power1.out".easein
},"a")



let stl = gsap.timeline({
    scrollTrigger: {
        trigger: '#hero1',
        scrub: 2,
        start: "top bottom", // position of trigger meets the scroller position
        end: "bottom top",
        markers:true
    }
});

stl.to('.img-m', {
    y: 1000,
    x:-538,
    ease: 'power4.in',
    duration: 8,
    
})


stl.to(".cir1-img",{
    opacity:1,
    dealy:1
})


let stll = gsap.timeline({
    scrollTrigger: {
        trigger: '.hero-1',
        scrub: 2,
        start: "top bottom", // position of trigger meets the scroller position
        end: "bottom top",
    }
});



stll.from(".cir1-img",{
    y:-30,
    opacity:0,
    duration:0.1,
})
stll.to(".cir1-img",{
    y:870,
    ease: 'power4.in',
    duration: 8,
    dealy:2,
})
stll.from(".cir1-img",{
    opacity:1,
    duration:0.1,
})


let stlll = gsap.timeline({
    scrollTrigger: {
        trigger: '.hero-2',
        scrub: 2,
        start: "top bottom", // position of trigger meets the scroller position
        end: "bottom top",
    }
});



stlll.to(".imggg",{
    opacity:0
})
stlll.to(".img-3",{
    opacity:1,
})
