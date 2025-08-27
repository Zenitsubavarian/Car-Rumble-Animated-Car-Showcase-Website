const crsr = document.querySelector("#cursor");

document.addEventListener("mousemove", (e) => {
  gsap.to(crsr, {
    x: e.clientX - 10,
    y: e.clientY - 10,
    duration: 0.2,
    ease: "power2.out"
  });
});

var h4all = document.querySelectorAll("#nav h4");

h4all.forEach(function(elem){
  elem.addEventListener("mouseenter", function(){
    gsap.to(crsr, {
      scale: 3,
      border: "1px solid #fff",
      backgroundColor: "transparent",
      duration: 0.3,
      ease: "power2.out"
    });
  });

  elem.addEventListener("mouseleave", function(){
    gsap.to(crsr, {
      scale: 1,
      backgroundColor: "limegreen",
      border: "1px solid limegreen",
      duration: 0.3,
      ease: "power2.out"
    });
  });
});

gsap.from("#about-us img,#about-us-in",{
  y:50,
  opacity:0,
  duration:1,
  scrollTrigger:{
    trigger:"#about-us",
    scroller:"body",
    start:"top 60%",
    end:"top 55%",
    yoyo:true
  }
})

gsap.from("#car1",{
  y:"-70",
  x:"-70",
  scrollTrigger:{
    trigger:"#car1",
    scroller:"body",
    start:"top 45%",
    end:"top 47%",scrub:3,yoyo:true,rotation:3
  }
})
gsap.from("#car2",{
  y:"70",
  x:"70",
  scrollTrigger:{
    trigger:"#car1",
    scroller:"body",
    start:"top 37%",
    end:"top 42%",scrub:3,yoyo:true,rotation:3
  }
})
gsap.to("#nav",{
    backgroundColor:"#000",
    duration:1,
    height:"130px",
    scrollTrigger:{
        trigger:"#nav",
        scroller:"body",
        start:"top -10%",
        end:"top -11%",
        scrub:1,
        yoyo:true,
    }
})


gsap.to("#main",{
    backgroundColor:"#000", 
    scrollTrigger:{
        trigger:"#main",
        scroller:"body",
        start:"top -40%",
        end:"top -80%",
        scrub:2,
    }
})