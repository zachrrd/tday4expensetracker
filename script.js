const formPengeluaran = document.getElementById('expense-form');
const inputNama = document.getElementById('expense-name');
const inputNominal = document.getElementById('expense-amount');
const alertValidasi = document.getElementById('validation-alert');
const wadahDaftar = document.getElementById('expense-list');
const badgeTotal = document.getElementById('total-badge');

let daftarPengeluaran = JSON.parse(localStorage.getItem('expenses')) || [];

formPengeluaran.addEventListener('submit', function(event) {
    event.preventDefault();

    const namaBarang = inputNama.value.trim();
    const hargaBarang = inputNominal.value.trim();

    if (namaBarang === "" || hargaBarang === "" || Number(hargaBarang) <= 0) {
        alertValidasi.classList.remove('hidden');
    } else {
        alertValidasi.classList.add('hidden');

        const pengeluaranBaru = {
            name: namaBarang,
            amount: Number(hargaBarang)
        };

        daftarPengeluaran.push(pengeluaranBaru);
        localStorage.setItem('expenses', JSON.stringify(daftarPengeluaran));

        renderKeLayar();
        formPengeluaran.reset();
    }
});

function hitungTotal() {
    let total = 0;

    for (let i = 0; i < daftarPengeluaran.length; i++){
        total += daftarPengeluaran[i].amount;
    }

    badgeTotal.textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

function renderKeLayar() {
    wadahDaftar.innerHTML = "";

    for (let i = 0; i < daftarPengeluaran.length; i++) {
        const item = daftarPengeluaran[i];

        const barisBaru = document.createElement('div');

        barisBaru.style.display = "flex";
        barisBaru.style.justifyContent = "space-between";
        barisBaru.style.padding = "8px 0";

        barisBaru.innerHTML = `
        <span>${item.name}</span>
        <span style="color: red; font-weight: bold;">Rp ${item.amount.toLocaleString('id-ID')}</span>
        `;
        wadahDaftar.appendChild(barisBaru);
    }
    hitungTotal();
}
renderKeLayar();