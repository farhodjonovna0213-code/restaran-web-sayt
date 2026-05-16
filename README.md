# Saffron Table Restaurant Website

Bu loyiha portfolio uchun original, bir sahifali restaurant website. Kod HTML, CSS va JavaScript bilan yozilgan, tayyor template yoki boshqa repositorydan ko‘chirilmagan.

## Fayllar nima uchun kerak?

- `index.html` - saytning asosiy tuzilmasi. Hero, menu cards, about, special offers, reviews, booking form, contact va footer bo‘limlari shu faylda joylashgan.
- `styles.css` - barcha dizayn qoidalari. Ranglar, responsive gridlar, card ko‘rinishi, hover effektlar, animation va mobile menu shu faylda berilgan.
- `script.js` - interaktiv qismlar. Mobile menu ochilishi, header scroll holati va booking form validation shu faylda ishlaydi.
- `assets/hero-restaurant.png` - loyiha uchun yaratilgan original hero rasmi. Sahifaning birinchi ekrani restaurant muhitini darhol ko‘rsatadi.

## Form validation qanday ishlaydi?

`script.js` faylida har bir input uchun alohida validation funksiya bor:

- `validateName()` ism kamida 2 ta belgidan iboratligini tekshiradi.
- `validatePhone()` telefon raqamni O‘zbekiston raqami formatiga mosligini regex orqali tekshiradi.
- `validateDate()` sana tanlanganini va o‘tib ketgan sana emasligini tekshiradi.
- `validateTime()` vaqt tanlanganini tekshiradi.
- `validateGuests()` mehmonlar soni 1 dan 12 gacha butun son ekanini tekshiradi.

Forma yuborilganda `validateForm()` barcha tekshiruvlarni chaqiradi. Agar xato bo‘lsa, input yonida xabar chiqadi va forma yuborilmaydi. Agar hammasi to‘g‘ri bo‘lsa, foydalanuvchiga muvaffaqiyat xabari ko‘rsatiladi.

## CSS animation va hover effektlar

- Hero rasmi `slowZoom` animatsiyasi bilan juda sekin kattalashadi. Bu birinchi ekranga jonli, premium kayfiyat beradi.
- Hero matni `riseIn` animatsiyasi bilan pastdan yumshoq chiqadi.
- Menu, offer va review cardlarida `:hover` ishlatilgan: card biroz yuqoriga ko‘tariladi, soyasi kuchayadi va border rangi iliqlashadi.
- Button hover holatida yuqoriga siljiydi va shadow oladi. Bu foydalanuvchiga bosish mumkinligini aniq bildiradi.
- Input focus holatida sariq outline paydo bo‘ladi. Bu accessibility va UX uchun foydali.

## Responsive dizayn

Desktopda menu, offers va reviews uch ustunli grid bo‘lib turadi. Tablet va mobile ekranlarda `@media` qoidalari orqali gridlar bitta ustunga o‘tadi. Headerdagi linklar mobileda tugma orqali ochiladigan menyuga aylanadi.

## Interviewda qanday tushuntirish mumkin?

1. Loyiha maqsadi nima?
   - Portfolio uchun original restaurant landing page yaratdim. Unda real biznes sahifasida kerak bo‘ladigan menu, booking, reviews va contact bo‘limlari bor.

2. Nega HTML/CSS/JS tanlandingiz?
   - Loyiha kichik va statik bo‘lgani uchun framework shart emas. Vanilla JavaScript bilan validation va menu interaktivligini aniq ko‘rsatish mumkin.

3. Dizayn original ekanini qanday tushuntirasiz?
   - Rang palitrasi, card layout, copywriting, menu nomlari va hero visual loyiha uchun maxsus tanlangan. Tayyor template ishlatilmagan.

4. Saytda nechta asosiy bo‘lim bor?
   - Hero, menu cards, about, special offers, reviews, booking form, contact va footer.

5. Hero section vazifasi nima?
   - Restaurant nomi, qisqa value proposition va asosiy CTA tugmalarini ko‘rsatadi.

6. Booking form validation qayerda yozilgan?
   - `script.js` faylida. Har bir input uchun alohida funksiya yozilgan.

7. Regex nima uchun ishlatilgan?
   - Telefon raqam formatini tekshirish uchun. Masalan `+998 90 123 45 67` kabi formatni qabul qiladi.

8. Nega `novalidate` ishlatilgan?
   - Browserning default validation xabarlarini o‘chirib, o‘zimizning custom xabarlarimizni ko‘rsatish uchun.

9. Responsive dizayn qanday qilingan?
   - CSS grid va media querylar yordamida. Ekran kichrayganda uch ustunli layout bitta ustunga o‘tadi.

10. Mobile menu qanday ishlaydi?
    - Button bosilganda `.open` classi nav linklarga qo‘shiladi yoki olib tashlanadi.

11. Header scroll bo‘lganda nima o‘zgaradi?
    - JavaScript scroll holatini tekshiradi va headerga `.scrolled` classini qo‘shadi. Natijada fon va ranglar o‘zgaradi.

12. Hover effektlar nima uchun kerak?
    - Foydalanuvchiga element interaktiv ekanini bildirish va sahifani jonliroq qilish uchun.

13. Accessibility bo‘yicha nimalar qilingan?
    - Form label ishlatilgan, buttonlarda aria atributlar bor, success message `aria-live` bilan e’lon qilinadi.

14. Kodni kengaytirish kerak bo‘lsa nima qo‘shardingiz?
    - Real backend booking API, admin panel, menu filter, dark mode yoki CMS ulash mumkin.

15. Bu loyihani ish beruvchiga qanday ko‘rsatasiz?
    - Avval live sahifani ko‘rsataman, keyin `script.js` validation logikasini, `styles.css` responsive va hover qismlarini, oxirida kod tuzilmasi oddiy va tushunarli ekanini tushuntiraman.
