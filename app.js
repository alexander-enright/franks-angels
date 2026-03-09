// Franks Angels - Youth Baseball Fields App

const baseballFields = [
    {
        id: 1,
        name: "Sunset Community Park",
        location: "Stockton, CA",
        image: "https://images.unsplash.com/photo-1471295252802-7708b763f38e?w=800&h=600&fit=crop",
        healthRating: 92,
        healthLabel: "Excellent",
        healthClass: "excellent",
        surface: "Natural Grass",
        dugouts: "Covered",
        fencing: "New Chain Link",
        lights: "LED Lighting",
        lastMaintenance: "2 weeks ago"
    },
    {
        id: 2,
        name: "Riverside Youth Field",
        location: "Sacramento, CA",
        image: "https://images.unsplash.com/photo-1504305754058-2f08ccd89a0a?w=800&h=600&fit=crop",
        healthRating: 78,
        healthLabel: "Good",
        healthClass: "good",
        surface: "Natural Grass",
        dugouts: "Partial Cover",
        fencing: "Standard",
        lights: "No Lighting",
        lastMaintenance: "1 month ago"
    },
    {
        id: 3,
        name: "Miller Park",
        location: "Berkeley, CA",
        image: "https://images.unsplash.com/photo-1597319327172-0b88d50b036f?w=800&h=600&fit=crop",
        healthRating: 45,
        healthLabel: "Needs Work",
        healthClass: "needs-work",
        surface: "Mixed Surface",
        dugouts: "Open Bench",
        fencing: "Needs Repair",
        lights: "No Lighting",
        lastMaintenance: "3 months ago"
    },
    {
        id: 4,
        name: "Franklin Sports Complex",
        location: "San Jose, CA",
        image: "https://images.unsplash.com/photo-1562077772-3be1dd27f7f7?w=800&h=600&fit=crop",
        healthRating: 95,
        healthLabel: "Excellent",
        healthClass: "excellent",
        surface: "Premium Turf",
        dugouts: "Enclosed with Benches",
        fencing: "New Chain Link",
        lights: "LED Lighting",
        lastMaintenance: "1 week ago"
    },
    {
        id: 5,
        name: "Maplewood Park",
        location: "Palo Alto, CA",
        image: "https://images.unsplash.com/photo-1534234828563-0253171e5e3a?w=800&h=600&fit=crop",
        healthRating: 68,
        healthLabel: "Good",
        healthClass: "good",
        surface: "Natural Grass",
        dugouts: "Covered",
        fencing: "Standard",
        lights: "No Lighting",
        lastMaintenance: "6 weeks ago"
    },
    {
        id: 6,
        name: "Hilltop Baseball Field",
        location: "San Francisco, CA",
        image: "https://images.unsplash.com/photo-1516731415730-0f10997898ad?w=800&h=600&fit=crop",
        healthRating: 35,
        healthLabel: "Needs Work",
        healthClass: "needs-work",
        surface: "Worn Dirt/Grass",
        dugouts: "Open Bench",
        fencing: "Damaged",
        lights: "Broken",
        lastMaintenance: "6 months ago"
    }
];

function createFieldCard(field) {
    return `
        <div class="field-card" data-field-id="${field.id}">
            <img src="${field.image}" alt="${field.name}" class="field-image" onerror="this.src='images/sunset-park.jpeg'">
            <div class="field-content">
                <h2 class="field-name">${field.name}</h2>
                <div class="field-location">
                    <span>📍</span>
                    <span>${field.location}</span>
                </div>
                
                <div class="health-rating">
                    <span class="health-label">Field Health Rating</span>
                    <div class="health-bar-container">
                        <div class="health-bar ${field.healthClass}" style="width: ${field.healthRating}%">
                            <span class="health-text">${field.healthLabel}</span>
                        </div>
                    </div>
                </div>
                
                <div class="field-details">
                    <div class="detail-item">
                        <span class="detail-label">Surface:</span>
                        <span class="detail-value">${field.surface}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Dugouts:</span>
                        <span class="detail-value">${field.dugouts}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Fencing:</span>
                        <span class="detail-value">${field.fencing}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Lighting:</span>
                        <span class="detail-value">${field.lights}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Last Maintenance:</span>
                        <span class="detail-value">${field.lastMaintenance}</span>
                    </div>
                </div>
                
                <button class="donate-btn" onclick="handleDonate('${field.name}', ${field.id})">
                    Donate to This Field
                </button>
            </div>
        </div>
    `;
}

function renderFields() {
    const container = document.getElementById('fieldsContainer');
    if (container) {
        container.innerHTML = baseballFields.map(field => createFieldCard(field)).join('');
    }
}

function handleDonate(fieldName, fieldId) {
    const donationAmount = prompt(
        `Thank you for supporting ${fieldName}!\n\nEnter donation amount (example amounts: $10, $25, $50, $100):`,
        "25"
    );
    
    if (donationAmount && donationAmount.trim() !== '') {
        alert(
            `🎉 Thank you for your generosity!\n\n` +
            `Field: ${fieldName}\n` +
            `Donation Amount: $${donationAmount}\n\n` +
            `In a production app, this would redirect to a secure payment page.\n` +
            `Your donation helps maintain and improve youth baseball fields!`
        );
        
        console.log(`Donation initiated: $${donationAmount} for field ID ${fieldId}`);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    renderFields();
    console.log('🌳 Franks Angels app loaded successfully!');
    console.log(`📊 Loaded ${baseballFields.length} baseball fields`);
});
