function formatInputRupiah(input) {
    let angka = input.value.replace(/\D/g, "");
    input.value = angka.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function getNumber(val){
    return parseFloat(val.replace(/\./g,'')) || 0;
}

function formatRupiah(angka){
    return angka.toLocaleString('id-ID');
}

function handleDPInput(input){
    let tipe = document.getElementById("tipe_dp").value;
    if(tipe === "nominal"){
        formatInputRupiah(input);
    }
}

document.addEventListener("DOMContentLoaded", function(){
    document.getElementById("tipe_dp").addEventListener("change", function(){
        let dp = document.getElementById("dp");
        dp.value = "";
        if(this.value === "persen"){
            dp.placeholder = "Contoh: 20";
        } else {
            dp.placeholder = "Contoh: 30.000.000";
        }
    });

    document.getElementById("tipe_tenor").addEventListener("change", function(){
        let tenor = document.getElementById("tenor");
        tenor.value = "";
        if(this.value === "bulan"){
            tenor.placeholder = "Contoh: 24";
        } else {
            tenor.placeholder = "Contoh: 2";
        }
    });
});

function hitung() {
    let otr = getNumber(document.getElementById("otr").value);
    let dpInput = document.getElementById("dp").value;
    let tipeDp = document.getElementById("tipe_dp").value;

    let tenorInput = parseFloat(document.getElementById("tenor").value);
    let tipeTenor = document.getElementById("tipe_tenor").value;

    if (!otr || !dpInput || !tenorInput) {
        alert("Isi semua data!");
        return;
    }

    let tenor = 0;

    if(tipeTenor === "tahun"){
        tenor = Math.round(tenorInput * 12);
    } else {
        tenor = tenorInput;
    }

    let dpNominal = 0;
    let dpPersen = 0;

    if (tipeDp === "persen") {
        dpPersen = parseFloat(dpInput);
        dpNominal = otr * dpPersen / 100;
    } else {
        dpNominal = getNumber(dpInput);
        dpPersen = (dpNominal / otr) * 100;
    }

    let pokok = otr - dpNominal;
    let bunga = tenor <= 12 ? 0.12 : tenor <= 24 ? 0.14 : 0.165;
    let total = pokok + (pokok * bunga);
    let angsuran = Math.round(total / tenor);

    document.getElementById("hasil").innerHTML = `
        <p><b>DP:</b> Rp ${formatRupiah(dpNominal)} (${dpPersen.toFixed(1)}%)</p>
        <p><b>Tenor:</b> ${tenor} bulan</p>
        <p><b>Pokok:</b> Rp ${formatRupiah(pokok)}</p>
        <p><b>Bunga:</b> ${(bunga*100).toFixed(0)}%</p>
        <p><b>Angsuran:</b> Rp ${formatRupiah(angsuran)}</p>
    `;

    let tbody = document.getElementById("tabel");
    tbody.innerHTML = "";

    let start = new Date('2024-01-25');

    for (let i = 0; i < tenor; i++) {
        let d = new Date(start);
        d.setMonth(d.getMonth() + i);

        let row = `
            <tr class="border-b">
                <td class="p-2 text-center">${i+1}</td>
                <td class="p-2 text-center">Rp ${formatRupiah(angsuran)}</td>
                <td class="p-2 text-center">${d.toISOString().split('T')[0]}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    }
    document.getElementById("modal").classList.remove("hidden");
    document.getElementById("modal").classList.add("flex");
}
function tutupModal(){
    document.getElementById("modal").classList.add("hidden");
}