# Sakina

YouTube’da video ko‘rayotganingizda yonidagi tavsiya rasmlari e’tiboringizni tortmasligi uchun biroz xira ko‘rinadi. Video sarlavhasi, kanal nomi va video davomiyligi aniq ko‘rinadi.

Rasm ustiga sichqonchani olib borsangiz ham, u xiraligicha qoladi. Rasmni bir marta bossangiz, u tiniqlashadi. Yana bossangiz, video ochiladi. Videoni darhol ochish uchun sarlavhasini bosing.

## Chrome’ga o‘rnatish

1. [So‘nggi versiya](https://github.com/IslomIlkhomov/quiet-youtube-thumbnails/releases/latest) sahifasidan **sakina.zip** faylini yuklab oling va arxivdan chiqaring.
2. Chrome manzil satriga `chrome://extensions` deb yozing va Enter tugmasini bosing.
3. Dasturchi rejimini yoqing (**Developer mode**). **Load unpacked** tugmasini bosib, ichida `manifest.json` fayli bor **extension** papkasini tanlang.
4. YouTube sahifasini yangilang. Chrome kengaytmani shu papkadan yuklaydi, shuning uchun papkani o‘z joyida saqlang.

Agar repozitoriyni Git orqali yuklab olgan bo‘lsangiz, uchinchi qadamda undagi **extension** papkasini tanlang.

## Sozlamalar

Chrome’ning kengaytmalar menyusidan **Sakina**ni oching. O‘zgarishlar ochiq turgan videolarga ham darhol qo‘llanadi.

- **Tavsiya rasmlarini xiralashtirish** orqali xiralashtirishni yoqing yoki o‘chiring.
- **Xiralik darajasi** 2 dan 24 pikselgacha sozlanadi. Boshlang‘ich qiymat 8 piksel.
- **Bosganda tiniqlashtirish** yoqilganida rasmni birinchi marta bosish uni tiniqlashtiradi. Bu sozlamani o‘chirsangiz, rasmni bosish videoni darhol ochadi.

Kengaytma kompyuterdagi YouTube’da ishlaydi. Sozlamalar brauzeringizda saqlanadi.

## Yangilash

Yangi versiyadagi fayllarni avval tanlagan **extension** papkasiga ko‘chiring. Git orqali o‘rnatgan bo‘lsangiz, repozitoriyda `git pull` buyrug‘ini bajaring. So‘ng `chrome://extensions` sahifasida **Sakina** yonidagi qayta yuklash tugmasini bosing va YouTube sahifasini yangilang.

## Texnik ma’lumot

Kengaytma Manifest V3 asosida ishlaydi. CSS filtri faqat tavsiyalardagi rasmlarga qo‘llanadi. YouTube keyinroq yuklagan rasmlar ham avtomatik xiralashadi. Havolani sichqonchaning o‘rta tugmasi yoki Ctrl (Mac’da ⌘) bilan bosib, yangi varaqda ochish mumkin.

Kengaytmani ishga tushirish uchun fayllarni yig‘ish yoki qo‘shimcha kutubxona o‘rnatish shart emas. Kengaytma tashqi serverlarga so‘rov yubormaydi.
