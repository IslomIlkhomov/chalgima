# Çalğima

YouTube’da video körayotganingizda yonidagi tavsiya rasmlari eʼtiboringizni tortmasligi uçun biroz xira körinadi. Video sarlavhasi, kanal nomi va video davomiyligi aniq körinadi.

Rasm ustiga siçqonçani olib borsangiz ham, u xiraligiça qoladi. Rasmni bir marta bossangiz, u tiniqlaşadi. Yana bossangiz, video oçiladi. Videoni darhol oçiş uçun sarlavhasini bosing.

## Chrome’ga örnatiş

1. [Sönggi versiya](https://github.com/IslomIlkhomov/chalgima/releases/latest) sahifasidan **chalgima.zip** faylini yuklab oling va arxivdan çiqaring.
2. Chrome manzil satriga `chrome://extensions` deb yozing va Enter tugmasini bosing.
3. Dasturçi rejimini yoqing (**Developer mode**). **Load unpacked** tugmasini bosib, arxivdan çiqqan papkani tanlang. Uning içida `manifest.json` fayli bor.
4. YouTube sahifasini yangilang. Chrome kengaytmani şu papkadan yuklaydi, şuning uçun papkani öz joyida saqlang.

Agar repozitoriyni Git orqali yuklab olgan bölsangiz, uçinçi qadamda **chalgima** papkasini tanlang. Avvalgi **extension** papkasi ham işlaydi.

## Sozlamalar

Chrome’ning kengaytmalar menyusidan **Çalğima**ni oçing. Özgarişlar oçiq turgan videolarga ham darhol qöllanadi.

- **Tavsiya rasmlarini xiralaştiriş** orqali xiralaştirişni yoqing yoki öçiring.
- **Xiralik darajasi** 2 dan 24 pikselgaça sozlanadi. Boşlanğiç qiymat 8 piksel.
- **Bosganda tiniqlaştiriş** yoqilganida rasmni birinçi marta bosiş uni tiniqlaştiradi. Bu sozlamani öçirsangiz, rasmni bosiş videoni darhol oçadi.

Kengaytma kompyuterdagi YouTube’da işlaydi. Sozlamalar brauzeringizda saqlanadi.

## Yangilaş

Arxivdan örnatgan bölsangiz, avval tanlagan papkangizga mos fayllarni köçiring. **extension** papkasini tanlagan bölsangiz, arxivdagi **extension** papkasining içidagi fayllarni köçiring. Git orqali örnatgan bölsangiz, repozitoriyda `git pull` buyruğini bajaring. Söng `chrome://extensions` sahifasida **Çalğima** yonidagi qayta yuklaş tugmasini bosing va YouTube sahifasini yangilang.

## Texnik maʼlumot

Kengaytma Manifest V3 asosida işlaydi. CSS filtri faqat tavsiyalardagi rasmlarga qöllanadi. YouTube keyinroq yuklagan rasmlar ham avtomatik xiralaşadi. Havolani siçqonçaning örta tugmasi yoki Ctrl (Mac’da ⌘) bilan bosib, yangi varaqda oçiş mumkin.

Kengaytmani işga tuşiriş uçun fayllarni yiğiş yoki qöşimça kutubxona örnatiş şart emas. Kengaytma taşqi serverlarga sörov yubormaydi.
