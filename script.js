// deklarasi
let pegawai = "Dodi Prayodi";
let umur = 25;
let jabatan = "Asisten Manajer";
let status = "Sudah Menikah";
let gapok = "";
if (jabatan.toLowerCase() == "manajer") {
    gapok = 15000000;
}
else if ( jabatan.toLowerCase() == "asisten manajer") {
    gapok = 10000000;
}
else if (jabatan.toLowerCase() == "staff") {
    gapok = 5000000;
}

// logika perhitungan
let tunjab = 0.15 * gapok;
let bpjs = 0.10 * gapok;
// ternary
let tunjanganKeluarga = (status.toLowerCase() == "sudah menikah") ? 0.20 * gapok : 0;

// total gaji
let totalGaji = gapok + tunjab + bpjs + tunjanganKeluarga;

// Cetak ke table
document.getElementById("isiTable").innerHTML = `
    <tr>
        <td>${pegawai}</td>
        <td>${umur} Tahun</td>
        <td>${jabatan}</td>
        <td>${status}</td>
        <td>Rp ${gapok.toLocaleString('id-ID')}</td>
        <td>Rp ${tunjab.toLocaleString('id-ID')}</td>
        <td>Rp ${bpjs.toLocaleString('id-ID')}</td>
        <td>Rp ${tunjanganKeluarga.toLocaleString('id-ID')}</td>
    </tr>
`;

document.getElementById("isiFooter").innerHTML = `
    <tr>
        <td colspan=8>Rp ${totalGaji.toLocaleString('id-ID')}</td>
`