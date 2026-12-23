const button = document.querySelector("button")
const login_button = document.querySelector("#login")
const logotext = document.querySelector(".header__logosname__logotext")
const instagram = document.querySelector(".header__socialmedias__instagram")
const facebook = document.querySelector(".header__socialmedias__facebook")
let switched
// смена темы при нажатии на любую из кнопок

button.addEventListener("click", () => {
    switched = !switched
    document.body.classList.toggle("light")
    button.classList.toggle("light")
    login_button.classList.toggle("light")
    logotext.setAttribute("src",
        switched ? "images/logotext_light.svg" : "images/logotext.svg")
    instagram.setAttribute("src",
        switched ? "images/instagram_light.svg" : "images/instagram.svg")
    facebook.setAttribute("src",
        switched ? "images/facebook_light.svg" : "images/facebook.svg")
})

login_button.addEventListener("click", (e) => {
    e.stopPropagation()

    if (document.getElementById("form")) return
    const form = document.createElement("form")
    form.className = "form"
    form.action="index.php"
    form.method="post"
    form.innerHTML = `
    <input type="email" name="email" placeholder="Email" required>
    <input type="password" name="password" placeholder="Password" required minlength="6">
    <button type="submit"> Log in </button>
    `
    document.body.appendChild(form)
    document.addEventListener("click", (e) => {
        if (e.target === form) form.remove()
    })
})
