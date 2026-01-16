const roundTripCheckbox = document.getElementById("roundTrip");
const returnDateContainer = document.getElementById("returnDateContainer");
roundTripCheckbox.addEventListener("change", () => {
    if (roundTripCheckbox.checked) {
        returnDateContainer.classList.remove("hidden");
        document.getElementById("returnDate").required = true;
    } else {
        returnDateContainer.classList.add("hidden");
        document.getElementById("returnDate").required = false;
    }
});
