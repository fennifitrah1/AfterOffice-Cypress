# Tugas 2 - E2E Testing OrangeHRM (Cypress)
Skrip otomatisasi pengujian untuk menambahkan Keraywan,  Leave (Cuti) dan Approval menggunakan Cypress.


## 📂 Struktur Folder Proyek

* `cypress/e2e/` : Berisi file skrip utama pengujian (*test runner*).
* `cypress/fixtures/` : Berisi file data uji berformat JSON (`e2e_test_data.json`) untuk konfigurasi data dinamis.
* `cypress/support/` : Berisi *commands* dan pengaturan pendukung Cypress dalam hal ini install pluggin Xpath

---

## ⚙️ Cara Menjalankan Test agar Data Tetap *Fresh*

Karena aplikasi menggunakan server demo publik, data seperti nama karyawan, username, atau tanggal cuti bisa bertabrakan jika menggunakan data yang sama secara terus-menerus.

Sebelum menjalankan tes, **pastikan untuk memperbarui data uji terlebih dahulu** di file `e2e_test_data.json` agar datanya selalu *fresh*:

1. Buka file berikut di editor kamu:
`tugas_2/e2e_ui_testing/cypress/fixtures/e2e_test_data.json`
2. Ubah beberapa variabel data berikut sesuai kebutuhan (misalnya mengganti *username*, nama lengkap karyawan, atau tanggal cuti):
* **Data Karyawan Baru:** Ubah `usernameNewEmployee`, `validFirstName`, `validMiddleName`, dan `validLastName`.
* **Durasi Cuti:** Ubah tanggal pada bagian `leaveDuration` (`from` dan `to`) sesuai tanggal aktif/terbaru.


3. Simpan file (`Ctrl + S`), lalu jalankan test kembali.

---

## 💻 Cara Menjalankan Skrip Cypress

Buka terminal di komputer kamu, lalu pilih salah satu cara di bawah ini:

* **Membuka Cypress Test Runner (Mode Interaktif / UI):**
```bash
npx cypress open

```


*(Pilih E2E Testing, lalu pilih browser dan klik file test yang ingin dijalankan).*
* **Menjalankan Test secara Headless (Background / Terminal):**
```bash
npx cypress run

```



```

```
