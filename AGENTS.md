# Aturan Pemeliharaan Terjemahan

Repo ini berisi terjemahan antarmuka Orca ke bahasa Indonesia. Semua perubahan pada
`locales/id.json` mengikuti aturan berikut.

## Sapaan dan nada

- Gunakan bahasa Indonesia baku yang ringkas dan netral.
- Hindari sapaan orang kedua: jangan pakai `Anda`, `kamu`, `-mu`, atau bentuk milik seperti
  `milikmu`.
- Untuk aksi, tombol, dan item menu, gunakan imperatif: `Buka…`, `Pilih…`,
  `Simpan perubahan`.
- Untuk status, error, dan penjelasan, gunakan kalimat netral/pasif atau jadikan Orca sebagai
  subjek: `Tidak dapat menyimpan perubahan.`, `Orca tidak dapat terhubung ke host.`
- Jangan memakai gaya percakapan seperti `aku`, `nggak`, atau singkatan tidak baku.
- Contoh perubahan:
  - `Sesuaikan kartu Anda` → `Sesuaikan kartu`
  - `Tampilkan hanya bagian yang kamu pakai.` → `Tampilkan hanya bagian yang digunakan.`
  - `Menunggumu` → `Menunggu`
  - `Orca tidak dapat meneruskan perintah Anda.` → `Orca tidak dapat meneruskan perintah tersebut.`

## Istilah

Pendekatan hybrid: pertahankan istilah teknis inti yang lazim dipakai developer Indonesia
dalam bahasa Inggris, tetapi terjemahkan konsep UI umum dan kata kerja di sekitarnya.

### Tetap bahasa Inggris

- Git dan GitHub: `checkout`, `branch`, `commit`, `push`, `pull`, `clone`, `fetch`, `stash`,
  `rebase`, `merge`, `fast-forward`, `stage`, `diff`, `fork`, `repo`, `remote`, `origin`,
  `upstream`, `worktree`, `PR`, `pull request`, `issue`.
- Alur kerja developer: `pipeline`, `shell`, `hook`, `worker`, `host`, `sandbox`, `plugin`,
  `thread`, `header`, `review`, `reviewer`, `prompt`, `token`, `agent`, `skill`.
- Akronim dan nama produk/protokol tidak diterjemahkan: `SSH`, `WSL`, `CLI`, `API`, `MCP`,
  `JSON`, `Orca`.
- `review` dan `reviewer` tetap Inggris sebagai istilah; kata kerjanya diterjemahkan:
  `Tinjau perubahan`, `Siap ditinjau`.
- `prompt` tetap Inggris untuk prompt AI; `command` diterjemahkan menjadi `perintah`.

### Diterjemahkan

| Konsep | Pakai | Hindari |
| --- | --- | --- |
| branch | `branch` | `cabang` |
| agent | `agent` | `agen` |
| repo | `repo` | `repositori` |
| workspace | `ruang kerja` | `workspace` |
| sidebar | `bilah samping` | `sidebar`, `bilah sisi` |
| chat | `obrolan` | `chat` |
| settings | `pengaturan` | `settings` |
| automation | `otomatisasi` | `automation` |
| task | `tugas` | `task` |
| dashboard | `dasbor` | `dashboard` |
| command | `perintah` | `command` |
| sign in / sign out | `masuk` / `keluar` | `sign in` / `sign out` |
| download / upload | `unduh` / `unggah` | `download` / `upload` |
| search | `cari` / `pencarian` | `search` |
| save | `simpan` | `save` |
| delete | `hapus` | `delete` |
| update | `perbarui` / `pembaruan` | `update` |

Kata serapan yang sudah lazim di UI Indonesia tetap dipakai: `file`, `folder`, `tab`, `menu`,
`panel`, `terminal`, `error`.

## Kapitalisasi dan tanda baca

- Judul menu, item navigasi, dan judul halaman memakai Title Case: `Buka Jendela Baru`,
  `Pindahkan ke Jendela`, `Ruang Kerja`.
- Label tombol, nama field, deskripsi, pesan status, error, dan tooltip memakai sentence case:
  `Buka jendela baru`, `Simpan perubahan`, `Tidak dapat terhubung`.
- Pertahankan kapitalisasi nama produk, fitur, mode, dan merek: `Orca`, `Thread`, `Minimal`,
  `Classic`, `PR focused`, `GitHub`, `Slack`.
- Akhiri kalimat lengkap dengan titik. Label pendek dan tombol tidak memakai titik.
- Gunakan kapitalisasi yang sama untuk jenis elemen yang sama.

## Placeholder dan format

- Jangan mengubah placeholder `{{...}}`, variabel `{...}`, tag `<...>`, nama perintah, path,
  atau cuplikan kode.
- Jangan menambah atau menghapus pluralisasi `_one`/`_other`, dan pastikan semua key tetap sama
  dengan katalog sumber.
- Jangan menerjemahkan key JSON.

## Validasi

- Setelah mengubah `locales/id.json`, jalankan `node .github/check-plugin.mjs` (sama dengan
  langkah CI) dan pastikan file tetap JSON valid.
- Pastikan tidak ada key yang hilang atau berubah.
