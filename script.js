// function generatePass () {
//     const length = 10;
    
//     const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
//     let pass = "";

//     for(let i = 0; i< length; i++) {
//         const randomIndex = Math.floor(Math.random() * characters.length);

//         pass += characters[randomIndex];
//     }

//     document.getElementById("password").value = pass;

// }

// function copyPass () {
//     const passField = document.getElementById("password");
//     passField = Select();
//     navigator.clipboard.writeText(passField.value);
//     alert("Password copied to Clipboard!");
// } 

function generatePass() {
    const length = 10;

    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

    let pass = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);

        pass += characters[randomIndex];
    }

    document.getElementById("password").value = pass;
}

function copyPass() {
    const passField = document.getElementById("password");

    navigator.clipboard.writeText(passField.value);

    alert("Password copied to Clipboard!");
}

