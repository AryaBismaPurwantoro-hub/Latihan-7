function updateClock() {
    const now = new Date();
    
    // Opsi untuk format Jam (contoh: 14:30:59 PM)
    const timeOptions = { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        hour12: true 
    };
    
    // Opsi untuk format Tanggal (contoh: Rabu, 5 Nov 2025)
    const dateOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    };

    // Ambil waktu dan tanggal sesuai format lokal Indonesia (id-ID)
    const timeString = now.toLocaleTimeString('id-ID', timeOptions);
    const dateString = now.toLocaleDateString('id-ID', dateOptions);

    // Gabungkan waktu dan tanggal dengan baris baru
    const dateTimeString = `${timeString}\n${dateString}`;
    
    // Perbarui elemen HTML dengan jam dan tanggal
    document.getElementById('digital-clock').innerText = dateTimeString;
}

// Panggil fungsi updateClock segera setelah dimuat
updateClock();

// Atur agar fungsi updateClock dipanggil setiap 1000 milidetik (1 detik)
setInterval(updateClock, 1000);