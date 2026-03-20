let cursor = document.querySelector("#cursor")
let cursorBlur = document.querySelector("#cursor-blur")
document.addEventListener("mousemove", function (dets) {
    cursor.style.left = dets.x + "px";
    cursor.style.top = dets.y + "px";
    cursorBlur.style.left = dets.x - 250 + "px";
    cursorBlur.style.top = dets.y - 250 + "px";
})


let h4All = document.querySelectorAll(".nav h4");
h4All.forEach((elem)=>{
    elem.addEventListener("mouseenter",function(){
        cursor.style.scale = 3;
        console.log('object')
        cursor.style.border = "1px solid #fff"
    })
})


gsap.to("#nav", {
    backgroundColor: "#000",
    duration: 0.5,
    height: "110px",
    scrollTrigger: {
        trigger: "#nav",
        scroller: "body",
        start: "top -10%",
        end: "top -11%",
        scrub: 1,
        // markers : true,
    }
});

gsap.to("#main", {
    backgroundColor: "#000",
    scrollTrigger: {
        trigger: "#main",
        scroller: "body",
        start: "top -25%",
        end: "top -70%",
        scrub: 1,
        // markers : true
    }
})

