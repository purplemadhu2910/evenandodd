function checkNumber() {
            let num = document.getElementById("numberInput").value;
            let resultText = "";

            if (num === "") {
                resultText = "Please enter a number.";
            } else if (num % 2 === 0) {
                resultText = "The number " + num + " is Even.";
            } else {
                resultText = "The number " + num + " is Odd.";
            }

            document.getElementById("result").innerText = resultText;
        }