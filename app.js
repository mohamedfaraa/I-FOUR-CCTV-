
const SUPABASE_URL = "https://lwchiklxcbjbtwktslay.supabase.co";
const SUPABASE_KEY = "sb_publishable_sd427yPj89_td6xvYgj6Ew__vQOqkrG";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// ELEMENTS
const year = document.getElementById("year");
const dialog = document.getElementById("loginDialog");
const loginBtn = document.getElementById("loginBtn");
const closeLogin = document.getElementById("closeLogin");
const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const submitAuth = document.getElementById("submitAuth");
const switchAuth = document.getElementById("switchAuth");
const authMessage = document.getElementById("authMessage");

let isRegistering = false;

// CURRENT YEAR
if (year) {
  year.textContent = new Date().getFullYear();
}

// SHOW MESSAGE
function showMessage(message, success = false) {
  authMessage.textContent = message;
  authMessage.style.color = success ? "#35d49a" : "#ff7777";
}

// OPEN LOGIN
if (loginBtn && dialog) {
  loginBtn.addEventListener("click", () => {
    dialog.showModal();
    showMessage("");
  });
}

// CLOSE LOGIN
if (closeLogin && dialog) {
  closeLogin.addEventListener("click", () => {
    dialog.close();
  });
}

// SWITCH LOGIN / REGISTER
if (switchAuth) {
  switchAuth.addEventListener("click", () => {
    isRegistering = !isRegistering;

    authTitle.textContent = isRegistering
      ? "Create Account"
      : "Customer Login";

    submitAuth.textContent = isRegistering
      ? "Create Account"
      : "Login";

    switchAuth.textContent = isRegistering
      ? "Already have an account? Login"
      : "Create New Account";

    fullName.style.display = isRegistering ? "block" : "none";
    fullName.required = isRegistering;

    password.autocomplete = isRegistering
      ? "new-password"
      : "current-password";

    showMessage("");
  });
}

// LOGIN / REGISTER
if (authForm) {
  authForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const userEmail = email.value.trim();
    const userPassword = password.value;
    const name = fullName.value.trim();

    if (isRegistering && !name) {
      showMessage("Please enter your full name.");
      return;
    }

    submitAuth.disabled = true;
    submitAuth.textContent = "Please wait...";

    try {
      if (isRegistering) {
        const { data, error } = await db.auth.signUp({
          email: userEmail,
          password: userPassword,
          options: {
            data: {
              full_name: name
            },
            emailRedirectTo:
              window.location.origin
          }
        });

        if (error) throw error;

        showMessage(
          data.session
            ? "Registration successful. Your account is awaiting admin approval."
            : "Registration received. Check your email to confirm your account. Admin approval is also required.",
          true
        );

        authForm.reset();
        isRegistering = false;
        authTitle.textContent = "Customer Login";
        submitAuth.textContent = "Login";
        switchAuth.textContent = "Create New Account";
        fullName.style.display = "none";
        fullName.required = false;

      } else {
        const { data, error } =
          await db.auth.signInWithPassword({
            email: userEmail,
            password: userPassword
          });

        if (error) throw error;

        const { data: profile, error: profileError } =
          await db
            .from("profiles")
            .select("full_name, role, approval_status")
            .eq("id", data.user.id)
            .single();

        if (profileError) {
          await db.auth.signOut();
          throw new Error(
            "Could not load your account profile. Please contact support."
          );
        }

        if (profile.approval_status !== "approved") {
          await db.auth.signOut();

          const statusMessages = {
            pending: "Your account is waiting for admin approval.",
            rejected: "Your account registration was rejected.",
            suspended: "Your account is suspended. Contact support."
          };

          showMessage(
            statusMessages[profile.approval_status] ||
            "Your account is not approved."
          );

          return;
        }

        showMessage(
          "Login successful! Welcome " +
          (profile.full_name || "Customer") +
          ". Dashboard setup is the next step.",
          true
        );

        loginBtn.textContent =
          profile.role === "super_admin"
            ? "Super Admin"
            : profile.role === "staff"
              ? "Staff Account"
              : "Customer Account";
      }

    } catch (error) {
      showMessage(error.message || "Something went wrong.");
    } finally {
      submitAuth.disabled = false;
      submitAuth.textContent = isRegistering
        ? "Create Account"
        : "Login";
    }
  });
}

// PLAN BUTTONS
document.querySelectorAll(".plan-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan || "Selected Plan";

    alert(
      plan +
      " selected. Subscription checkout will be available after payment gateway setup."
    );
  });
});
