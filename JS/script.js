let firstSubmitDone = false;
let captchaValue = "";

const form = document.getElementById("myForm");
const captchaSection = document.getElementById("captchaSection");
const captchaText = document.getElementById("captchaText");
const captchaInput = document.getElementById("captchaInput");


function generateCaptcha() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
}

form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    if (!firstSubmitDone) {
        
        firstSubmitDone = true;
        captchaValue = generateCaptcha();
        captchaText.textContent = captchaValue;
        captchaSection.classList.remove("hidden");
    } else {
        
        if (captchaInput.value === captchaValue) {
            alert("Submitted successfully");

            
            form.reset();
            captchaSection.classList.add("hidden");
            firstSubmitDone = false;
        } else {
            alert("Invalid captcha");
        }
    }
});