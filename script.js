let no_btn = document.querySelector(".no_btn")
let yes_btn = document.querySelector(".yes_btn")
let span = document.querySelector(".span_txt")
let img = document.querySelector(".love_gif img")
// let text_part = document.querySelector(".text_part")
let scale = 1
let yesCount = 0
let hasClicked = false
let final_stage = false
no_btn.style.zIndex = "1";
yes_btn.style.zIndex = "999"

function moveEl(el) {
    const maxX = window.innerWidth - el.offsetWidth - 50
    const maxY = window.innerHeight - el.offsetHeight - 50

    const newX = Math.floor(Math.random() * maxX)
    const newY = Math.floor(Math.random() * maxY)

    el.style.position = "fixed";
    el.style.left = `${newX}px`
    el.style.top = `${newY}px`
}

yes_btn.addEventListener("mouseover", () => {
    if (hasClicked) {
        moveEl(yes_btn)
    }
})
yes_btn.addEventListener("click", () => {
    if (hasClicked) {
        moveEl(yes_btn)
    }
    if (final_stage) {
        span.innerHTML = "Awwww..I knew It I Love you TOOO..."
        img.src="I Love You GIF.gif"
        span.style.fontSize="40px"
        document.querySelector(".buttons").style.display = "none"
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff4eaf', '#ff032d', '#ffffff']
        });
    }
})

yes_btn.addEventListener("click", () => {
    yesCount++
    scale = 1;
    yes_btn.style.transform = "scale(1)";
    if (yesCount === 1) {
        span.innerHTML = "Are you sure about that?"
        img.src = "dog.png"
        span.style.fontSize="40px"
        no_btn.addEventListener("click", () => {
            span.innerHTML = "Click on yes 😡😡"
            no_btn.style.display = "none"
            img.src = "angry kitty GIF.gif"
            if (hasClicked) {
                moveEl(yes_btn)
            }
        })
    }
    else if (yesCount === 2) {
        span.innerHTML = "Catch me if you can! 🏃‍♂️"
        img.src = "Running Man Abandon Thread GIF by MOODMAN.gif"
        no_btn.style.display = ""
        hasClicked = true;
        setTimeout(() => {
            final_stage = true
            hasClicked = false
            span.innerHTML = "Aww, did I run too fast? Fine, I'll stay still for you! 😉"
            img.src="Season 5 Facepalm GIF by The Office (3).gif"
            span.style.fontSize = "30px"
            no_btn.style.display = ""
            yes_btn.style.position = "relative";
            yes_btn.style.left = "0px";
            yes_btn.style.top = "0px";
        }, 20000);
    }

})

no_btn.addEventListener("click", () => {
    scale += 0.5
    if (yesCount === 0) {
        yes_btn.style.transform = `scale(${scale})`
    }
})

