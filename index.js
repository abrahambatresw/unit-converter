/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

// conversion rates
const feetInMeter = 3.281 // 1 meter = 3.281 feet
const gallonsInLiter = 0.264 // 1 liter = 0.264 gallon
const poundsInKilogram = 2.204 // 1 kilogram = 2.204 pound

// input value
let numToConvert = 20

// DOM elements
const convertBtn = document.getElementById("convert-btn")
const lengthResult = document.getElementById("length-result")
const volumeResult = document.getElementById("volume-result")
const massResult = document.getElementById("mass-result")
const numberInput = document.getElementById("number-input")

// function to standardize rounding
const round = (n) => +n.toFixed(2)

// conversion methods for each unit
const convertTo = {
    feet: (n) => round(n * feetInMeter),
    meters: (n) => round(n / feetInMeter),
    gallons: (n) => round(n * gallonsInLiter),
    liters: (n) => round(n / gallonsInLiter),
    pounds: (n) => round(n * poundsInKilogram),
    kilograms: (n) => round(n / poundsInKilogram)
}

// function that removes the last character of a string
function removeLastChar(text) {
    return text.slice(0, -1)
}

// function that standardizes the text output
function resultTemplate(num, metricUnit, imperialUnit) {
    // divide unit into two: one for the input and the other for output
    let inputMetricUnitText = metricUnit
    let outputMetricUnitText = metricUnit
    let inputImperialUnitText = imperialUnit
    let outputImperialUnitText = imperialUnit
    // remove plural if the corresponding number is just 1
    if (num === 1) {
        if (imperialUnit === "feet") {
            inputImperialUnitText = "foot"
        } else {
            inputMetricUnitText = removeLastChar(inputMetricUnitText)
            inputImperialUnitText = removeLastChar(inputImperialUnitText)
        }
    }
    if (convertTo[imperialUnit](num) === 1) {
        if (imperialUnit === "feet") {
            outputImperialUnitText = "foot"
        } else {
            outputImperialUnitText = removeLastChar(outputImperialUnitText)
        }
    }
    if (convertTo[metricUnit](num) === 1) {
        outputMetricUnitText = removeLastChar(outputMetricUnitText)
    }
    // the actual string template
    return `${num} ${inputMetricUnitText} = ${convertTo[imperialUnit](num)} ${outputImperialUnitText} | ${num} ${inputImperialUnitText} = ${convertTo[metricUnit](num)} ${outputMetricUnitText}`    
}

// function to render conversion text in the DOM
function renderResults(num) {
    lengthResult.textContent = resultTemplate(num, "meters", "feet")
    volumeResult.textContent = resultTemplate(num, "liters", "gallons")
    massResult.textContent = resultTemplate(num, "kilograms", "pounds")
}

renderResults(+numToConvert)

convertBtn.addEventListener("click", () => {
    numToConvert = numberInput.value
    renderResults(+numToConvert)
})


