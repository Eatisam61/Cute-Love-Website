let no_btn = document.querySelector(".no_btn")
let yes_btn = document.querySelector(".yes_btn")
let span = document.querySelector(".span_txt")
let text_part = document.querySelector(".text_part")
let yesScale = 0.001
no_btn.style.zIndex = "1";


no_btn.addEventListener("mouseenter", () => {
    const maxX = text_part.offsetWidth - no_btn.offsetWidth
    const maxY = text_part.offsetHeight - no_btn.offsetHeight

    const newX = Math.floor(Math.random() * maxX)
    const newY = Math.floor(Math.random() * maxY)

    // no_btn.style.position = "fixed";
    no_btn.style.left = `${newX}px`
    no_btn.style.top = `${newY}px`
})



yes_btn.addEventListener("click", () => {
    span.innerHTML = "Are you sure about that?"
    no_btn.addEventListener("click", () => {
        span.innerHTML = "😡😡??"
        no_btn.style.display = "none"
        yes_btn.addEventListener("click", () => {
            yes_btn.addEventListener("click", () => {
                span.innerHTML = "Like really sure?"
                no_btn.style.display = ""
                yes_btn.style.transform = `scale(${yesScale})`
                no_btn.addEventListener("click", () => {
                    yes_btn.style.position = "relative";
                    yes_btn.style.zIndex = "999"
                    yesScale += 0.1
                    yes_btn.style.transform = `scale(${yesScale})`
                    yes_btn.addEventListener("click", () => {
                        confetti({
                            particleCount: 150,
                            spread: 70,
                            origin: { y: 0.6 },
                            colors: ['#ff4eaf', '#ff032d', '#ffffff']
                        });
                        span.innerHTML = "Best day ever! 🥳 <br> I always knew you loved me.... ummah";
                        no_btn.style.display = "none"
                        yes_btn.style.display = "none"
                    });
                })
            })
        })
    })


})










