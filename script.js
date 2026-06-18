const gitImg = document.getElementById("git-image");
const githubImg = document.getElementById("github-image");

gitImg.addEventListener("mousedown", () => {
    window.location.href = "https://git-scm.com/book/pt-br/v2/Come%C3%A7ando-O-B%C3%A1sico-do-Git";
})

githubImg.addEventListener("mousedown", () => {
    window.location.href = "https://github.com/about?locale=pt-br";
})