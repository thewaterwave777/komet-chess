function getBrowserTheme() {
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return isDarkMode ? "dark" : "light";
}

function isMobile() {
    return /Mobi|Android/i.test(navigator.userAgent);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function setCookie(cname, cvalue, days = 365) {
    const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + d.toUTCString();

    document.cookie = `${cname}=${cvalue}; ${expires}; path=/; domain=.softwareopolis.dev; secure; SameSite=Lax`;
    document.cookie = 'theme=light; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/dashboard-forms; secure; SameSite=Lax'
}

window.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.prim-btn, .sec-btn');

    buttons.forEach(button => {
        button.classList.add('normal');
    })

    document.getElementById("content").style.opacity = "1";
})

function toggleTheme() {
    document.querySelectorAll('*').forEach(element => {
        element.classList.toggle('dark');
    })

    let currentTheme = document.querySelector('.prim-btn').classList.contains('dark'); console.log(currentTheme);

    document.querySelectorAll('.logo').forEach(element => {
        element.setAttribute('src', currentTheme ? 'https://kometchess.com/assets/images/logosm-dark.png' : 'https://kometchess.com/assets/images/logosm.png');
    })
}

function toggleSkillForm() {
    document.querySelector('.skill-assessment-form').classList.toggle('show');
    document.querySelector('.blur').classList.toggle('show');
}