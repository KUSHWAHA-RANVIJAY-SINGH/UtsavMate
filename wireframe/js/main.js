document.addEventListener('DOMContentLoaded', () => {
    const leadForm = document.getElementById('lead-form');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const lead = {
                id: Date.now(),
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                eventDate: document.getElementById('event-date').value,
                vendor: 'Rockstar DJ', // This would be dynamic in a real app
                status: 'new'
            };

            // Retrieve existing leads or initialize a new array
            let leads = JSON.parse(localStorage.getItem('weddingLeads')) || [];
            
            // Add the new lead
            leads.push(lead);

            // Save back to localStorage
            localStorage.setItem('weddingLeads', JSON.stringify(leads));

            alert('Quote request sent!');
            leadForm.reset();
        });
    }
});
