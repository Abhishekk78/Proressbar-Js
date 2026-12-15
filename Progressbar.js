let parent = document.getElementById("parent")
let child = document.getElementById("child")

let progressbar = 0

let timer = setInterval(() => {

    if (progressbar <= 500) {
        progressbar += 50;

        child.style.width = `${progressbar}px`
        child.innerHTML = `${progressbar}%`
    } else {
        clearInterval(timer)
    }
}, 1000)