const SUPABASE_URL = "https://lwchiklxcbjbtwktslay.supabase.co";

// Use the same public publishable key already used in app.js

const SUPABASE_KEY = "sb_publishable_sd427yPj89_td6xvYgj6Ew__vQOqkrG";

const adminDB = window.supabase.createClient(

  SUPABASE_URL,

  SUPABASE_KEY

);

async function checkAdminAccess() {

  const { data: { user }, error } =

    await adminDB.auth.getUser();

  if (error || !user) {

    window.location.replace("/");

    return;

  }

  const { data: profile, error: profileError } =

    await adminDB

      .from("profiles")

      .select("role, approval_status")

      .eq("id", user.id)

      .single();

  if (

    profileError ||

    !profile ||

    profile.role !== "super_admin" ||

    profile.approval_status !== "approved"

  ) {

    alert("Access denied. Super Admin only.");

    await adminDB.auth.signOut();

    window.location.replace("/");

    return;

  }

  document.body.style.visibility = "visible";

}

document.addEventListener("DOMContentLoaded", () => {

  document.body.style.visibility = "hidden";

  checkAdminAccess();

  document

    .getElementById("adminLogout")

    ?.addEventListener("click", async () => {

      await adminDB.auth.signOut();

      window.location.replace("/");

    });

});
