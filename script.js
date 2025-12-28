const canvas = document.querySelector("canvas")

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext("2d");

let mousePosObj = {
    x: null,
    y: null
}

class Circle {
    constructor(x, y, rad, color) {
        this.x = x;
        this.y = y;
        this.rad = rad;
        this.color = color
    }

    draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.rad, 0, Math.PI * 2, false)
        ctx.fillStyle = this.color
        ctx.fill()
        ctx.stroke()
    }
}

let bigCircle = new Circle((canvas.width / 2), (canvas.height / 2), 100, "black")
let smallCircle = new Circle(50, 50, 40, "red")


canvas.addEventListener("mousemove", (e) => {
    mousePosObj.x = e.clientX
    mousePosObj.y = e.clientY
})

function distanceBetween(x1, y1, x2, y2) {
    let xDist = Math.pow((x2 - x1),2);
    let yDist = Math.pow((y2 - y1), 2);

    return Math.sqrt (xDist + yDist)
}

function animate() {
    requestAnimationFrame(animate)
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    
    if (mousePosObj.x != null && mousePosObj.y != null) {
        smallCircle.x = mousePosObj.x
        smallCircle.y = mousePosObj.y
    }

    let distance = distanceBetween(bigCircle.x, bigCircle.y, smallCircle.x, smallCircle.y)

    if(distance <= (smallCircle.rad + bigCircle.rad)) {
        bigCircle.color ="red"
    }else {
        bigCircle.color = "black"
    }

    bigCircle.draw()
    smallCircle.draw()
}

animate()

window.onresize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    bigCircle.x = canvas.width/2
    bigCircle.y = canvas.height/2
}