document.addEventListener('DOMContentLoaded', () => {
    const leadsContainer = document.getElementById('leads-container');
    const activeLeadsCount = document.getElementById('active-leads-count');
    const navLinks = document.querySelectorAll('.dashboard-sidebar nav a');
    const sections = document.querySelectorAll('.dashboard-section');

    function renderLeads() {
        const leads = JSON.parse(localStorage.getItem('weddingLeads')) || [];
        
        if (leadsContainer) {
            leadsContainer.innerHTML = ''; // Clear existing leads
            if (leads.length === 0) {
                leadsContainer.innerHTML = '<p>No new leads yet.</p>';
            } else {
                leads.forEach(lead => {
                    const leadCard = document.createElement('div');
                    leadCard.className = 'lead-card';
                    leadCard.innerHTML = `
                        <div>
                            <strong>${lead.name}</strong> - ${lead.phone}<br>
                            Event Date: ${lead.eventDate}
                        </div>
                        <div class="actions">
                            <button class="btn btn-accept" data-id="${lead.id}">Accept</button>
                            <button class="btn btn-decline" data-id="${lead.id}">Decline</button>
                        </div>
                    `;
                    leadsContainer.appendChild(leadCard);
                });
            }
        }

        if (activeLeadsCount) {
            activeLeadsCount.textContent = leads.filter(l => l.status === 'new').length;
        }
    }

    function handleTabSwitch(e) {
        e.preventDefault();
        const targetId = e.target.getAttribute('data-target');

        // Update active link
        navLinks.forEach(link => link.classList.remove('active'));
        e.target.classList.add('active');

        // Update active section
        sections.forEach(section => {
            if (section.id === targetId) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });

        if (targetId === 'leads') {
            renderLeads();
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', handleTabSwitch);
    });
    
    // Initial render
    renderLeads();

    // Add event listeners for accept/decline buttons
    if (leadsContainer) {
        leadsContainer.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            if (!id) return;

            let leads = JSON.parse(localStorage.getItem('weddingLeads')) || [];

            if (e.target.classList.contains('btn-accept')) {
                alert(`Lead ${id} accepted!`);
                // In a real app, you'd update the lead's status
                leads = leads.filter(lead => lead.id != id); // For demo, we remove it
            }
            
            if (e.target.classList.contains('btn-decline')) {
                alert(`Lead ${id} declined.`);
                 leads = leads.filter(lead => lead.id != id); // For demo, we remove it
            }

            localStorage.setItem('weddingLeads', JSON.stringify(leads));
            renderLeads();
        });
    }
    // Profile Handling
    const profileForm = document.getElementById('profile-form');

    function loadProfile() {
        const profile = JSON.parse(localStorage.getItem('vendorProfile'));
        if (profile) {
            if(document.getElementById('business-name')) document.getElementById('business-name').value = profile.businessName || '';
            if(document.getElementById('category')) document.getElementById('category').value = profile.category || '';
            if(document.getElementById('description')) document.getElementById('description').value = profile.description || '';
            if(document.getElementById('base-price')) document.getElementById('base-price').value = profile.basePrice || '';
            if(document.getElementById('contact-phone')) document.getElementById('contact-phone').value = profile.contactPhone || '';
        }
    }

    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const profile = {
                businessName: document.getElementById('business-name').value,
                category: document.getElementById('category').value,
                description: document.getElementById('description').value,
                basePrice: document.getElementById('base-price').value,
                contactPhone: document.getElementById('contact-phone').value
            };
            localStorage.setItem('vendorProfile', JSON.stringify(profile));
            alert('Profile saved successfully!');
        });
        loadProfile();
    }
});
