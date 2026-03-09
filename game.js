// 1. Firebase ulanishi
const firebaseConfig = {
  apiKey: "AIzaSyCiNkGmbSMurzTYEwl0qIx1buIgK2KTL4k",
  authDomain: "blessed-fabrika.firebaseapp.com",
  databaseURL: "https://blessed-fabrika-default-rtdb.firebaseio.com",
  projectId: "blessed-fabrika",
  storageBucket: "blessed-fabrika.firebasestorage.app",
  messagingSenderId: "311930636949",
  appId: "1:311930636949:web:a59b16ed71e24d55bce99c"
};

// Firebaseni ishga tushirish
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// 2. Saqlash funksiyasi
function saveWork() {
    const barcode = document.getElementById('barcode').value;
    const model = document.getElementById('model').value;
    const operation = document.getElementById('operation').value;
    const quantity = document.getElementById('quantity').value;

    // Tekshirish: agar bo'sh bo'lsa saqlamaydi
    if(barcode == "" || quantity == "") {
        alert("Iltimos, shtrix kod va sonini kiriting!");
        return;
    }

    let data = {
        ish_kodi: barcode,
        model_nomi: model,
        operatsiya: operation,
        soni: quantity,
        vaqt: new Date().toLocaleString()
    };

    // Bazaga yuborish
    database.ref('ishlar').push(data)
    .then(() => {
        alert("Muvaffaqiyatli saqlandi! ✅");
        // Tozalash
        document.getElementById('barcode').value = "";
        document.getElementById('quantity').value = "";
    })
    .catch((error) => {
        alert("Xatolik: " + error.message);
    });
}
