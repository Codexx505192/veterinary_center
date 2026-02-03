export function initHome() {
    const btn = document.getElementById("homeBtn")

    if(btn){
        btn.onclick = () => alert("home работает");
    }
}

console.log("home");


const progress = document.querySelector("#progress")
const progressBar = document.querySelector('#progress-bar')


window.addEventListener('scroll', () => {
    const html = document.documentElement
    const scrollTopValue = html.scrollHeight - html.clientHeight

    const progessBarWidth = (html.scrollTop / scrollTopValue) * 100

    progressBar.style.width = `${progessBarWidth}%`
})
