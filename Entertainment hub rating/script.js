let container1 = document.querySelector(".container");
let container2 = document.querySelector(".container2");
let submit = document.querySelector(".submit1");
let numbers = document.querySelectorAll(".numbers");
let selectedRating = null;

export { container1 };

// Hide the thank you container initially
container2.classList.add('display');

// Add event listeners to each rating number
numbers.forEach(number => {
    number.addEventListener('click', () => {
        // Remove 'selected' class from all numbers
        numbers.forEach(num => {
            num.classList.remove('selected');
        });
        
        // Add 'selected' class to the clicked number
        number.classList.add('selected');
        
        // Store the selected rating
        selectedRating = number.textContent;
    });
    
    // Add hover effect
    number.addEventListener('mouseover', () => {
        number.classList.add('selected2');
    });
    
    number.addEventListener('mouseout', () => {
        number.classList.remove('selected2');
    });
});

// Handle submit button click
submit.addEventListener('click', () => {
    if (selectedRating) {
        // Display the selected rating
        document.getElementById("selectednumber").innerHTML = selectedRating;
        
        // Hide rating container and show thank you container
        container1.classList.add('display');
        container2.classList.remove('display');
    }
});
