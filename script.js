
async function loadRooms() {
    const roomContainer = document.getElementById("room-container");

    const { data, error } = await window.supabaseClient
        .from("rooms")
        .select("*")
        .order("id");

    if (error) {
        console.error("Error loading rooms:", error.message);
        roomContainer.innerHTML = "<p>Unable to load room details. Please try again later.</p>";
        return;
    }

    roomContainer.innerHTML = "";

    const roomImages = [
        "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600",
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600"
    ];

    data.forEach((room, index) => {
        const availability = room.available_beds === null
            ? "Please enquire"
            : room.available_beds;

        const roomCard = document.createElement("div");
        roomCard.className = "room-card";

        const image = document.createElement("img");
        image.src = roomImages[index % roomImages.length];
        image.alt = room.room_type;

        const heading = document.createElement("h3");
        heading.textContent = `${room.room_type} Room`;

        const description = document.createElement("p");
        description.textContent = "Comfortable shared accommodation.";

        const price = document.createElement("span");
        price.textContent = `₹${room.monthly_price.toLocaleString("en-IN")} / person / month`;

        const totalRooms = document.createElement("p");
        totalRooms.textContent = `Total rooms: ${room.total_rooms}`;

        const beds = document.createElement("p");
        beds.textContent = `Available beds: ${availability}`;

        roomCard.append(image, heading, description, price, totalRooms, beds);
        roomContainer.appendChild(roomCard);
    });
}

loadRooms();
