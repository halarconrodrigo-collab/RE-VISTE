
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    onAuthStateChanged,
    signOut,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// CONFIGURACIÓN DE FIREBASE
const firebaseConfig = {
    apiKey: "AIzaSyBMl_J_Y_xC-rXtdKnhCtSEtR7LttqW8A",
    authDomain: "re-viste.firebaseapp.com",
    projectId: "re-viste",
    storageBucket: "re-viste.firebasestorage.app",
    messagingSenderId: "64403448256",
    appId: "1:64403448256:web:e669f6705b440fb5c2a825",
    measurementId: "G-HJ4QWF44M7"
};

// INICIAR FIREBASE
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// ELEMENTOS HTML
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const googleButton = document.getElementById("googleLogin");
const logoutButton = document.getElementById("logoutButton");
const authMessage = document.getElementById("authMessage");
const userInfo = document.getElementById("userInfo");

// MOSTRAR MENSAJES
function showMessage(message) {
    if (authMessage) {
        authMessage.textContent = message;
    }
}

// CREAR CUENTA
if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("registerName")?.value.trim();
        const email = document.getElementById("registerEmail")?.value.trim();
        const password = document.getElementById("registerPassword")?.value;

        if (!name || !email || !password) {
            showMessage("Completa todos los campos.");
            return;
        }

        try {
            const result = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(result.user, {
                displayName: name
            });

            showMessage("¡Tu cuenta RE-VISTE fue creada correctamente!");
            registerForm.reset();

        } catch (error) {
            showMessage(getErrorMessage(error.code));
        }
    });
}

// INICIAR SESIÓN CON CORREO
if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("loginEmail")?.value.trim();
        const password = document.getElementById("loginPassword")?.value;

        try {
            await signInWithEmailAndPassword(auth, email, password);

            showMessage("¡Bienvenido nuevamente a RE-VISTE!");
            loginForm.reset();

        } catch (error) {
            showMessage(getErrorMessage(error.code));
        }
    });
}

// INICIAR SESIÓN CON GOOGLE
if (googleButton) {
    googleButton.addEventListener("click", async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            showMessage("¡Ingresaste con Google correctamente!");

        } catch (error) {
            showMessage(getErrorMessage(error.code));
        }
    });
}

// CERRAR SESIÓN
if (logoutButton) {
    logoutButton.addEventListener("click", async () => {
        try {
            await signOut(auth);
            showMessage("Has cerrado sesión.");

        } catch (error) {
            showMessage("No se pudo cerrar la sesión.");
        }
    });
}

// DETECTAR SI HAY UNA SESIÓN ACTIVA
onAuthStateChanged(auth, (user) => {
    if (user) {
        if (userInfo) userInfo.hidden = false;
        if (registerForm) registerForm.hidden = true;
        if (loginForm) loginForm.hidden = true;
        if (googleButton) googleButton.hidden = true;

        const welcomeUser = document.getElementById("welcomeUser");
        const userEmail = document.getElementById("userEmail");

        if (welcomeUser) {
            welcomeUser.textContent =
                "¡Hola, " + (user.displayName || "cliente") + "!";
        }

        if (userEmail) {
            userEmail.textContent = user.email || "";
        }

    } else {
        if (userInfo) userInfo.hidden = true;
        if (registerForm) registerForm.hidden = false;
        if (loginForm) loginForm.hidden = false;
        if (googleButton) googleButton.hidden = false;
    }
});

// TRADUCIR ERRORES
function getErrorMessage(code) {
    const messages = {
        "auth/email-already-in-use":
            "Este correo ya tiene una cuenta.",

        "auth/invalid-email":
            "El correo electrónico no es válido.",

        "auth/weak-password":
            "La contraseña debe tener al menos 6 caracteres.",

        "auth/invalid-credential":
            "Correo o contraseña incorrectos.",

        "auth/popup-closed-by-user":
            "Cerraste la ventana de Google.",

        "auth/operation-not-allowed":
            "Este método de acceso no está activado en Firebase.",

        "auth/network-request-failed":
            "Revisa tu conexión a internet.",

        "auth/unauthorized-domain":
            "Este dominio todavía no está autorizado en Firebase."
    };

    return messages[code] ||
        "Ocurrió un error. Inténtalo nuevamente.";
}
