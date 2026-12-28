const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const stars = [];

for(let i = 0; i < 180; i++){
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.3,
        a: Math.random(),
        speed: Math.random() * 0.015 + 0.003
    });
}

function drawStars(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(const s of stars){

        s.a += s.speed;

        const alpha = (Math.sin(s.a)+1)/2;

        ctx.beginPath();
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(255,255,255,${alpha})`;
        ctx.fill();

    }

    requestAnimationFrame(drawStars);

}

drawStars();
