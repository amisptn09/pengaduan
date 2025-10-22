document.getElementById('complaintForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Simulasi pengiriman (ganti dengan API atau backend nyata)
    const formData = new FormData(this);
    console.log('Pengaduan dikirim:', Object.fromEntries(formData));
    
    // Pesan respons
    document.getElementById('responseMessage').textContent = 'Terima kasih! Pengaduan Anda telah dikirim dan akan diproses.';
    this.reset();
});
