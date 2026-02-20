

function generatePassword() {
    let password_length = document.getElementById("password-length").value;
   const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
   const lowercase = "abcdefghijklmnopqrstuvwxyz";
   const numbers = "0123456789";
   const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
   let useUppercase = document.getElementById("uppercase");
    let useLowercase = document.getElementById("lowercase");
    let useNumbers = document.getElementById("numbers");
    let useSymbols = document.getElementById("symbols");
    const preferences = [useUppercase, useLowercase, useNumbers, useSymbols];

    // Filter out the selected character sets
    if (useUppercase.checked) {
        preferences.push(uppercase);
    }
     if (useLowercase.checked) {
        preferences.push(lowercase);
    }
     if (useNumbers.checked) {
        preferences.push(numbers);
    }
    if (useSymbols.checked) {
        preferences.push(symbols);
    }
    if(!useUppercase.checked && !useLowercase.checked && !useNumbers.checked && !useSymbols.checked){
        alert("Please select at least one character type!");
        return;
    }
    let pwdcategory = preferences.slice(4); // Extract only the character sets
    let chars = pwdcategory.join("");

   
    var password = "";      
    for (var i = 0; i < password_length; i++) {
      password+=chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById("Genpwd").textContent = password;
}
