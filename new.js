// Add script
<script src="https://cdn.emailjs.com/dist/email.min.js"></script>

// Initialize
emailjs.init("yepafra1@gmail.com");

// Send email
async function handleFormSubmit(event) {
    try {
        await emailjs.sendForm(
            'service_todnqxo',
            'template_qdya359',
            form
        );
        // Show success
    } catch (error) {
        // Show error
    }
}