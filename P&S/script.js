function goTo(page) {
    document.body.style.opacity = "0.3";
    setTimeout(() => {
        window.location.href = page;
    }, 200);
}

window.onload = () => {
    document.body.style.opacity = "1";
};
