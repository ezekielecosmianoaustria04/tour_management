"use strict";

/* ==========================================
   LOCAL STORAGE KEYS
========================================== */

const CUSTOMER_SESSION_KEY = "ppowCustomerLoggedIn_v1";
const CUSTOMER_PROFILE_KEY = "ppowCustomerProfile_v1";
const ADMIN_SESSION_KEY = "ppowAdminLoggedIn_v1";
const REGISTERED_USERS_KEY = "ppowRegisteredUsers_v1";

/* ==========================================
   DEFAULT DEMO ACCOUNTS
========================================== */

const ADMIN_CREDENTIALS = {
    email: "jeannyveve.cusi@yahoo.com",
    password: "admin123",
    phone: "09171234567"
};

const CUSTOMER_CREDENTIALS = {
    email: "xennkunn@gmail.com",
    password: "user1234",
    phone: "09181234567"
};

/* ==========================================
   LOCAL STORAGE FUNCTIONS
========================================== */

function saveStorage(key, value) {

    localStorage.setItem(
        key,
        JSON.stringify(value)
    );

}

function getRegisteredUsers() {

    const users = JSON.parse(
        localStorage.getItem(REGISTERED_USERS_KEY) || "[]"
    );

    if (!Array.isArray(users)) {
        throw new Error("Invalid registered users data.");
    }

    return users;

}

/* ==========================================
   INITIALIZE LOGIN AND SIGN UP
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("Login JavaScript loaded successfully.");

    const loginTab = document.getElementById("loginTab");
    const signupTab = document.getElementById("signupTab");

    const loginPanel = document.getElementById("loginPanel");
    const signupPanel = document.getElementById("signupPanel");

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    const formTitle = document.getElementById("formTitle");
    const formSubtitle = document.getElementById("formSubtitle");

    const messageBox = document.getElementById("message");

    /* CHECK REQUIRED HTML ELEMENTS */

    if (
        !loginTab ||
        !signupTab ||
        !loginPanel ||
        !signupPanel ||
        !loginForm ||
        !signupForm ||
        !formTitle ||
        !formSubtitle ||
        !messageBox
    ) {

        console.error(
            "Login initialization failed. Missing HTML elements."
        );

        return;

    }

    /* ==========================================
       SHOW SUCCESS OR ERROR MESSAGE
    ========================================== */

    function showMessage(text, type = "error") {

        messageBox.textContent = text;

        messageBox.classList.remove(
            "error",
            "success"
        );

        messageBox.classList.add(type);

        messageBox.hidden = false;

        messageBox.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    }

    function clearMessage() {

        messageBox.textContent = "";

        messageBox.hidden = true;

        messageBox.classList.remove(
            "error",
            "success"
        );

    }

    /* ==========================================
       SWITCH LOGIN AND SIGN UP
    ========================================== */

    function switchForm(type) {

        clearMessage();

        const isSignup = type === "signup";

        loginPanel.hidden = isSignup;

        signupPanel.hidden = !isSignup;

        loginTab.classList.toggle(
            "active",
            !isSignup
        );

        signupTab.classList.toggle(
            "active",
            isSignup
        );

        loginTab.setAttribute(
            "aria-selected",
            String(!isSignup)
        );

        signupTab.setAttribute(
            "aria-selected",
            String(isSignup)
        );

        if (isSignup) {

            formTitle.textContent = "Create Account";

            formSubtitle.textContent =
                "Sign up and start your travel adventure.";

        } else {

            formTitle.textContent = "Welcome!";

            formSubtitle.textContent =
                "Log in to your account to continue.";

        }

    }

    /* ==========================================
       LOGIN TAB
    ========================================== */

    loginTab.addEventListener("click", () => {

        switchForm("login");

    });

    /* ==========================================
       SIGN UP TAB
    ========================================== */

    signupTab.addEventListener("click", () => {

        switchForm("signup");

    });

    /* ==========================================
       BOTTOM LOGIN AND SIGN UP BUTTONS
    ========================================== */

    document.querySelectorAll("[data-switch]")
        .forEach(button => {

            button.addEventListener("click", () => {

                switchForm(button.dataset.switch);

            });

        });

    /* ==========================================
       SHOW AND HIDE PASSWORD
    ========================================== */

    document.querySelectorAll(".toggle-password")
        .forEach(button => {

            button.addEventListener("click", () => {

                const targetId = button.dataset.target;

                const passwordInput =
                    document.getElementById(targetId);

                if (!passwordInput) return;

                const isPassword =
                    passwordInput.type === "password";

                passwordInput.type = isPassword
                    ? "text"
                    : "password";

                button.textContent = isPassword
                    ? "Hide"
                    : "Show";

                button.setAttribute(
                    "aria-label",
                    isPassword
                        ? "Hide password"
                        : "Show password"
                );

            });

        });

    /* ==========================================
       CUSTOMER REGISTRATION
    ========================================== */

    signupForm.addEventListener("submit", event => {

        event.preventDefault();

        clearMessage();

        const fullName = document
            .getElementById("fullName")
            .value.trim();

        const email = document
            .getElementById("signupEmail")
            .value.trim()
            .toLowerCase();

        const contactNo = document
            .getElementById("contactNo")
            .value.trim();

        const password = document
            .getElementById("signupPassword")
            .value;

        const confirmPassword = document
            .getElementById("confirmPassword")
            .value;

        /* ======================================
           REQUIRED FIELDS
        ====================================== */

        if (
            !fullName ||
            !email ||
            !password ||
            !confirmPassword
        ) {

            showMessage(
                "Please complete all required fields."
            );

            return;

        }

        /* ======================================
           FULL NAME VALIDATION
        ====================================== */

        if (fullName.length < 2) {

            showMessage(
                "Please enter your full name."
            );

            return;

        }

        /* ======================================
           EMAIL VALIDATION
        ====================================== */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showMessage(
                "Please enter a valid email address."
            );

            return;

        }

        /* ======================================
           CONTACT NUMBER VALIDATION
        ====================================== */

        const normalizedContact =
            contactNo.replace(/[\s-]/g, "");

        if (
            normalizedContact &&
            !/^(09\d{9}|\+639\d{9})$/.test(normalizedContact)
        ) {

            showMessage(
                "Please enter a valid Philippine mobile number."
            );

            return;

        }

        /* ======================================
           PASSWORD VALIDATION
        ====================================== */

        if (password.length < 8) {

            showMessage(
                "Password must contain at least 8 characters."
            );

            return;

        }

        if (password !== confirmPassword) {

            showMessage(
                "Passwords do not match."
            );

            return;

        }

        /* ======================================
           SAVE NEW CUSTOMER ACCOUNT
        ====================================== */

        try {

            const registeredUsers =
                getRegisteredUsers();

            /* CHECK DUPLICATE EMAIL */

            const emailExists =
                registeredUsers.some(user =>

                    String(user.email || "")
                        .trim()
                        .toLowerCase() === email

                );

            if (
                emailExists ||
                email === ADMIN_CREDENTIALS.email.toLowerCase() ||
                email === CUSTOMER_CREDENTIALS.email.toLowerCase()
            ) {

                showMessage(
                    "This email address is already registered."
                );

                return;

            }

            /* NEW CUSTOMER INFORMATION */

            const newCustomer = {

                id: Date.now(),

                name: fullName,

                fullName: fullName,

                email: email,

                contactNo: normalizedContact,

                password: password,

                role: "customer",

                status: "active",

                createdAt: new Date().toISOString()

            };

            registeredUsers.push(newCustomer);

            /* SAVE TO LOCAL STORAGE */

            saveStorage(
                REGISTERED_USERS_KEY,
                registeredUsers
            );

            /* CLEAR REGISTRATION FORM */

            signupForm.reset();

            /* RESET PASSWORD VISIBILITY */

            signupForm.querySelectorAll(".toggle-password")
                .forEach(button => {

                    const input = document.getElementById(
                        button.dataset.target
                    );

                    if (input) {
                        input.type = "password";
                    }

                    button.textContent = "Show";

                    button.setAttribute(
                        "aria-label",
                        "Show password"
                    );

                });

            /* RETURN TO LOGIN */

            switchForm("login");

            document.getElementById("loginEmail")
                .value = email;

            document.getElementById("loginPassword")
                .value = "";

            showMessage(
                "Account created successfully! You may now log in.",
                "success"
            );

            console.log(
                "Customer registration successful."
            );

        } catch (error) {

            console.error(
                "Registration error:",
                error
            );

            showMessage(
                "Unable to create your account. Please try again."
            );

        }

    });

    /* ==========================================
       CUSTOMER LOGIN SESSION
    ========================================== */

    function loginCustomer(customer) {

        saveStorage(
            CUSTOMER_SESSION_KEY,
            true
        );

        saveStorage(
            ADMIN_SESSION_KEY,
            false
        );

        saveStorage(
            CUSTOMER_PROFILE_KEY,
            {

                id: customer.id || null,

                name:
                    customer.name ||
                    customer.fullName ||
                    "Customer",

                fullName:
                    customer.fullName ||
                    customer.name ||
                    "Customer",

                email: customer.email,

                contactNo: customer.contactNo || "",

                role: "customer",

                loggedInAt: new Date().toISOString()

            }
        );

        window.location.href = "index.html";

    }

    /* ==========================================
       OTP VERIFICATION (ADMIN AND CUSTOMER LOGIN)
    ========================================== */

    const OTP_LENGTH = 5;
    const OTP_EXPIRY_MS = 5 * 60 * 1000;
    const OTP_MAX_ATTEMPTS = 3;
    const OTP_RESEND_COOLDOWN_MS = 30 * 1000;

    /* DEMO ONLY: no SMS service is connected yet, so the code is always 12345.
       Replace generateOtpCode() and sendOtpCode() with the real backend later. */
    const OTP_DEMO_CODE = "12345";

    const otpForm = document.getElementById("otpForm");
    const otpBoxes = Array.from(document.querySelectorAll(".otp-digit"));
    const otpSentTo = document.getElementById("otpSentTo");
    const otpResend = document.getElementById("otpResend");
    const otpCancel = document.getElementById("otpCancel");

    /* Kept in memory only, never in localStorage */
    let pendingOtp = null;
    let resendAvailableAt = 0;

    function generateOtpCode() {

        return OTP_DEMO_CODE;

    }

    function maskPhone(phone) {

        const digits = String(phone || "").replace(/\D/g, "");

        if (digits.length < 4) {
            return "****";
        }

        const hidden = "*".repeat(Math.max(0, digits.length - 6));

        return digits.slice(0, 4) + hidden + digits.slice(-2);

    }

    /* Replace this body with a call to your backend (SMS API).
       The code must be sent by the server, never generated only in the browser. */
    async function sendOtpCode(phone, code) {

        console.log("Verification code sent to", maskPhone(phone));

        return true;

    }

    function getOtpValue() {

        return otpBoxes.map(box => box.value).join("");

    }

    function clearOtpBoxes() {

        otpBoxes.forEach(box => {
            box.value = "";
        });

    }

    /* Move between boxes automatically, handle backspace and paste */
    otpBoxes.forEach((box, index) => {

        box.addEventListener("input", () => {

            box.value = box.value.replace(/\D/g, "").slice(-1);

            if (box.value && index < otpBoxes.length - 1) {
                otpBoxes[index + 1].focus();
            }

        });

        box.addEventListener("keydown", event => {

            if (event.key === "Backspace" && !box.value && index > 0) {
                otpBoxes[index - 1].focus();
            }

        });

        box.addEventListener("paste", event => {

            event.preventDefault();

            const digits = (event.clipboardData.getData("text") || "")
                .replace(/\D/g, "")
                .slice(0, OTP_LENGTH);

            digits.split("").forEach((digit, i) => {
                otpBoxes[i].value = digit;
            });

            otpBoxes[Math.min(digits.length, OTP_LENGTH - 1)].focus();

        });

    });

    /* Captcha tokens are single-use, so reset the widget after each attempt */
    function resetCaptcha() {

        try {

            if (window.grecaptcha) {
                grecaptcha.reset();
            }

        } catch (error) {

            console.error("reCAPTCHA reset error:", error);

        }

    }

    function showOtpStep(show) {

        Array.from(loginPanel.children).forEach(element => {

            if (element !== otpForm) {
                element.hidden = show;
            }

        });

        if (!show) {
            resetCaptcha();
        }

        otpForm.hidden = !show;

        if (show) {

            formTitle.textContent = "Verify Your Login";

            formSubtitle.textContent =
                "Enter the verification code to continue.";

        } else {

            formTitle.textContent = "Welcome!";

            formSubtitle.textContent =
                "Log in to your account to continue.";

        }

    }

    async function requestOtp(phone, onVerified) {

        clearMessage();

        const code = generateOtpCode();

        pendingOtp = {
            code: code,
            phone: phone,
            onVerified: onVerified,
            expiresAt: Date.now() + OTP_EXPIRY_MS,
            attempts: 0
        };

        try {

            await sendOtpCode(phone, code);

        } catch (error) {

            console.error("OTP send error:", error);

            pendingOtp = null;

            showMessage("Unable to send the verification code. Please try again.");

            return;

        }

        resendAvailableAt = Date.now() + OTP_RESEND_COOLDOWN_MS;

        otpSentTo.textContent = maskPhone(phone);

        clearOtpBoxes();

        showOtpStep(true);

        otpBoxes[0].focus();

        showMessage("A verification code was sent to your phone number.", "success");

    }

    function completeAdminLogin() {

        saveStorage(ADMIN_SESSION_KEY, true);

        saveStorage(CUSTOMER_SESSION_KEY, false);

        localStorage.removeItem(CUSTOMER_PROFILE_KEY);

        window.location.href = "admin.html";

    }

    otpForm.addEventListener("submit", event => {

        event.preventDefault();

        clearMessage();

        if (!pendingOtp) {

            showOtpStep(false);

            return;

        }

        if (Date.now() > pendingOtp.expiresAt) {

            showMessage("This code has expired. Please request a new one.");

            return;

        }

        const entered = getOtpValue();

        if (!new RegExp(`^\\d{${OTP_LENGTH}}$`).test(entered)) {

            showMessage("Please enter the 5-digit code.");

            return;

        }

        if (entered !== pendingOtp.code) {

            pendingOtp.attempts++;

            const left = OTP_MAX_ATTEMPTS - pendingOtp.attempts;

            if (left <= 0) {

                pendingOtp = null;

                showOtpStep(false);

                showMessage("Too many incorrect attempts. Please log in again.");

                return;

            }

            showMessage("Incorrect code. " + left + " attempt(s) left.");

            return;

        }

        const finish = pendingOtp.onVerified;

        pendingOtp = null;

        finish();

    });

    otpResend.addEventListener("click", () => {

        if (!pendingOtp) return;

        const wait = resendAvailableAt - Date.now();

        if (wait > 0) {

            showMessage(
                "Please wait " + Math.ceil(wait / 1000) +
                " seconds before requesting a new code."
            );

            return;

        }

        requestOtp(pendingOtp.phone, pendingOtp.onVerified);

    });

    otpCancel.addEventListener("click", () => {

        pendingOtp = null;

        showOtpStep(false);

        clearMessage();

    });

    /* ==========================================
       LOGIN FORM
    ========================================== */

    loginForm.addEventListener("submit", event => {

        event.preventDefault();

        clearMessage();

        const email = document
            .getElementById("loginEmail")
            .value.trim()
            .toLowerCase();

        const password = document
            .getElementById("loginPassword")
            .value;

        /* RECAPTCHA CHECK */

        let captchaToken = "";

        try {

            captchaToken = window.grecaptcha
                ? grecaptcha.getResponse()
                : "";

        } catch (error) {

            console.error("reCAPTCHA error:", error);

        }

        if (!captchaToken) {

            showMessage("Please complete the reCAPTCHA first.");

            return;

        }

        /* REQUIRED FIELDS */

        if (!email || !password) {

            showMessage(
                "Please enter your email address and password."
            );

            return;

        }

        try {

            /* ==================================
               ADMIN LOGIN
            ================================== */

            if (
                email === ADMIN_CREDENTIALS.email.toLowerCase() &&
                password === ADMIN_CREDENTIALS.password
            ) {

                requestOtp(ADMIN_CREDENTIALS.phone, completeAdminLogin);

                return;

            }

            /* ==================================
               DEFAULT CUSTOMER LOGIN
            ================================== */

            if (
                email === CUSTOMER_CREDENTIALS.email.toLowerCase() &&
                password === CUSTOMER_CREDENTIALS.password
            ) {

                requestOtp(CUSTOMER_CREDENTIALS.phone, () => loginCustomer({

                    id: "demo-customer",

                    name: "Xenn Kunn",

                    email: CUSTOMER_CREDENTIALS.email,

                    contactNo: ""

                }));

                return;

            }

            /* ==================================
               REGISTERED CUSTOMER LOGIN
            ================================== */

            const registeredUsers =
                getRegisteredUsers();

            const matchedUser =
                registeredUsers.find(user =>

                    String(user.email || "")
                        .trim()
                        .toLowerCase() === email &&

                    String(user.password || "") === password

                );

            if (matchedUser) {

                /* CHECK ACCOUNT STATUS */

                if (
                    matchedUser.status &&
                    matchedUser.status !== "active"
                ) {

                    showMessage(
                        "Your account is inactive. Please contact the administrator."
                    );

                    return;

                }

                requestOtp(matchedUser.contactNo || "", () => loginCustomer(matchedUser));

                return;

            }

            /* INVALID LOGIN */

            showMessage(
                "Invalid email address or password."
            );

        } catch (error) {

            console.error(
                "Login error:",
                error
            );

            showMessage(
                "Unable to log in. Please try again."
            );

        }

    });

    /* ==========================================
       FORGOT PASSWORD
    ========================================== */

    const forgotPassword =
        document.getElementById("forgotPassword");

    if (forgotPassword) {

        forgotPassword.addEventListener("click", () => {

            showMessage(
                "Password recovery is not yet available. Please contact the travel agency."
            );

        });

    }

    /* ==========================================
       GOOGLE AND FACEBOOK AUTHENTICATION
    ========================================== */

    document.querySelectorAll(".social-btn")
        .forEach(button => {

            button.addEventListener("click", () => {

                const provider =
                    button.dataset.provider;

                showMessage(
                    provider +
                    " authentication is not yet connected."
                );

            });

        });

    /* ==========================================
       DEFAULT DISPLAY
    ========================================== */

    switchForm("login");

    console.log(
        "Login and Sign Up initialized successfully."
    );

});
