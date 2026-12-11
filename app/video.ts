import { SITE_URL } from './config';

// Isi tiap video contoh dalam bentuk teks, supaya bisa dibaca orang dan mesin AI (AI tidak bisa menonton mp4).
// Transkrip diambil dari subtitle yang tampil di video (data kata per kata di template paket V2.4), sudah dicocokkan dengan frame video.

export type Isi = {
  file: string; // nama file di daftar episode halaman (kunci pencarian)
  url: string; // file mp4 yang benar-benar ada di /media
  poster: string; // gambar yang benar-benar ada di /media (untuk JSON-LD)
  judul: string;
  tema: string;
  durasi: string; // label
  iso: string; // durasi ISO 8601 untuk JSON-LD
  format: string;
  adegan: string[]; // ringkasan adegan berurutan
  transkrip: string;
  sumber: string[]; // sumber yang ditulis di dalam video
  catatan?: string;
};

const BAWANG_SHORT = 'Kenapa motong bawang merah bikin nangis, tapi bawang putih nggak? Bawang utuh itu aman. Zat pembuat air mata baru dibuat saat sel bawang pecah kena pisau. Enzim pertama mengubah senyawa belerang jadi asam sulfenat. Lalu enzim kedua, LF synthase, mengubahnya jadi gas yang menguap ke mata kamu. Mata perih, dan kelenjar air mata langsung kerja buat membilasnya. Bawang putih? Dia nggak punya enzim kedua itu. Makanya jarang bikin nangis. Triknya: pakai pisau tajam, potong pelan, dan dinginkan bawang dulu. Riset dari Cornell menemukan, pisau tumpul bisa bikin tetesan cairan bawang sampai 40 kali lebih banyak. Kamu tim nangis, atau tim kacamata renang? Tulis di komentar ya.';
const BAWANG_ADEGAN = [
  '0:00 Judul "Kenapa bawang bikin nangis?". Pisau memotong bawang merah di talenan, tetes air mata muncul.',
  '0:04 "Bawang utuh itu aman": kamera mendekat ke bawang utuh.',
  '0:05 "Dibuat saat dipotong": bawang terbelah, sel bawang pecah.',
  '0:10 Kartu "Dua enzim, satu gas": senyawa belerang, enzim 1 (aliinase), asam sulfenat, enzim 2 (LF synthase), gas pembuat air mata. Sumber di kartu: Imai dkk., Nature (2002).',
  '0:17 "Gasnya naik ke mata": garis gas naik dari bawang.',
  '0:19 Kartu mata: label "saraf teriritasi" dan "air mata membilas", tetes air mata jatuh.',
  '0:24 Tabel bawang merah vs bawang putih: enzim 1 ada di keduanya, enzim 2 (LF synthase) hanya di bawang merah, jadi bawang putih jarang bikin nangis.',
  '0:28 Daftar "3 trik anti nangis": pisau tajam, potong pelan, dinginkan dulu.',
  '0:33 Grafik batang jumlah tetesan: pisau tumpul jauh lebih banyak dari pisau tajam. Sumber di kartu: Wu dkk., Cornell, arXiv (2025, preprint).',
  '0:39 Penutup: "Kamu tim yang mana?", ajakan menulis di komentar.',
];
const BAWANG_SUMBER = ['Imai dkk., Nature (2002): enzim LF synthase', 'Wu dkk., Cornell University, arXiv (2025, preprint): pisau tumpul dan tetesan cairan bawang', 'University of Wisconsin–Madison: suhu dingin memperlambat kerja enzim'];

const SCROLL_SHORT = 'Kamu susah berhenti scroll? Itu bukan karena kamu lemah. Coba lihat jempolmu. Tarik ke bawah, lepas, tunggu... muncul konten baru. Mirip banget sama narik tuas mesin slot. Dan itu bukan kebetulan. Penemu fitur tarik-untuk-refresh, Loren Brichter, sendiri bilang fiturnya bikin ketagihan. Rahasianya ada di satu kata: kadang. Kadang videonya lucu, kadang biasa aja. Tahun 50-an, Skinner menemukan, hadiah yang datangnya nggak terduga bikin kebiasaan paling susah dihentikan. Tahun 2003, peneliti menemukan sel dopamin di otak monyet paling aktif, justru saat hadiahnya 50:50, belum pasti dapet atau nggak. Jadi yang bikin nagih itu bukan videonya, tapi penasaran sama video berikutnya. Ditambah lagi, feed-nya nggak punya ujung. Nggak ada halaman terakhir yang bilang, "Udah, cukup." Makanya, bikin ujungmu sendiri. Pasang timer, matikan autoplay, dan taruh HP di luar jangkauan sebelum tidur.';
const SCROLL_ADEGAN = [
  '0:00 Judul "Kenapa susah berhenti scroll?". Tangan memegang HP di kamar, jempol menggulir feed.',
  '0:03 "Gerakan jempolmu tiap hari": tarik, lepas, tunggu, konten baru muncul.',
  '0:08 "Tarik = tuas slot": layar HP berubah jadi gulungan mesin slot.',
  '0:12 Kartu kutipan: "Pull-to-refresh itu adiktif." Loren Brichter, The Guardian (Okt 2017).',
  '0:17 "Satu kata: kadang": kadang videonya lucu, kadang biasa.',
  '0:22 "Hadiah yang tak terduga" (Skinner, 1950-an): gulungan slot berputar dengan hasil acak.',
  '0:28 Grafik skematis aktivitas sel dopamin, puncaknya di peluang hadiah 50:50. Sumber di kartu: Fiorillo, Tobler & Schultz, Science (2003), pada monyet.',
  '0:36 "Yang nagih: penasaran": kartu video berikutnya bertanda tanya.',
  '0:40 "Feed-nya tanpa ujung": kartu konten terus keluar dari atas dan bawah layar.',
  '0:45 Daftar "3 cara berhenti": pasang timer, matikan autoplay, HP jauh sebelum tidur.',
  '0:52 Penutup: kartu komentar "Tulis request videomu", request dengan like terbanyak jadi video berikutnya.',
];
const SCROLL_SUMBER = ['Loren Brichter, wawancara The Guardian (Oktober 2017)', 'B.F. Skinner, penguatan dengan jadwal tak menentu (1950-an)', 'Fiorillo, Tobler & Schultz, Science (2003): sel dopamin pada monyet'];
const SCROLL_CATATAN = 'Angka like di kartu komentar penutup adalah animasi ilustrasi, bukan data asli.';

const OTAK_SHORT = 'Siapa yang otaknya sering kosong? Ngaku aja. Tenang, ternyata itu ada penjelasan ilmiahnya. Kamu pasti pernah. Lagi di kelas, lagi nunggu ojol, tiba-tiba ditanya, mikirin apa? Dan kamu jawab, nggak tahu, kosong aja. Banyak yang bilang itu nggak mungkin. Otak pasti selalu mikir. Jadi ilmuwan dari Belgia, Australia, dan Prancis merekam otak orang pakai alat pemindai. Di waktu acak, mereka ditanya, barusan lagi mikirin apa? Ternyata, kosong itu nyata. Dan bagian anehnya, saat orang merasa melek, otak mereka di momen kosong itu justru mirip otak orang ngantuk. Bahkan muncul gelombang lambat, kayak waktu tidur. Jadi, kalau otakmu sering kosong, bisa jadi sebagian otakmu lagi tidur sebentar, padahal matamu kebuka. Tag temenmu yang paling sering bengong.';
const OTAK_ADEGAN = [
  '0:00 Judul "Otak sering kosong?". Anak kartun bermata kosong duduk di meja, di atasnya awan pikiran berisi otak yang tidur (Zzz).',
  '0:07 "Ditanya mendadak": stiker "di kelas" dan "nunggu ojol", gelembung "Mikirin apa?", anak kaget.',
  '0:12 Anak menjawab "Nggak tahu, kosong aja" sambil mengangkat bahu dan telapak tangan.',
  '0:15 Kartu kutipan: "Otak kosong? Nggak mungkin." dan "Otak pasti selalu mikir."',
  '0:19 Kartu peneliti dari tiga negara: Liège (Belgia), Monash (Australia), Paris Brain Institute (Prancis). Sumber di kartu: Nature Communications, 8 Des 2026.',
  '0:22 Anak memakai topi EEG, pita pemindai bergerak, label "EEG" dan "fMRI".',
  '0:24 "Ditanya di waktu acak": dadu berputar, tanda tanya muncul, gelembung "Barusan lagi mikirin apa?".',
  '0:27 Kartu "Kosong itu nyata" (momen tanpa isi pikiran).',
  '0:29 Kartu perbandingan: otak di momen kosong mirip otak ngantuk, padahal orangnya merasa melek.',
  '0:36 Kartu gelombang otak skematis: gelombang lambat seperti saat tidur.',
  '0:39 Kembali ke anak: otak tidur sebentar, mata tetap kebuka (mata berat lalu melotot).',
  '0:46 Penutup: kartu ajakan "@temenmu yang paling sering bengong".',
];
const OTAK_SUMBER = ['Nature Communications, 8 Des 2026: "Distinct cortical profiles underlie the reportability of thought-free experiences" (nature.com/articles/s41467-026-79783-0)', 'Peneliti dari Liège (Belgia), Monash (Australia), dan Paris Brain Institute (Prancis)'];
const OTAK_CATATAN = 'Grafik gelombang otak di video adalah ilustrasi skematis (diberi label), bukan data asli. Contoh hasil, bukan klaim jumlah penonton.';

const FRYER_SHORT = 'Jangan rebus sabun di air fryer! Jangan pernah ikutin trik bersihin air fryer yang satu ini. Lagi viral di TikTok, katanya air fryer bisa dibersihin tanpa digosok. Caranya? Masukin air dan sabun ke keranjang, terus nyalain air fryernya. Kelihatannya praktis, tapi justru bisa bahaya. Ingat, air fryer itu bukan panci. Di dalamnya ada elemen pemanas dan komponen listrik. Uap dan cairan yang masuk ke bagian dalam bisa memicu kerusakan hingga korsleting. Bahkan, produsen seperti Philips sudah memperingatkan agar wadah air fryer nggak diisi air atau cairan lainnya. Dan ini bukan sekadar teori. Trik serupa bahkan dikaitkan dengan insiden kebakaran apartemen di Inggris. Jadi, kalau mau bersihin air fryer, cabut kabelnya, tunggu sampai dingin, lepas keranjangnya, baru cuci seperti biasa. Ingat, mau praktis jangan sampai berujung tragis. Pernah lihat atau bahkan nyobain trik ini? Coba ngaku di komentar!';
const FRYER_ADEGAN = [
  '0:00 Judul "Jangan rebus sabun". Air fryer dan keranjang berisi air sabun berbusa, ikon larangan merah.',
  '0:05 Kartu "Katanya": lagi viral di TikTok, bisa bersih tanpa digosok.',
  '0:09 Keranjang diisi air dan botol sabun, lalu layar air fryer menyala "ON".',
  '0:14 Tanda centang berubah jadi segitiga peringatan: kelihatannya praktis, tapi bahaya.',
  '0:17 Kartu air fryer ≠ panci.',
  '0:19 Potong ke bagian dalam: elemen pemanas dan komponen listrik (ilustrasi skematis).',
  '0:22 Uap dan cairan masuk ke dalam, lalu petir korsleting dengan hentakan kamera.',
  '0:28 Kartu peringatan produsen Philips: wadah jangan diisi air atau cairan lainnya.',
  '0:34 Kartu "Bukan sekadar teori": Electrical Safety First dan BBC News.',
  '0:39 Daftar cara aman: cabut kabel, tunggu dingin, lepas keranjang, baru cuci.',
  '0:46 "Mau praktis, jangan sampai berujung tragis."',
  '0:49 Penutup: "Pernah lihat atau nyobain?" dan kolom komentar.',
];
const FRYER_SUMBER = ['BBC News: "TikTok air fryer \'hack\' blamed for fire" (api di flat Bournemouth, Inggris; ditangani Dorset & Wiltshire Fire and Rescue Service)', 'Electrical Safety First (28 Apr 2025): air fryer berisi air bisa rusak, korsleting, kebakaran, dan tersetrum', 'Manual Philips Airfryer: wadah tidak boleh diisi minyak, lemak, atau cairan lain'];
const FRYER_CATATAN = 'Gambar bagian dalam air fryer adalah ilustrasi skematis, bukan model tertentu. Contoh hasil, bukan klaim jumlah penonton.';

export const VIDEO: Isi[] = [
  { file: 'bawang.mp4', url: 'bawang.mp4', poster: 'cover-hook-oranye.jpg', judul: 'Kenapa motong bawang bikin nangis?', tema: 'Terang', durasi: '45 detik', iso: 'PT45S', format: 'Video pendek 9:16',
    adegan: BAWANG_ADEGAN, transkrip: BAWANG_SHORT, sumber: BAWANG_SUMBER },
  { file: 'short-terang-suara.mp4', url: 'short-terang-suara.mp4', poster: 'cover-scroll-terang.webp', judul: 'Kenapa susah berhenti scroll?', tema: 'Terang', durasi: '58 detik', iso: 'PT58S', format: 'Video pendek 9:16',
    adegan: SCROLL_ADEGAN, transkrip: SCROLL_SHORT, sumber: SCROLL_SUMBER, catatan: SCROLL_CATATAN },
  { file: 'bawang-gelap-suara.mp4', url: 'bawang-gelap-suara-hemat.mp4', poster: 'cover-hook-tosca.jpg', judul: 'Kenapa motong bawang bikin nangis?', tema: 'Gelap', durasi: '45 detik', iso: 'PT45S', format: 'Video pendek 9:16',
    adegan: ['Naskah, suara, urutan adegan, dan kartu data sama dengan versi Terang.', 'Bedanya tampilan: latar gelap dengan cahaya oranye dan biru, judul di tengah, kartu gelap bergaris aksen, transisi geser cepat dengan blur, subtitle putih tebal dengan kata penting kuning.'],
    transkrip: BAWANG_SHORT, sumber: BAWANG_SUMBER },
  { file: 'short-gelap-suara.mp4', url: 'short-gelap-suara-hemat.mp4', poster: 'cover-scroll-gelap.webp', judul: 'Kenapa susah berhenti scroll?', tema: 'Gelap', durasi: '58 detik', iso: 'PT58S', format: 'Video pendek 9:16',
    adegan: ['Naskah, suara, urutan adegan, dan kartu data sama dengan versi Terang.', 'Bedanya tampilan: latar gelap dengan cahaya oranye dan biru, judul di tengah, kartu gelap, transisi geser cepat dengan blur, subtitle putih tebal dengan kata penting kuning.'],
    transkrip: SCROLL_SHORT, sumber: SCROLL_SUMBER, catatan: SCROLL_CATATAN },
  { file: 'panjang.mp4', url: 'panjang.mp4', poster: 'panjang-poster-awal.jpg', judul: 'Kenapa motong bawang bikin nangis? Versi panjang', tema: 'Terang', durasi: '4 menit 42 detik', iso: 'PT4M42S', format: 'Video panjang YouTube 16:9, 8 bagian',
    adegan: [
      '0:00 Pembuka: mata perih saat motong bawang, apa yang akan dibahas.',
      '0:24 Bab 1, Bawang utuh nggak bikin nangis: zat perih baru dibuat saat sel bawang rusak.',
      '0:59 Bab 2, Dua enzim, satu gas: aliinase dan LF synthase, temuan tim Imai (House Foods) di Nature 2002, Ig Nobel kimia 2013.',
      '1:48 Bab 3, Dari talenan ke mata: gas menguap, mengiritasi saraf mata, air mata refleks.',
      '2:25 Bab 4, Kenapa bawang putih nggak?: bawang putih tidak punya LF synthase.',
      '2:51 Bab 5, Pisau tumpul, semprotan lebih banyak: riset Cornell 2025 dengan kamera super cepat.',
      '3:32 Bab 6, Trik yang ada dasarnya: pisau tajam, bawang didinginkan (Irwin Goldman, University of Wisconsin–Madison), kacamata renang, bawang Sunions dan bawang House Foods.',
      '4:18 Penutup: bukan bawangnya yang jahat, ajakan komentar dan subscribe.',
    ],
    transkrip: "Kamu lagi masak, cuma motong beberapa siung bawang merah, dan tiba-tiba mata perih, air mata ngalir, kayak lagi nonton drama Korea. Padahal bawangnya diem aja. Atau sebenarnya, dia lagi ngelawan? Di video ini kita bongkar kenapa bawang bikin kita nangis, kenapa bawang putih justru nggak, dan trik dapur yang beneran ada penjelasan ilmiahnya. Yuk mulai. Fakta pertama yang bikin kaget: bawang yang masih utuh sama sekali nggak bikin nangis. Kamu bisa pegang, cium, bahkan taruh di depan mata, aman-aman aja. Zat yang bikin perih itu belum ada di dalam bawang. Dia baru dibuat, detik itu juga, saat sel bawang rusak. Di dalam sel bawang ada dua bahan yang disimpan terpisah. Satu, senyawa yang mengandung belerang. Dua, enzim bernama aliinase. Selama selnya utuh, keduanya nggak pernah ketemu. Begitu pisau masuk dan dinding sel pecah, mereka bercampur, dan reaksi kimia langsung jalan. Puluhan tahun, ilmuwan mengira cuma satu enzim yang bertanggung jawab, yaitu aliinase tadi. Tapi tahun 2002, tim peneliti dari perusahaan Jepang House Foods, dipimpin Shinsaku Imai, menerbitkan temuan di jurnal Nature. Ternyata ada enzim kedua. Prosesnya dua langkah. Langkah pertama, aliinase mengubah senyawa belerang jadi zat bernama asam sulfenat. Zat ini nggak stabil. Langkah kedua, enzim bernama lachrymatory factor synthase, singkatnya LF synthase, mengubah asam sulfenat itu jadi gas bernama syn-propanethial-S-oxide. Nah, gas inilah si pembuat air mata. Temuan ini bikin tim Imai dapat penghargaan Ig Nobel bidang kimia tahun 2013. Itu penghargaan untuk riset yang bikin orang ketawa dulu, baru mikir. Gas ini gampang menguap. Dalam hitungan detik dia naik dari talenan ke wajah kamu. Begitu menyentuh lapisan air di permukaan mata, dia bereaksi dan mengiritasi ujung-ujung saraf di mata. Otak membaca sinyal itu sebagai ada yang nyerang, lalu menyuruh kelenjar air mata kerja lembur. Tujuannya sederhana: membilas zat pengganggu itu keluar. Jadi air mata waktu motong bawang itu bukan air mata sedih. Itu air mata refleks, sistem pertahanan mata kamu sendiri. Terus kenapa bawang punya senjata kayak gini? Para ilmuwan menduga ini pertahanan alami bawang terhadap hewan dan mikroba yang mencoba menggigit umbinya. Bawang putih juga punya aliinase. Kalau digeprek, baunya tajam banget. Tapi jarang ada yang nangis gara-gara ngulek bawang putih. Kenapa? Karena bawang putih nggak punya enzim kedua tadi, LF synthase. Justru ini salah satu petunjuk penting buat tim Imai. Kalau aliinase saja sudah cukup, harusnya bawang putih juga bikin nangis. Ternyata enggak. Berarti ada pemain lain, dan pemain itulah yang akhirnya mereka temukan. Penelitian dari Cornell University tahun 2025 merekam proses motong bawang pakai kamera super cepat, sampai 20.000 frame per detik. Hasilnya, tiap potongan bisa menyemburkan tetesan cairan bawang dengan kecepatan sampai 40 meter per detik. Yang paling menarik: pisau tumpul menghasilkan tetesan jauh lebih banyak. Dalam percobaan mereka, jumlah tetesan naik sampai 40 kali lipat waktu mata pisaunya makin tumpul. Motong lebih cepat juga bikin tetesan naik sekitar 4 kali lipat. Kenapa bisa begitu? Pisau tumpul menekan bawang dulu sebelum kulit luarnya robek. Tekanan itu numpuk, lalu lepas sekaligus, dan cairan bawang menyembur ke udara. Jadi gimana biar nggak nangis? Ini trik yang ada penjelasannya. Satu, pakai pisau tajam dan potong pelan-pelan. Sesuai riset Cornell tadi, tetesan yang menyembur jadi lebih sedikit. Dua, dinginkan bawang dulu sebelum dipotong, misalnya taruh di kulkas sebentar. Menurut Irwin Goldman, profesor hortikultura dari University of Wisconsin, reaksi ini dibantu enzim, dan suhu dingin memperlambat kerja enzim. Tiga, pakai kacamata renang. Kelihatan lucu, tapi gasnya jadi nggak bisa nyentuh mata. Dan ternyata ada juga bawang yang memang dibuat supaya nggak bikin nangis. Di Amerika ada bawang bombay Sunions, hasil persilangan biasa selama sekitar 30 tahun. Di Jepang, House Foods juga mengembangkan bawang yang zat pemicu air matanya rendah. Jadi, lain kali mata kamu perih di dapur, ingat: bukan bawangnya yang jahat. Itu reaksi kimia dua langkah yang baru terjadi saat kamu memotongnya, dan mata kamu cuma lagi melindungi diri. Kalau kamu punya trik sendiri biar nggak nangis motong bawang, tulis di kolom komentar. Dan kalau mau tahu fakta unik lain di balik hal sehari-hari, subscribe ya. Sampai ketemu di video berikutnya.",
    sumber: ['Imai dkk. (House Foods), Nature (2002)', 'Ig Nobel bidang kimia (2013)', 'Cornell University (2025): kamera super cepat, tetesan cairan bawang', 'Irwin Goldman, University of Wisconsin–Madison', 'Bawang Sunions (Amerika) dan bawang House Foods (Jepang)'] },
  { file: 'otak-kosong.mp4', url: 'otak-kosong-hemat.mp4', poster: 'cover-otak-kosong.jpg', judul: 'Kenapa otak bisa tiba-tiba kosong? (contoh episode)', tema: 'Terang', durasi: '50 detik', iso: 'PT50S', format: 'Video pendek 9:16, contoh episode siap pakai',
    adegan: OTAK_ADEGAN, transkrip: OTAK_SHORT, sumber: OTAK_SUMBER, catatan: OTAK_CATATAN },
  { file: 'air-fryer.mp4', url: 'air-fryer-hemat.mp4', poster: 'cover-air-fryer.jpg', judul: 'Jangan rebus sabun di air fryer (contoh episode)', tema: 'Terang', durasi: '55 detik', iso: 'PT55S', format: 'Video pendek 9:16, contoh episode siap pakai',
    adegan: FRYER_ADEGAN, transkrip: FRYER_SHORT, sumber: FRYER_SUMBER, catatan: FRYER_CATATAN },
];

export const isiVideo = (file: string) => VIDEO.find((v) => v.file === file);

// versi teks untuk llms-full.txt
export const videoTeks = () => VIDEO.map((v) => `### ${v.judul} (${v.format.includes('contoh episode') ? 'contoh episode siap pakai' : 'template'} ${v.tema}, ${v.durasi})
Format: ${v.format}
Tonton: ${SITE_URL}/media/${v.url}

Isi adegan:
${v.adegan.map((a) => '- ' + a).join('\n')}

Sumber yang ditulis di video:
${v.sumber.map((s) => '- ' + s).join('\n')}
${v.catatan ? '\nCatatan: ' + v.catatan + '\n' : ''}
Transkrip suara:
${v.transkrip}`).join('\n\n');
