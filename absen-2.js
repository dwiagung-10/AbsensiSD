
const firebaseConfig = {
    apiKey: "AIzaSyCNyFYJoueyGLVboId174FfxanGNErF2gc",
    authDomain: "absensi-les-e519e.firebaseapp.com",
    databaseURL: "https://absensi-les-e519e-default-rtdb.firebaseio.com",
    projectId: "absensi-les-e519e",
    storageBucket: "absensi-les-e519e.firebasestorage.app",
    messagingSenderId: "397992204097",
    appId: "1:397992204097:web:174aac5eb1b658022233c0"
};


firebase.initializeApp(firebaseConfig);
var database = firebase.database();


database.ref('.info/connected').on('value', function(snap) {
    if (snap.val() === true) {
        console.log("Terhubung ke Firebase!");
    } else {
        console.log("Tidak terhubung!");
    }
});

// --- FUNGSI LOGIN ---
function handleLogin() {
    var pass = document.getElementById('passwordInput').value;
    
    if (pass === 'siswa123') {        
        showView('userView');
    } else if (pass === 'guru2024') { 
        showView('adminView');
        listenToDatabase();
    } else {
        alert('Password salah!');
    }
}

function showView(viewId) {
    document.getElementById('loginView').classList.add('hidden');
    document.getElementById('userView').classList.add('hidden');
    document.getElementById('adminView').classList.add('hidden');
    document.getElementById(viewId).classList.remove('hidden');
}

// --- FUNGSI KIRIM DATA ---
function kirimAbsensi() {

    var nama = document.getElementById('namaSiswa').value;
    var kelas = document.getElementById('kelasSiswa').value;
    var tingkat = document.getElementById('tingkatSiswa').value;
    var status = document.getElementById('statusSiswa').value;
    var timestamp = new Date().toLocaleString();

    var btn = document.querySelector('.btn-submit');
    var originalText = btn.innerText;

    btn.innerText = "Mengirim...";
    btn.disabled = true;

    database.ref("absensi").push({
        nama: nama,
        kelas: kelas,
        tingkat: tingkat,
        status: status,
        waktu: timestamp
    })

    .then(function () {

        alert("✓ Absensi berhasil dikirim!");

        btn.innerText = originalText;
        btn.disabled = false;

        document.getElementById('namaSiswa').value = "";
        document.getElementById('kelasSiswa').value = "";

    })

    .catch(function (error) {

        alert("Gagal: " + error.message);
        console.log(error);

        btn.innerText = originalText;
        btn.disabled = false;
    });
}

// --- FUNGSI ADMIN ---
function listenToDatabase() {
    var refAbsensi = database.ref("absensi");
    
    refAbsensi.orderByChild("waktu").on("child_added", function(snapshot) {
        var data = snapshot.val();
        var tableBody = document.getElementById("tableBody");
        
        var row = document.createElement("tr");
        row.innerHTML = 
            "<td>" + data.nama + "</td>" +
            "<td>" + data.kelas + "</td>" +
            "<td>" + data.tingkat + "</td>" +
            "<td>" + data.status + "</td>" +
            "<td>" + data.waktu + "</td>";
        
        tableBody.insertBefore(row, tableBody.firstChild);
    });
}

function exportToExcel() {
    var csvContent = "data:text/csv;charset=utf-8,Nama,Kelas,Tingkat,Status,Waktu\n";
    var rows = document.querySelectorAll("#tabelAbsensi tr");
    
    rows.forEach(function(row) {
        var cols = row.querySelectorAll("td, th");
        var rowData = "";
        for (var i = 0; i < cols.length; i++) {
            rowData += cols[i].innerText + (i < cols.length - 1 ? "," : "");
        }
        csvContent += rowData + "\n";
    });

    var encodedUri = encodeURI(csvContent);
    var link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "data_absensi.csv");
    document.body.appendChild(link);
    link.click();
}

function logout() {
    location.reload();
}