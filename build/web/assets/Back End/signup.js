async function signUp() {
    const fullName = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;


    const signup = {
        fullName: fullName,
        email: email,
        password: password
    };

    const signUpJson = JSON.stringify(signUp);

    const resposne = await fetch(
            "SignUp",
            {
                body: signUpJson,
                method: "POST",
                header: {
                    "Content-Type": "application/json"
                }
            }
    );
}
