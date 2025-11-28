function hitungBMI() {
    // Ambil nilai dari input HTML
    const beratInput = document.getElementById('berat').value;
    const tinggiInput = document.getElementById('tinggi').value;
    const hasilBmiElement = document.getElementById('hasil-bmi');
    const kategoriBmiElement = document.getElementById('kategori-bmi');

    // Validasi input
    if (beratInput === "" || tinggiInput === "" || isNaN(beratInput) || isNaN(tinggiInput) || beratInput <= 0 || tinggiInput <= 0) {
        hasilBmiElement.textContent = "Masukkan nilai berat dan tinggi yang valid.";
        kategoriBmiElement.textContent = "";
        return;
    }

    // Konversi tinggi dari cm ke meter
    const tinggiMeter = tinggiInput / 100;

    // Hitung BMI: berat (kg) / [tinggi (m)]^2
    const bmi = beratInput / (tinggiMeter * tinggiMeter);

    // Tampilkan hasil dengan 2 angka di belakang koma
    const bmiFormatted = bmi.toFixed(2);
    hasilBmiElement.textContent = bmiFormatted;

    // Tentukan kategori BMI
    let kategori = "";
    if (bmi < 18.5) {
        kategori = "Kurus (Underweight)";
        kategoriBmiElement.style.color = "orange";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        kategori = "Normal (Healthy Weight)";
        kategoriBmiElement.style.color = "green";
    } else if (bmi >= 25 && bmi < 29.9) {
        kategori = "Kelebihan Berat Badan (Overweight)";
        kategoriBmiElement.style.color = "darkorange";
    } else {
        kategori = "Obesitas (Obesity)";
        kategoriBmiElement.style.color = "red";
    }

    kategoriBmiElement.textContent = "Kategori: " + kategori;
}