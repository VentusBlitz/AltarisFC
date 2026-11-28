function validate(event)
{
    if (event) event.preventDefault();
    var usr = document.getElementById("username").value;
    var pass = document.getElementById("password").value;
    if(usr=="ventus" && pass=="vblitz")
    {
        window.location.href = "main.html";
    }
    else{
        alert("Incorrect username or password.");
    }
    return false;
}
