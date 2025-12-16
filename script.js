let input = document.getElementById("input");
let submit = document.getElementById("submit");
let error = document.getElementById("error");

submit.addEventListener("click", () => {
    debugger;
    if (input.value.trim() === null || input.value.trim() === "") {
        error.textContent = "Input cannot be empty ❌";
        error.style.color = "red";
    }
    else if (input.value.length <= 5) {
        error.textContent = "Minimum value should be above five characters";
        error.style.color = "red";
    }
    else{
        error.textContent = "Form submitted successfully ✅";
        error.style.color = "green";
    }
});
