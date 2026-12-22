const cursorTag = document.querySelector("div.shark-mover")
const shark = cursorTag.querySelectorAll("div")

// The box the shark's "left" is measured from: the whole page, or .shark-mover if CSS makes it position: relative
const swimArea = shark[0].offsetParent

let aimX = 0;

shark.forEach((sharkSegment, index) => {
    sharkSegment.style.zIndex = 100 - index

    let currentX = 0;
    let speed =  0.05 - index*0.001;

    const animate = function(){
        currentX += (aimX - currentX) * speed

        sharkSegment.style.left= currentX + "px"

        requestAnimationFrame(animate)
    }

    animate()
})





function swimToPointer(event){
    const area = swimArea.getBoundingClientRect()
    // Stops at the edges of the swim area
    aimX = Math.min(Math.max(event.clientX - area.left, 0), area.width);
}

// "pointer" covers both a mouse and a finger
document.addEventListener("pointermove", swimToPointer)
document.addEventListener("pointerdown", swimToPointer)
