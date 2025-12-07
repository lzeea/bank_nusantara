// State Management
let queueState = {
  Teller: 0,
  CS: 0,
};

let currentTicket = {
  type: "",
  number: "",
  serviceName: "",
};

// Initialize or load state (optional: local storage could be added here for persistence)

function selectService(serviceType) {
  // Increment Queue Number
  queueState[serviceType]++;

  // Format Number (e.g., T-001, C-005)
  const prefix = serviceType === "Teller" ? "T" : "C";
  const number = String(queueState[serviceType]).padStart(3, "0");
  const formattedNumber = `${prefix}-${number}`;
  const serviceName = serviceType === "Teller" ? "Teller" : "Customer Service";

  // Update Current Ticket State
  currentTicket = {
    type: serviceType,
    number: formattedNumber,
    serviceName: serviceName,
    timestamp: new Date().toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "medium",
    }),
  };

  // Update UI
  document.getElementById("queueNumberDisplay").innerText = formattedNumber;
  document.getElementById("serviceTypeDisplay").innerText = serviceName;

  // Update Timestamp in Modal (Create element if not exists)
  let timestampDisplay = document.getElementById("timestampDisplay");
  if (!timestampDisplay) {
    timestampDisplay = document.createElement("p");
    timestampDisplay.id = "timestampDisplay";
    document.querySelector(".modal-header").appendChild(timestampDisplay);
  }
  timestampDisplay.innerText = currentTicket.timestamp;

  // Generate QR Code (Hidden on screen, visible in print)
  generateQRCode(`Nomor: ${formattedNumber}\nLayanan: ${serviceName}\nWaktu: ${currentTicket.timestamp}`);

  // Show Modal
  const modal = document.getElementById("ticketModal");
  modal.classList.remove("hidden");
}

function generateQRCode(text) {
    const qrContainer = document.getElementById('qrcode');
    qrContainer.innerHTML = ''; // Clear previous

    try {
        new QRCode(qrContainer, {
            text: text,
            width: 128,
            height: 128,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    } catch (e) {
        console.error("Error generating QR Code:", e);
    }
}

function closeModal() {
  const modal = document.getElementById("ticketModal");
  modal.classList.add("hidden");
}

// Close modal when clicking outside
window.onclick = function (event) {
  const modal = document.getElementById("ticketModal");
  if (event.target == modal) {
    closeModal();
  }
};

function printTicket() {
  // Simple print simulation
  window.print();
  // In a real kiosk, this would send data to a thermal printer
  alert("Sedang mencetak nomor antrian " + currentTicket.number + "...");
}
