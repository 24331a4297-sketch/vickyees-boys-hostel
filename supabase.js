
const supabaseUrl = "https://jfkxsdmgftmsgevghrih.supabase.co";
const supabaseKey = "sb_publishable_e3_bD1ix0eiSXYlDQeM8jQ_cMn_kTIl";

window.supabaseClient = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);

console.log("Supabase client created!");