// let darkmode = localStorage.getItem("darkmode");
// let themeswitch = document.getElementById("switch-theme");

// const enableDarkmode = () => {
//     document.body.classList.add('dark-mode');
//     localStorage.setItem("darkmode", "active");
// }

// const disableDarkmode = () => {
//     document.body.classList.remove('dark-mode')
//     localStorage.removeItem("darkmode");
// };

// if (darkmode === "active") enableDarkmode();    

// themeswitch.addEventListener("click", () =>{
//     darkmode = localStorage.getItem("darkmode");
//     darkmode !== "active" ? enableDarkmode() : disableDarkmode()
// })
const faqs = document.querySelectorAll(".free");
const answers = document.querySelectorAll('.Answer');
const plusButtons = document.querySelectorAll('.plus');
const minusButtons = document.querySelectorAll('.minus');

// Hide all answers and minus icons at first
answers.forEach(ans => ans.classList.add('display'));
minusButtons.forEach(minus => minus.classList.add('display'));

// Loop through each plus button
plusButtons.forEach((plus, i) => {
  plus.addEventListener('click', () => {
    answers[i].classList.remove('display');     // Show the related answer
    plus.classList.add('display');              // Hide the plus
    minusButtons[i].classList.remove('display'); // Show the minus
  });
});

// Loop through each minus button
minusButtons.forEach((minus, i) => {
  minus.addEventListener('click', () => {
    answers[i].classList.add('display');        // Hide the related answer
    minus.classList.add('display');             // Hide the minus
    plusButtons[i].classList.remove('display'); // Show the plus
  });
});

faqs.forEach((faq, i) => {
    faq.addEventListener("click", () => {
    answers[i].classList.remove('display');     // Show the related answer
    plus.classList.add('display');              // Hide the plus
    minusButtons[i].classList.remove('display');
    });
});