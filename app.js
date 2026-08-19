// ========================================
// DATABASE SEDERHANA
// ========================================

let produk = [
    {
        id: 1,
        kode: "BRG001",
        nama: "Kopi Arabika",
        kategori: "Minuman",
        harga: 45000,
        hpp: 30000,
        stok: 20
    },

    {
        id: 2,
        kode: "BRG002",
        nama: "Teh Celup",
        kategori: "Minuman",
        harga: 18000,
        hpp: 11000,
        stok: 30
    },

    {
        id: 3,
        kode: "BRG003",
        nama: "Roti Cokelat",
        kategori: "Makanan",
        harga: 12000,
        hpp: 7000,
        stok: 15
    },

    {
        id: 4,
        kode: "BRG004",
        nama: "Air Mineral",
        kategori: "Minuman",
        harga: 5000,
        hpp: 2500,
        stok: 50
    }
];

let keranjang = [];

let transaksi = [];


// ========================================
// FORMAT RUPIAH
// ========================================

function rupiah(angka) {

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);

}


// ========================================
// NAVIGASI
// ========================================

function showPage(page) {

    document.querySelectorAll(".page").forEach(function(section) {

        section.classList.add("hidden");

    });

    document.getElementById(page).classList.remove("hidden");

    if (page === "dashboard") {

        updateDashboard();

    }

    if (page === "produk") {

        tampilkanTabelProduk();

    }

    if (page === "kasir") {

        tampilkanProduk();

        tampilkanKeranjang();

    }

    if (page === "transaksi") {

        tampilkanTransaksi();

    }

    if (page === "jurnal") {

        tampilkanJurnal();

    }

    if (page === "laporan") {

        tampilkanLaporan();

    }

}


// ========================================
// TAMPILKAN PRODUK
// ========================================

function tampilkanProduk() {

    let search =
        document.getElementById("searchProduk").value.toLowerCase();

    let container =
        document.getElementById("daftarProduk");

    container.innerHTML = "";

    produk
        .filter(function(p) {

            return p.nama.toLowerCase().includes(search);

        })
        .forEach(function(p) {

            let div = document.createElement("div");

            div.className = "produk-card";

            div.innerHTML = `

                <h3>${p.nama}</h3>

                <p>${p.kode}</p>

                <p>Stok: ${p.stok}</p>

                <strong>${rupiah(p.harga)}</strong>

            `;

            div.onclick = function() {

                tambahKeranjang(p.id);

            };

            container.appendChild(div);

        });

}


// ========================================
// TAMBAH KE KERANJANG
// ========================================

function tambahKeranjang(id) {

    let p = produk.find(function(item) {

        return item.id === id;

    });

    if (!p) return;

    if (p.stok <= 0) {

        alert("Stok produk habis!");

        return;

    }

    let item = keranjang.find(function(item) {

        return item.id === id;

    });

    if (item) {

        if (item.qty >= p.stok) {

            alert("Jumlah melebihi stok!");

            return;

        }

        item.qty++;

    } else {

        keranjang.push({

            id: p.id,
            nama: p.nama,
            harga: p.harga,
            hpp: p.hpp,
            qty: 1

        });

    }

    tampilkanKeranjang();

}


// ========================================
// TAMPILKAN KERANJANG
// ========================================

function tampilkanKeranjang() {

    let container =
        document.getElementById("keranjang");

    container.innerHTML = "";

    keranjang.forEach(function(item) {

        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <div>

                <strong>${item.nama}</strong>

                <br>

                ${rupiah(item.harga)}

            </div>

            <div>

                <button onclick="ubahQty(${item.id}, -1)">
                    -
                </button>

                ${item.qty}

                <button onclick="ubahQty(${item.id}, 1)">
                    +
                </button>

            </div>

            <strong>
                ${rupiah(item.harga * item.qty)}
            </strong>

        `;

        container.appendChild(div);

    });

    hitungTotal();

}


// ========================================
// UBAH QTY
// ========================================

function ubahQty(id, jumlah) {

    let item = keranjang.find(function(i) {

        return i.id === id;

    });

    let p = produk.find(function(i) {

        return i.id === id;

    });

    if (!item) return;

    item.qty += jumlah;

    if (item.qty > p.stok) {

        item.qty = p.stok;

    }

    if (item.qty <= 0) {

        keranjang =
            keranjang.filter(function(i) {

                return i.id !== id;

            });

    }

    tampilkanKeranjang();

}


// ========================================
// HITUNG TOTAL
// ========================================

function hitungTotal() {

    let subtotal = 0;

    keranjang.forEach(function(item) {

        subtotal += item.harga * item.qty;

    });

    let diskon =
        Number(document.getElementById("diskon").value) || 0;

    let total = subtotal - diskon;

    if (total < 0) {

        total = 0;

    }

    document.getElementById("subtotal").innerText =
        rupiah(subtotal);

    document.getElementById("totalBayar").innerText =
        rupiah(total);

    hitungKembalian();

}


// ========================================
// HITUNG KEMBALIAN
// ========================================

function hitungKembalian() {

    let subtotal = 0;

    keranjang.forEach(function(item) {

        subtotal += item.harga * item.qty;

    });

    let diskon =
        Number(document.getElementById("diskon").value) || 0;

    let total = subtotal - diskon;

    let bayar =
        Number(document.getElementById("uangBayar").value) || 0;

    let kembalian = bayar - total;

    if (kembalian < 0) {

        kembalian = 0;

    }

    document.getElementById("kembalian").innerText =
        rupiah(kembalian);

}


// ========================================
// PROSES TRANSAKSI
// ========================================

function prosesTransaksi() {

    if (keranjang.length === 0) {

        alert("Keranjang masih kosong!");

        return;

    }

    let subtotal = 0;

    let totalHpp = 0;

    keranjang.forEach(function(item) {

        subtotal += item.harga * item.qty;

        totalHpp += item.hpp * item.qty;

    });

    let diskon =
        Number(document.getElementById("diskon").value) || 0;

    let total = subtotal - diskon;

    let bayar =
        Number(document.getElementById("uangBayar").value) || 0;

    if (bayar < total) {

        alert("Uang pembayaran tidak cukup!");

        return;

    }

    let kembalian = bayar - total;


    // Kurangi stok

    keranjang.forEach(function(item) {

        let p = produk.find(function(p) {

            return p.id === item.id;

        });

        p.stok -= item.qty;

    });


    let dataTransaksi = {

        id: Date.now(),

        tanggal: new Date(),

        subtotal: subtotal,

        diskon: diskon,

        total: total,

        bayar: bayar,

        kembalian: kembalian,

        hpp: totalHpp,

        items: [...keranjang]

    };


    transaksi.push(dataTransaksi);


    keranjang = [];

    document.getElementById("diskon").value = 0;

    document.getElementById("uangBayar").value = "";


    alert("Transaksi berhasil!");

    tampilkanKeranjang();

    updateDashboard();

}


// ========================================
// TABEL PRODUK
// ========================================

function tampilkanTabelProduk() {

    let tbody =
        document.getElementById("tabelProduk");

    tbody.innerHTML = "";

    produk.forEach(function(p) {

        let tr = document.createElement("tr");

        tr.innerHTML = `

            <td>${p.kode}</td>

            <td>${p.nama}</td>

            <td>${p.kategori}</td>

            <td>${rupiah(p.harga)}</td>

            <td>${rupiah(p.hpp)}</td>

            <td>${p.stok}</td>

            <td>

                <button
                    class="btn-danger"
                    onclick="hapusProduk(${p.id})">

                    Hapus

                </button>

            </td>

        `;

        tbody.appendChild(tr);

    });

}


// ========================================
// TAMBAH PRODUK
// ========================================

function tambahProduk() {

    let kode =
        prompt("Kode produk:");

    if (!kode) return;

    let nama =
        prompt("Nama produk:");

    if (!nama) return;

    let kategori =
        prompt("Kategori:");

    if (!kategori) return;

    let harga =
        Number(prompt("Harga jual:"));

    let hpp =
        Number(prompt("HPP / modal:"));

    let stok =
        Number(prompt("Jumlah stok:"));


    produk.push({

        id: Date.now(),

        kode: kode,

        nama: nama,

        kategori: kategori,

        harga: harga,

        hpp: hpp,

        stok: stok

    });


    tampilkanTabelProduk();

    tampilkanProduk();

}


// ========================================
// HAPUS PRODUK
// ========================================

function hapusProduk(id) {

    if (!confirm("Hapus produk ini?")) {

        return;

    }

    produk =
        produk.filter(function(p) {

            return p.id !== id;

        });

    tampilkanTabelProduk();

}


// ========================================
// TRANSAKSI
// ========================================

function tampilkanTransaksi() {

    let tbody =
        document.getElementById("tabelTransaksi");

    tbody.innerHTML = "";

    transaksi.forEach(function(t, index) {

        let tr = document.createElement("tr");

        tr.innerHTML = `

            <td>${index + 1}</td>

            <td>
                ${new Date(t.tanggal).toLocaleString("id-ID")}
            </td>

            <td>${rupiah(t.total)}</td>

            <td>${rupiah(t.bayar)}</td>

            <td>${rupiah(t.kembalian)}</td>

        `;

        tbody.appendChild(tr);

    });

}


// ========================================
// JURNAL UMUM
// ========================================

function tampilkanJurnal() {

    let tbody =
        document.getElementById("tabelJurnal");

    tbody.innerHTML = "";

    transaksi.forEach(function(t) {

        let tanggal =
            new Date(t.tanggal).toLocaleDateString("id-ID");


        // Debit Kas

        tbody.innerHTML += `

            <tr>

                <td>${tanggal}</td>

                <td>Penjualan tunai</td>

                <td>Kas</td>

                <td>${rupiah(t.total)}</td>

                <td>Rp 0</td>

            </tr>

        `;


        // Kredit Penjualan

        tbody.innerHTML += `

            <tr>

                <td>${tanggal}</td>

                <td>Penjualan tunai</td>

                <td>Penjualan</td>

                <td>Rp 0</td>

                <td>${rupiah(t.total)}</td>

            </tr>

        `;


        // Debit HPP

        tbody.innerHTML += `

            <tr>

                <td>${tanggal}</td>

                <td>Pencatatan HPP</td>

                <td>HPP</td>

                <td>${rupiah(t.hpp)}</td>

                <td>Rp 0</td>

            </tr>

        `;


        // Kredit Persediaan

        tbody.innerHTML += `

            <tr>

                <td>${tanggal}</td>

                <td>Pencatatan HPP</td>

                <td>Persediaan</td>

                <td>Rp 0</td>

                <td>${rupiah(t.hpp)}</td>

            </tr>

        `;

    });

}


// ========================================
// DASHBOARD
// ========================================

function updateDashboard() {

    let penjualan = 0;

    let hpp = 0;

    transaksi.forEach(function(t) {

        penjualan += t.total;

        hpp += t.hpp;

    });

    let laba = penjualan - hpp;


    document.getElementById("totalPenjualan").innerText =
        rupiah(penjualan);

    document.getElementById("jumlahTransaksi").innerText =
        transaksi.length;

    document.getElementById("totalHpp").innerText =
        rupiah(hpp);

    document.getElementById("totalLaba").innerText =
        rupiah(laba);


    let container =
        document.getElementById("dashboardTransaksi");

    container.innerHTML = "";

    transaksi.slice(-5).reverse().forEach(function(t) {

        container.innerHTML += `

            <div class="cart-item">

                <span>
                    ${new Date(t.tanggal).toLocaleString("id-ID")}
                </span>

                <strong>
                    ${rupiah(t.total)}
                </strong>

            </div>

        `;

    });

}


// ========================================
// LAPORAN
// ========================================

function tampilkanLaporan() {

    let penjualan = 0;

    let hpp = 0;

    transaksi.forEach(function(t) {

        penjualan += t.total;

        hpp += t.hpp;

    });

    let laba = penjualan - hpp;


    document.getElementById("laporanPenjualan").innerText =
        rupiah(penjualan);

    document.getElementById("laporanHpp").innerText =
        rupiah(hpp);

    document.getElementById("laporanLaba").innerText =
        rupiah(laba);


    document.getElementById("lrPenjualan").innerText =
        rupiah(penjualan);

    document.getElementById("lrHpp").innerText =
        rupiah(hpp);

    document.getElementById("lrLaba").innerText =
        rupiah(laba);

}


// ========================================
// JALANKAN DASHBOARD
// ========================================

updateDashboard();

tampilkanProduk();
