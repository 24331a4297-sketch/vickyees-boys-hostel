
const ADMIN_UID = "75ec3543-9c8d-4298-8ccf-914128410d54";

async function checkAdmin() {
    const { data: { session }, error } =
        await window.supabaseClient.auth.getSession();

    if (error || !session) {
        window.location.href = "admin.html";
        return false;
    }

    if (session.user.id !== ADMIN_UID) {
        await window.supabaseClient.auth.signOut();
        window.location.href = "admin.html";
        return false;
    }

    return true;
}

async function loadDashboardRooms() {
    const roomSection = document.getElementById("rooms-management");

    const { data, error } = await window.supabaseClient
        .from("rooms")
        .select("*")
        .order("id");

    if (error) {
        roomSection.textContent = "Unable to load rooms: " + error.message;
        return;
    }

    roomSection.innerHTML = "<h2>Room Management</h2>";

    data.forEach(room => {
        const card = document.createElement("div");
        card.style.padding = "20px";
        card.style.marginBottom = "20px";
        card.style.border = "1px solid #ddd";
        card.style.borderRadius = "10px";

        const heading = document.createElement("h3");
        heading.textContent = room.room_type;

        const priceLabel = document.createElement("label");
        priceLabel.textContent = "Monthly price (₹)";

        const priceInput = document.createElement("input");
        priceInput.type = "number";
        priceInput.min = "1";
        priceInput.value = room.monthly_price;

        const totalLabel = document.createElement("label");
        totalLabel.textContent = "Total rooms";

        const totalInput = document.createElement("input");
        totalInput.type = "number";
        totalInput.min = "0";
        totalInput.value = room.total_rooms;

        const bedsLabel = document.createElement("label");
        bedsLabel.textContent = "Available beds (leave blank if unknown)";

        const bedsInput = document.createElement("input");
        bedsInput.type = "number";
        bedsInput.min = "0";
        bedsInput.value = room.available_beds ?? "";

        const saveButton = document.createElement("button");
        saveButton.textContent = "Save Changes";

        const message = document.createElement("p");

        saveButton.addEventListener("click", async () => {
            const price = Number(priceInput.value);
            const total = Number(totalInput.value);
            const bedsText = bedsInput.value.trim();
            const beds = bedsText === "" ? null : Number(bedsText);

            if (
                !Number.isInteger(price) || price <= 0 ||
                !Number.isInteger(total) || total < 0 ||
                (beds !== null && (!Number.isInteger(beds) || beds < 0))
            ) {
                message.textContent = "Please enter valid numbers.";
                return;
            }

            saveButton.disabled = true;
            message.textContent = "Saving...";

            const { data: updatedRoom, error: updateError } =
                await window.supabaseClient
                    .from("rooms")
                    .update({
                        monthly_price: price,
                        total_rooms: total,
                        available_beds: beds
                    })
                    .eq("id", room.id)
                    .select("id")
                    .maybeSingle();

            saveButton.disabled = false;

            if (updateError || !updatedRoom) {
                message.textContent = updateError
                    ? updateError.message
                    : "Update failed. Please check admin permissions.";
                return;
            }

            message.textContent = "Changes saved successfully!";
        });

        card.append(
            heading,
            priceLabel,
            priceInput,
            document.createElement("br"),
            totalLabel,
            totalInput,
            document.createElement("br"),
            bedsLabel,
            bedsInput,
            document.createElement("br"),
            saveButton,
            message
        );

        roomSection.appendChild(card);
    });
}

async function startDashboard() {
    const isAdmin = await checkAdmin();

    if (!isAdmin) return;

    await loadDashboardRooms();
}

document.getElementById("logout-btn").addEventListener("click", async () => {
    await window.supabaseClient.auth.signOut();
    window.location.href = "admin.html";
});

startDashboard();
