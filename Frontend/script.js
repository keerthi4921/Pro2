
const API = "http://localhost:8080/api/parking-slots";

let slots = [];

async function loadSlots() {
    try {
        const response = await fetch(API);

        if (!response.ok) throw new Error("Failed to fetch parking slots");

        slots = await response.json();
        updateStats();
        renderSlots();

    } catch (error) {
        document.getElementById("slotContainer").innerHTML =
            `<p class="empty">Unable to connect to backend. Check your Spring Boot server.</p>`;
        console.error(error);
    }
}

function updateStats() {
    document.getElementById("total").textContent = slots.length;

    document.getElementById("available").textContent =
        slots.filter(s => s.slotStatus?.toUpperCase() === "AVAILABLE").length;

    document.getElementById("occupied").textContent =
        slots.filter(s => s.slotStatus?.toUpperCase() === "OCCUPIED").length;

    document.getElementById("maintenance").textContent =
        slots.filter(s => s.slotStatus?.toUpperCase() === "MAINTENANCE").length;
}

function renderSlots() {
    const container = document.getElementById("slotContainer");
    const search = document.getElementById("search").value.toLowerCase();
    const filter = document.getElementById("filter").value;

    const filtered = slots.filter(s => {
        const matchesSearch =
            String(s.slotNumber).toLowerCase().includes(search) ||
            String(s.vehicleNumber || "").toLowerCase().includes(search);

        const matchesFilter =
            filter === "ALL" || s.slotStatus?.toUpperCase() === filter;

        return matchesSearch && matchesFilter;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<p class="empty">No parking slots found.</p>`;
        return;
    }

    container.innerHTML = filtered.map(s => {
        const status = (s.slotStatus || "AVAILABLE").toUpperCase();

        return `
        <div class="slot-card">
            <div class="card-top">
                <span class="slot-icon">🚘</span>
                <span class="status ${status}">${status}</span>
            </div>

            <h3>${escapeHTML(s.slotNumber)}</h3>

            <div class="details">
                Vehicle Type: ${escapeHTML(s.vehicleType)}<br>
                Floor: ${s.parkingFloor}<br>
                Vehicle No: ${escapeHTML(s.vehicleNumber || "Not Assigned")}<br>
                Hourly Rate: ₹${s.hourlyRate}
            </div>

            <div class="actions">
                <button onclick="editSlot(${s.slotId})">✎ Edit</button>
                <button class="delete" onclick="deleteSlot(${s.slotId})">✕ Delete</button>
            </div>
        </div>
        `;
    }).join("");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function openModal() {
    document.getElementById("slotForm").reset();
    document.getElementById("slotId").value = "";
    document.getElementById("modalTitle").textContent = "Add Parking Slot";
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

document.getElementById("slotForm").addEventListener("submit", async e => {
    e.preventDefault();

    const id = document.getElementById("slotId").value;

    const data = {
        slotNumber: document.getElementById("slotNumber").value,
        vehicleType: document.getElementById("vehicleType").value,
        parkingFloor: Number(document.getElementById("parkingFloor").value),
        slotStatus: document.getElementById("slotStatus").value,
        vehicleNumber: document.getElementById("vehicleNumber").value,
        hourlyRate: Number(document.getElementById("hourlyRate").value)
    };

    try {
        const response = await fetch(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        if (!response.ok) throw new Error("Unable to save parking slot");

        alert(id ? "Parking slot updated!" : "Parking slot added!");

        closeModal();
        loadSlots();

    } catch (error) {
        alert(error.message);
    }
});

async function editSlot(id) {
    const s = slots.find(slot => slot.slotId === id);

    if (!s) return;

    document.getElementById("slotId").value = s.slotId;
    document.getElementById("slotNumber").value = s.slotNumber;
    document.getElementById("vehicleType").value = s.vehicleType;
    document.getElementById("parkingFloor").value = s.parkingFloor;
    document.getElementById("slotStatus").value = s.slotStatus;
    document.getElementById("vehicleNumber").value = s.vehicleNumber || "";
    document.getElementById("hourlyRate").value = s.hourlyRate;

    document.getElementById("modalTitle").textContent = "Edit Parking Slot";
    document.getElementById("modal").style.display = "flex";
}

async function deleteSlot(id) {
    if (!confirm("Are you sure you want to delete this parking slot?")) return;

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error("Unable to delete slot");

        alert("Parking slot deleted successfully!");
        loadSlots();

    } catch (error) {
        alert(error.message);
    }
}

loadSlots();
