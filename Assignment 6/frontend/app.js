const API_URL = 'http://localhost:5000/api/vehicles';
const grid = document.getElementById('vehicles-grid');
const form = document.getElementById('add-vehicle-form');

// Fetch and display vehicles on load
async function fetchVehicles() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch data');
        const vehicles = await response.json();
        renderVehicles(vehicles);
    } catch (error) {
        grid.innerHTML = `<div class="loader">Error loading vehicles. Please ensure the backend is running.</div>`;
        console.error(error);
    }
}

// Render vehicles to the DOM
function renderVehicles(vehicles) {
    if (vehicles.length === 0) {
        grid.innerHTML = `<div class="loader">No vehicles listed yet. Be the first!</div>`;
        return;
    }

    grid.innerHTML = vehicles.map(vehicle => `
        <div class="vehicle-card">
            <img src="${vehicle.imageUrl || 'https://via.placeholder.com/300x200?text=No+Image'}" alt="${vehicle.make} ${vehicle.model}" class="vehicle-image" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <div class="vehicle-info">
                <span class="vehicle-type-badge">${vehicle.type}</span>
                <h3 class="vehicle-title">${vehicle.make} ${vehicle.model}</h3>
                <div class="vehicle-price">$${vehicle.price.toLocaleString()}</div>
                <div class="vehicle-meta">
                    <span>Year: ${vehicle.year}</span>
                </div>
                <p class="vehicle-desc">${vehicle.description || 'No description provided.'}</p>
            </div>
        </div>
    `).join('');
}

// Handle form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('button');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Listing...';
    submitBtn.disabled = true;

    const formData = new FormData(form);
    const vehicleData = Object.fromEntries(formData.entries());

    // Basic conversion
    vehicleData.year = parseInt(vehicleData.year);
    vehicleData.price = parseFloat(vehicleData.price);
    
    // Fallback image if empty
    if (!vehicleData.imageUrl) {
        vehicleData.imageUrl = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=400';
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(vehicleData)
        });

        if (!response.ok) throw new Error('Failed to list vehicle');
        
        // Reset form and reload list
        form.reset();
        fetchVehicles();
        
        // Success feedback
        submitBtn.textContent = 'Success!';
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);

    } catch (error) {
        console.error('Error:', error);
        alert('Failed to add vehicle. Ensure the backend server is running.');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// Init
fetchVehicles();
