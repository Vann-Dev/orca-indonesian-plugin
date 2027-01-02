# Bahasa Indonesia untuk Orca

[![Cakupan terjemahan: 100%](https://img.shields.io/badge/terjemahan-100%25-brightgreen)](#cakupan)

Terjemahan antarmuka [Orca](https://orca.dev/) ke bahasa Indonesia, dikemas sebagai plugin bahasa.
Isinya hanya data: tidak ada kode yang dijalankan.

> Paket **tidak resmi** buatan komunitas. Tidak berafiliasi dengan Stably / Lovecast Inc.

## Pasang

Di Orca: **Settings → Plugins**, tambahkan katalog komunitas
(`https://github.com/stablyai/orca-community-plugins.git`, ref `main`), pasang **Bahasa Indonesia**,
lalu aktifkan. Setelah itu pilih **Settings → Appearance → Language → Bahasa Indonesia**.

Selama plugin belum ada di katalog, folder ini bisa dimuat langsung dari sumber:

```sh
git clone https://github.com/Vann-Dev/orca-indonesian-plugin.git
orca plugin dev load ./orca-indonesian-plugin
```

## Cakupan

Terjemahan mengikuti katalog bahasa Inggris Orca 1.4.330 dengan cakupan saat ini
**100% (27.476/27.476 string)**. Kalau Orca menambah teks baru, teks itu tampil dalam bahasa Inggris
sampai paket berikutnya dirilis — sama seperti paket bahasa lain.

Teks yang dilindungi Orca tetap dalam bahasa Inggris: dialog keamanan, izin, dan hal-hal yang
berkaitan dengan kepercayaan plugin. Itu batasan Orca, bukan sesuatu yang bisa ditimpa paket.

## Gaya bahasa

Terjemahan memakai bahasa Indonesia yang ringkas dan netral. Hindari sapaan orang kedua (`Anda`,
`kamu`, `-mu`) dan gunakan bentuk imperatif untuk aksi (`Buka…`, `Pilih…`) atau kalimat netral
untuk status dan pesan.

Istilah teknis inti yang biasa dipakai developer Indonesia tetap dalam bahasa Inggris:
`checkout`, `branch`, `commit`, `push`, `pull`, `clone`, `fetch`, `stash`, `rebase`, `merge`,
`fast-forward`, `stage`, `diff`, `fork`, `repo`, `remote`, `origin`, `upstream`, `worktree`,
`PR`/`pull request`, `issue`, `review`, `reviewer`, `pipeline`, `shell`, `hook`, `thread`,
`header`, `worker`, `host`, `sandbox`, `plugin`, `prompt`, `token`, `agent`, `skill`. Yang
diterjemahkan adalah kalimat dan kata kerja di sekitarnya.

Konsep UI umum diterjemahkan secara konsisten:

| Inggris | Indonesia |
| --- | --- |
| workspace | ruang kerja |
| sidebar | bilah samping |
| chat | obrolan |
| settings | pengaturan |
| automation | otomatisasi |
| task | tugas |
| dashboard | dasbor |
| sign in / sign out | masuk / keluar |
| download / upload | unduh / unggah |
| search | cari / pencarian |
| save | simpan |
| delete | hapus |
| update | perbarui / pembaruan |
| command | perintah |

Kata serapan yang sudah lazim di UI Indonesia tetap dipakai: `file`, `folder`, `tab`, `menu`,
`panel`, `terminal`, `error`.

Judul menu dan item navigasi memakai Title Case (`Buka Jendela Baru`), sedangkan label tombol,
field, deskripsi, dan pesan memakai sentence case (`Buka jendela baru`). Aturan lengkap untuk
perawatan terjemahan ada di [`AGENTS.md`](AGENTS.md).

## Mengubah terjemahan

Semua terjemahan berada di [`locales/id.json`](locales/id.json). Key-nya sama persis dengan katalog
bahasa Inggris Orca; kalau sebuah key tidak ada, Orca otomatis menampilkan teks bahasa Inggris.

Untuk memperbaiki satu teks, cari key-nya lalu ganti nilainya. Setelah itu cek dengan:

```sh
orca plugin validate .
```

## Lisensi

MIT — lihat [LICENSE](LICENSE).

---

# Indonesian for Orca

Unofficial, community-made Indonesian UI language pack for Orca. Data only; nothing runs. Not
affiliated with or endorsed by Stably / Lovecast Inc. Licensed under MIT; see `LICENSE`.
