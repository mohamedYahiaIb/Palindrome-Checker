const textInput = document.getElementById('text-input');
const checkButton = document.getElementById('check-btn');
const result = document.getElementById('result');

// Check for empty input
const emptyInput = () => {
    if (textInput.value === "") {
        alert("Please input a value");
        return true;
    }
    return false;
}

// Check for one letter/digit
const oneLetter = (str) => {
    if (str.length === 1 && /^[A-Za-z0-9]$/.test(str)) {
        result.textContent = textInput.value + " is a palindrome";
        return true;
    }
    return false;
}

// Main palindrome check
const isPalindrome = () => {
    const original = textInput.value;

    // Empty input alert
    if (emptyInput()) return;

    // Only symbols check
    if (/^[^A-Za-z0-9]+$/.test(original)) {
        result.textContent = original + " is a palindrome";
        return;
    }

    // Clean the string: remove non-alphanumeric and make lowercase
    const cleanStr = original.replace(/[^A-Za-z0-9]/g, "").toLowerCase();

    // One letter/digit check after cleaning
    if (oneLetter(cleanStr)) return;

    // Reverse cleaned string
    const reversedStr = cleanStr.split("").reverse().join("");

    // Normal palindrome check
    if (cleanStr === reversedStr && cleanStr.length > 0) {
        result.textContent = original + " is a palindrome";
    } else {
        result.textContent = original + " is not a palindrome";
    }
}

// Event listeners
checkButton.addEventListener("click", isPalindrome);

textInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkButton.click();
    }
});