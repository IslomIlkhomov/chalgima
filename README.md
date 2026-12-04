# Çalğima

YouTube’da video muqovalari boş sahifada, kanal sahifalarida, qidiruv natijalarida, pleylistlarda va Shorts bölimida xira körinadi. Kanal banneri va profil rasmi, video sarlavhasi hamda davomiyligi aniq körinadi.

Siçqonçani rasm ustiga olib boriş videoni öynatmaydi. Muqova yoki sarlavhani bossangiz, video darhol oçiladi va tiniq körinadi.

![BBC kanalida uçta video muqovasi xira körinadi. Kanal banneri, profil rasmi, video sarlavhalari va davomiyligi aniq körinadi.](docs/images/kanal.png)

## Chrome’ga örnatiş

[Chrome’ga qöşiş](https://chromewebstore.google.com/detail/%C3%A7al%C4%9Fima/hkaogommgemcagibbianlcaabdfncgoi) tugmasi orqali Çalğima’ni Chrome Web Store’dan örnating.

### ZIP fayldan qölda örnatiş

1. [Sönggi versiya](https://github.com/IslomIlkhomov/chalgima/releases/latest) sahifasidan **chalgima.zip** faylini yuklab oling va arxivdan çiqaring.
2. Chrome manzil satriga `chrome://extensions` deb yozing va Enter tugmasini bosing.
3. Dasturçi rejimini yoqing (**Developer mode**). **Load unpacked** tugmasini bosib, arxivdan çiqqan papkani tanlang. Uning içida `manifest.json` fayli bor.
4. YouTube sahifasini yangilang. Chrome kengaytmani şu papkadan yuklaydi, şuning uçun papkani öz joyida saqlang.

Agar repozitoriyni Git orqali yuklab olgan bölsangiz, uçinçi qadamda **chalgima** papkasini tanlang. Avvalgi **extension** papkasi ham işlaydi.

## Sozlamalar

Chrome’ning kengaytmalar menyusidan **Çalğima**ni oçing. Özgarişlar oçiq turgan videolarga ham darhol qöllanadi.

- **Video muqovalarini xiralaştiriş** orqali xiralaştirişni yoqing yoki öçiring.
- **Xiralik darajasi** 2 dan 24 pikselgaça sozlanadi. Boşlanğiç qiymat 8 piksel.

<img src="docs/images/sozlamalar.png" width="290" alt="Çalğima sozlamalari. Video muqovalarini xiralaştiriş yoqilgan, xiralik darajasi 8 piksel.">

Kengaytma kompyuterdagi YouTube’da işlaydi. Sozlamalar brauzeringizda saqlanadi.

## Yangilaş

Arxivdan örnatgan bölsangiz, avval tanlagan papkangizga mos fayllarni köçiring. **extension** papkasini tanlagan bölsangiz, arxivdagi **extension** papkasining içidagi fayllarni köçiring. Git orqali örnatgan bölsangiz, repozitoriyda `git pull` buyruğini bajaring. Söng `chrome://extensions` sahifasida **Çalğima** yonidagi qayta yuklaş tugmasini bosing va YouTube sahifasini yangilang.

## Texnik maʼlumot

Kengaytma Manifest V3 asosida işlaydi. CSS filtri video muqovalariga qöllanadi. YouTube keyinroq yuklagan rasmlar ham avtomatik xiralaşadi. Havolani siçqonçaning örta tugmasi yoki Ctrl (Mac’da ⌘) bilan bosib, yangi varaqda oçiş mumkin.

Kengaytmani işga tuşiriş uçun fayllarni yiğiş yoki qöşimça kutubxona örnatiş şart emas. Kengaytma taşqi serverlarga sörov yubormaydi.
