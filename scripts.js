const tempSlider = document.getElementById("temp");
const tempValue = document.getElementById("tempValue");

const blindsValue = document.getElementById("blindsValue");
const blindsStatus = document.getElementById("blindsStatus");
const customBlindsControl = document.getElementById("customBlindsControl");
const blindsSlider = document.getElementById("blindsSlider");

tempSlider.addEventListener("input", function () {
    tempValue.textContent = tempSlider.value + "°C";
});

function setBlinds(option) {
    if (option === "open") {
        customBlindsControl.classList.add("hidden");
        blindsValue.textContent = "100%";
        blindsStatus.textContent = "Fully open";
    } else if (option === "closed") {
        customBlindsControl.classList.add("hidden");
        blindsValue.textContent = "0%";
        blindsStatus.textContent = "Fully closed";
    } else if (option === "custom") {
        customBlindsControl.classList.remove("hidden");
        blindsValue.textContent = blindsSlider.value + "%";
        updateBlindsStatus(blindsSlider.value);
    }
}

blindsSlider.addEventListener("input", function () {
    blindsValue.textContent = blindsSlider.value + "%";
    updateBlindsStatus(blindsSlider.value);
});

function updateBlindsStatus(value) {
    value = Number(value);

    if (value === 0) {
        blindsStatus.textContent = "Fully closed";
    } else if (value <= 25) {
        blindsStatus.textContent = "Slightly open";
    } else if (value <= 50) {
        blindsStatus.textContent = "Partially open";
    } else if (value <= 75) {
        blindsStatus.textContent = "Mostly open";
    } else {
        blindsStatus.textContent = "Fully open";
    }
}

function powerOff() {
    // Fade out screen
    document.body.innerHTML = `
      <div style="
        display:flex;
        justify-content:center;
        align-items:center;
        height:100vh;
        background:black;
        color:white;
        font-size:2rem;
        font-family:sans-serif;
      ">
        Powering Off...
      </div>
    `;

    console.log("System powered off");
}
