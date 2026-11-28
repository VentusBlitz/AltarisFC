// ------------------------------------------------------------
// Login check. The username/password are NOT stored here, only a
// salted PBKDF2 hash of "username:password".
// To change the login, open hash-tool.html on your computer, type the
// new username + password, and paste the hash it gives you below.
// ------------------------------------------------------------
var AUTH_SALT = "altaris-fc-7Qx2mK9v";
var AUTH_ITERATIONS = 200000;
var AUTH_HASH = "6c884731a4dcfab53d074b3fd1f010d920633f9f4a41154937ca914eb1662073";
async function hashLogin(usr, pass)
{
    var enc = new TextEncoder();
    var key = await crypto.subtle.importKey("raw", enc.encode(usr + ":" + pass), "PBKDF2", false, ["deriveBits"]);
    var bits = await crypto.subtle.deriveBits(
        { name: "PBKDF2", salt: enc.encode(AUTH_SALT), iterations: AUTH_ITERATIONS, hash: "SHA-256" },
        key, 256);
    return Array.from(new Uint8Array(bits)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
}

function validate(event)
{
    if (event) event.preventDefault();
    var usr = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if (!window.crypto || !crypto.subtle) {
        alert("Login needs a secure (https) connection.");
        return false;
    }
    hashLogin(usr, pass).then(function (hash) {
        if (hash === AUTH_HASH) {
            try { sessionStorage.setItem("altarisAuth", "1"); } catch (e) {}
            window.location.href = "main.html";
        } else {
            alert("Incorrect username or password.");
        }
    });
    return false;
}
