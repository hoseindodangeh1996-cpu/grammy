/* =========================================================
   GRAMMY — TRANSLATIONS (English, فارسی, Հայերեն, Русский)
   ---------------------------------------------------------
   - Static page text is tagged with data-i18n="key" in index.html.
     Keys that contain markup (<em>, <span>) use data-i18n-html.
   - Lists (safety, FAQ, reviews …) are indexed the same way as
     the arrays in config.js.
   - Persian switches the page to right-to-left.
   - Prices, room numbers and ratings stay in config.js.
   - Brand name stays "Grammy" in Latin script everywhere.
   ========================================================= */

(function () {
  "use strict";

  var DICT = {

    /* ================= ENGLISH ================= */
    en: {
      "skip": "Skip to content",
      "brand.aria": "Grammy — home",
      "brand.sub": "Women only · Yerevan",
      "rooms.scroll": "Floor plan — scroll sideways on small screens",
      "plan.askGeneric": "Ask about this room",
      "meta.title": "Grammy — Women-only hostel, Yerevan, Armenia",
      "site.location": "Yerevan, Armenia",
      "nav.about": "About", "nav.safety": "Safety", "nav.rooms": "Rooms",
      "nav.prices": "Prices", "nav.faq": "FAQ", "nav.contact": "Contact", "nav.book": "Book now",
      "nav.menuOpen": "Open menu", "nav.menuClose": "Close menu",
      "lang.label": "Language", "theme.toggle": "Switch light and dark theme",
      "hero.w1": "Grammy", "hero.w2": "Hostel", "hero.w3": "Women only",
      "hero.tagline": "A calm, safe home for women travellers. <em>Your Yerevan.</em>",
      "hero.book": "Book now on WhatsApp", "hero.rooms": "See room availability",
      "hero.caption": "Beds by the night · Stays by the month",
      "hero.scroll": "Scroll to About section",
      "about.eyebrow": "About the hostel",
      "about.title": "A quiet, friendly base <em>made for women travellers.</em>",
      "about.lead": "Grammy offers shared women-only dormitory beds for travellers, students and long-stay guests — by the night or by the month.",
      "about.placeholder": "<span class=\"tag\">Placeholder</span> This introduction is editable demo text. The hostel’s own story, address and facilities will be added here once the owner provides them.",
      "about.p1": "Women-only dormitories", "about.p2": "Beds by the night or by the month", "about.p3": "Room availability at a glance",
      "safety.eyebrow": "Safety &amp; facilities", "safety.title": "Feel at ease, <em>from check-in to check-out.</em>",
      "safety.sub": "What the hostel offers to keep women guests safe and comfortable.",
      "safety.demo": "Confirm every item with the hostel before publishing this page.",
      "safety.amenities": "Amenities",
      "rooms.eyebrow": "Rooms", "rooms.title": "Find your bed <em>on the floor plan.</em>",
      "rooms.sub": "Hover or tap a room to see how many beds are free. All dormitories are women-only.",
      "rooms.hint": "← Swipe to see the whole floor →",
      "rooms.panelEyebrow": "Selected room", "rooms.empty": "Select a room on the plan to see its details.",
      "rooms.available": "Available beds", "rooms.capacity": "Total capacity",
      "rooms.legendHigh": "Good availability", "rooms.legendLimited": "Limited availability", "rooms.legendFull": "Fully occupied",
      "rooms.demo": "Availability shown for demonstration purposes.",
      "shared.eyebrow": "Shared spaces", "shared.title": "Where you <em>meet and unwind.</em>",
      "shared.sub": "Lounge, kitchen, laundry and balcony — the places where guests get to know each other.",
      "shared.placeholder": "Real photos of the rooms and shared spaces will replace these frames.",
      "photo.soon": "Photo coming soon",
      "prices.eyebrow": "Prices", "prices.title": "Simple prices, <em>no surprises.</em>",
      "prices.sub": "Choose a bed for a night or settle in for the month.",
      "prices.private": "Private rooms", "prices.badge": "Long stay",
      "prices.demo": "Prices shown are fictional placeholders, not the hostel’s real prices.",
      "reviews.eyebrow": "Guest reviews", "reviews.title": "What guests <em>say.</em>",
      "reviews.sub": "Trust comes from real stays. Replace these samples with verified reviews from guests.",
      "reviews.sample": "These reviews are examples only and are not from real guests.",
      "location.eyebrow": "Location", "location.title": "Close to <em>everything you need.</em>",
      "location.sub": "Distances are estimates on foot. Confirm them with the hostel.",
      "faq.eyebrow": "FAQ", "faq.title": "Good to <em>know.</em>", "faq.sub": "Quick answers to the questions we hear most.",
      "contact.eyebrow": "Contact", "contact.title": "Ask us anything. <em>We reply on WhatsApp.</em>",
      "contact.sub": "Send a message to ask about beds, dates and prices. The hostel will confirm your booking with you.",
      "contact.wa": "WhatsApp", "contact.phone": "Phone", "contact.ig": "Instagram",
      "contact.waHint": "Number coming soon", "contact.phoneHint": "Number coming soon", "contact.igHint": "Account coming soon",
      "contact.waMsg": "Hello! I would like to book a bed at Grammy.",
      "cta.book": "Book now", "cta.contact": "Contact the hostel", "cta.howContact": "How to contact us",
      "plan.title": "GRAMMY — FLOOR PLAN",
      "plan.footnote": "Conceptual layout for demonstration — not the actual architectural plan.",
      "plan.summary": "6 ROOMS · 1 CORRIDOR", "plan.corridor": "CORRIDOR", "plan.lounge": "LOUNGE",
      "plan.reception": "RECEPTION", "plan.entrance": "ENTRANCE", "plan.availableBeds": "AVAILABLE BEDS",
      "plan.bedsFree": "beds free", "plan.bedsAvailable": "beds available",
      "plan.ask": "Ask about {room}", "plan.waitlist": "Join the waiting list",
      "plan.waMsg": "Hello! Is there a free bed in {room} at Grammy?",
      "plan.roomWord": "Room",
      "status.full": "Fully occupied", "status.high": "Good availability", "status.limited": "Limited availability",
      "footer.note": "Demo website concept. Prices, availability, reviews and descriptions are placeholders and do not represent verified business information.",
      "footer.copy": "© {year} Grammy",
      "tag.placeholder": "Placeholder", "tag.demo": "Demo", "tag.sample": "Sample",
      "plans": {
        "daily-bed": { "title": "Daily Bed", "period": "per person / night", "description": "A bed in a women-only shared dormitory. Ideal for short stays and travellers passing through the city." },
        "monthly-bed": { "title": "Monthly Bed", "period": "per person / month", "description": "A bed in a women-only dormitory for longer stays — one simple monthly price." },
        "daily-private": { "title": "Daily Private Room", "period": "per room / night", "description": "A whole room for you or your group. Availability to be confirmed by the hostel." },
        "monthly-private": { "title": "Monthly Private Room", "period": "per room / month", "description": "A private room for a full month. Availability to be confirmed by the hostel." }
      },
      "safety": [
        { "title": "Women-only dormitories", "text": "Every dormitory is reserved for women guests." },
        { "title": "24-hour reception", "text": "Staff are available at the desk around the clock." },
        { "title": "Lockable lockers", "text": "Each bed has a locker so your valuables stay with you." },
        { "title": "Smart key-card entry", "text": "Guests enter with their own card; access is limited to the hostel." },
        { "title": "CCTV in shared areas", "text": "Cameras cover entrances and common spaces only, never bedrooms or bathrooms." },
        { "title": "Private curtains", "text": "Each bed has a curtain for privacy." }
      ],
      "amenities": ["Hairdryer", "Iron", "Shared kitchen", "Fast Wi-Fi", "Washing machine", "Towels & linen", "Luggage storage", "Plug socket by every bed"],
      "gallery": [
        { "title": "Lounge", "caption": "Sofas and a space to meet other guests" },
        { "title": "Kitchen", "caption": "Shared kitchen with cooking basics" },
        { "title": "Balcony", "caption": "Fresh air and a quiet corner" },
        { "title": "Laundry", "caption": "Washing machine and dryer" }
      ],
      "reviews": [
        { "text": "Sample review: felt safe from the first night and the reception was always helpful.", "author": "Sample guest" },
        { "text": "Sample review: clean rooms, lockers that work, and a kitchen I actually enjoyed using.", "author": "Sample guest" },
        { "text": "Sample review: quiet at night, easy to reach the centre on foot.", "author": "Sample guest" }
      ],
      "nearby": [
        { "place": "Metro station", "detail": "about 5 min walk" },
        { "place": "Bus stop", "detail": "about 2 min walk" },
        { "place": "Supermarket", "detail": "about 3 min walk" },
        { "place": "Pharmacy", "detail": "about 4 min walk" },
        { "place": "City centre & main square", "detail": "about 15 min walk" }
      ],
      "faq": [
        { "q": "What time is check-in and check-out?", "a": "Check-in from 14:00 and check-out by 11:00 (to be confirmed)." },
        { "q": "Can I leave my luggage after check-out?", "a": "Yes, luggage storage is available after you leave your room (to be confirmed)." },
        { "q": "Are towels and linen included?", "a": "Yes, towels and bed linen are included in your stay (to be confirmed)." },
        { "q": "Can I bring a male guest?", "a": "No. The dormitories and the hostel are for women guests only (house rules to be confirmed)." },
        { "q": "Is there a curfew?", "a": "House rules and any entry times will be sent when you book (to be confirmed)." },
        { "q": "What languages does the staff speak?", "a": "English, Persian and Armenian (to be confirmed)." }
      ]
    },

    /* ================= PERSIAN ================= */
    fa: {
      "skip": "پرش به محتوا",
      "brand.aria": "گرمی هاستل — صفحه اصلی",
      "brand.sub": "فقط برای خانم‌ها · ایروان",
      "rooms.scroll": "نقشه طبقه — در صفحه‌های کوچک به کنار بکشید",
      "plan.askGeneric": "درباره این اتاق بپرسید",
      "meta.title": "گرمی هاستل — هاستل فقط زنانه، ایروان، ارمنستان",
      "site.location": "ایروان، ارمنستان",
      "nav.about": "درباره ما", "nav.safety": "امنیت", "nav.rooms": "اتاق‌ها",
      "nav.prices": "قیمت‌ها", "nav.faq": "پرسش‌ها", "nav.contact": "تماس", "nav.book": "رزرو",
      "nav.menuOpen": "باز کردن منو", "nav.menuClose": "بستن منو",
      "lang.label": "زبان", "theme.toggle": "تغییر حالت روشن و تاریک",
      "hero.w1": "گرمی", "hero.w2": "هاستل", "hero.w3": "فقط برای خانم‌ها",
      "hero.tagline": "خانه‌ای آرام و امن برای زن‌های مسافر. <em>شهر شما، ایروان.</em>",
      "hero.book": "رزرو از طریق واتساپ", "hero.rooms": "دیدن ظرفیت اتاق‌ها",
      "hero.caption": "تخت شبانه · اقامت ماهانه",
      "hero.scroll": "رفتن به بخش درباره ما",
      "about.eyebrow": "درباره هاستل",
      "about.title": "پایگاهی آرام و دوستانه <em>مخصوص زن‌های مسافر.</em>",
      "about.lead": "گرمی هاستل تخت‌های اشتراکی خوابگاهی فقط برای خانم‌ها ارائه می‌دهد؛ برای مسافران، دانشجویان و اقامت‌های بلندمدت، به‌صورت شبانه یا ماهانه.",
      "about.placeholder": "<span class=\"tag\">نمونه</span> این معرفی متن نمونه قابل ویرایش است. داستان، آدرس و امکانات واقعی هاستل پس از ارائه مدیر به اینجا اضافه می‌شود.",
      "about.p1": "خوابگاه‌های فقط زنانه", "about.p2": "تخت شبانه یا ماهانه", "about.p3": "نمایش ظرفیت خالی اتاق‌ها",
      "safety.eyebrow": "امنیت و امکانات", "safety.title": "آسوده باشید، <em>از ورود تا خروج.</em>",
      "safety.sub": "آنچه هاستل برای امنیت و آسایش مهمانان خانم فراهم کرده است.",
      "safety.demo": "پیش از انتشار این صفحه، هر مورد را با هاستل تأیید کنید.",
      "safety.amenities": "امکانات",
      "rooms.eyebrow": "اتاق‌ها", "rooms.title": "تخت خود را <em>روی نقشه پیدا کنید.</em>",
      "rooms.sub": "برای دیدن تعداد تخت‌های خالی، روی اتاق بروید یا لمس کنید. همه خوابگاه‌ها فقط زنانه هستند.",
      "rooms.hint": "← برای دیدن کل طبقه بکشید →",
      "rooms.panelEyebrow": "اتاق انتخاب‌شده", "rooms.empty": "برای دیدن جزئیات، یک اتاق را روی نقشه انتخاب کنید.",
      "rooms.available": "تخت خالی", "rooms.capacity": "ظرفیت کل",
      "rooms.legendHigh": "ظرفیت خالی خوب", "rooms.legendLimited": "ظرفیت خالی کم", "rooms.legendFull": "کاملاً پر",
      "rooms.demo": "ظرفیت‌ها برای نمایش هستند.",
      "shared.eyebrow": "فضاهای مشترک", "shared.title": "جایی برای <em>دیدار و استراحت.</em>",
      "shared.sub": "سالن نشیمن، آشپزخانه، لباسشویی و بالکن؛ جاهایی که مهمان‌ها با هم آشنا می‌شوند.",
      "shared.placeholder": "عکس‌های واقعی اتاق‌ها و فضاهای مشترک جایگزین این قاب‌ها می‌شوند.",
      "photo.soon": "عکس به‌زودی",
      "prices.eyebrow": "قیمت‌ها", "prices.title": "قیمت ساده، <em>بدون غافلگیری.</em>",
      "prices.sub": "برای یک شب تخت انتخاب کنید یا برای یک ماه بمانید.",
      "prices.private": "اتاق‌های خصوصی", "prices.badge": "اقامت بلندمدت",
      "prices.demo": "قیمت‌ها نمونه و ساختگی هستند و قیمت واقعی هاستل نیستند.",
      "reviews.eyebrow": "نظر مهمانان", "reviews.title": "مهمانان <em>چه می‌گویند.</em>",
      "reviews.sub": "اعتماد از اقامت واقعی می‌آید. این نمونه‌ها را با نظرات تأییدشده مهمانان جایگزین کنید.",
      "reviews.sample": "این نظرات فقط نمونه هستند و از مهمانان واقعی نیستند.",
      "location.eyebrow": "موقعیت", "location.title": "نزدیک به <em>همه چیزهایی که نیاز دارید.</em>",
      "location.sub": "فاصله‌ها تخمینی و پیاده‌روی هستند. آن‌ها را با هاستل تأیید کنید.",
      "faq.eyebrow": "پرسش‌های متداول", "faq.title": "خوب است <em>بدانید.</em>", "faq.sub": "پاسخ کوتاه به پرسش‌هایی که بیشتر شنیده می‌شوند.",
      "contact.eyebrow": "تماس", "contact.title": "هر سؤالی دارید بپرسید. <em>در واتساپ پاسخ می‌دهیم.</em>",
      "contact.sub": "برای پرسیدن درباره تخت، تاریخ و قیمت پیام بفرستید. هاستل رزرو شما را با شما تأیید می‌کند.",
      "contact.wa": "واتساپ", "contact.phone": "تلفن", "contact.ig": "اینستاگرام",
      "contact.waHint": "شماره به‌زودی", "contact.phoneHint": "شماره به‌زودی", "contact.igHint": "حساب به‌زودی",
      "contact.waMsg": "سلام! می‌خواهم یک تخت در گرمی هاستل رزرو کنم.",
      "cta.book": "رزرو", "cta.contact": "تماس با هاستل", "cta.howContact": "راه‌های تماس",
      "plan.title": "گرمی هاستل — نقشه طبقه",
      "plan.footnote": "نقشه مفهومی برای نمایش است و نقشه معماری واقعی نیست.",
      "plan.summary": "۶ اتاق · ۱ راهرو", "plan.corridor": "راهرو", "plan.lounge": "سالن",
      "plan.reception": "پذیرش", "plan.entrance": "ورودی", "plan.availableBeds": "تخت خالی",
      "plan.bedsFree": "تخت خالی", "plan.bedsAvailable": "تخت خالی",
      "plan.ask": "درباره {room} بپرسید", "plan.waitlist": "ثبت نام در لیست انتظار",
      "plan.waMsg": "سلام! سلام! آیا در {room} تخت خالی دارید؟",
      "plan.roomWord": "اتاق",
      "status.full": "کاملاً پر", "status.high": "ظرفیت خالی خوب", "status.limited": "ظرفیت خالی کم",
      "footer.note": "این یک نمونه طراحی وب‌سایت است. قیمت، ظرفیت، نظرات و توضیحات نمونه هستند و اطلاعات تأییدشده کسب‌وکار نیستند.",
      "footer.copy": "© {year} گرمی هاستل",
      "tag.placeholder": "نمونه", "tag.demo": "نمایشی", "tag.sample": "نمونه",
      "plans": {
        "daily-bed": { "title": "تخت شبانه", "period": "برای هر نفر / شب", "description": "تختی در خوابگاه اشتراکی فقط زنانه. مناسب اقامت کوتاه و مسافرانی که از شهر عبور می‌کنند." },
        "monthly-bed": { "title": "تخت ماهانه", "period": "برای هر نفر / ماه", "description": "تختی در خوابگاه فقط زنانه برای اقامت طولانی‌تر؛ یک قیمت ماهانه و ساده." },
        "daily-private": { "title": "اتاق خصوصی شبانه", "period": "برای هر اتاق / شب", "description": "یک اتاق کامل برای شما یا گروهتان. ظرفیت را هاستل تأیید می‌کند." },
        "monthly-private": { "title": "اتاق خصوصی ماهانه", "period": "برای هر اتاق / ماه", "description": "یک اتاق خصوصی برای یک ماه کامل. ظرفیت را هاستل تأیید می‌کند." }
      },
      "safety": [
        { "title": "خوابگاه‌های فقط زنانه", "text": "هر خوابگاه فقط برای مهمانان خانم رزرو شده است." },
        { "title": "پذیرش ۲۴ ساعته", "text": "کارکنان در تمام ساعات شبانه‌روز پشت میز پذیرش هستند." },
        { "title": "کمدهای قفل‌دار", "text": "هر تخت یک کمد دارد تا وسایل ارزشمندتان همراهتان باشد." },
        { "title": "ورود با کارت هوشمند", "text": "هر مهمان با کارت خودش وارد می‌شود و دسترسی فقط به هاستل محدود است." },
        { "title": "دوربین مداربسته در فضاهای مشترک", "text": "دوربین‌ها فقط ورودی‌ها و فضاهای عمومی را می‌پوشانند، نه اتاق‌خواب یا سرویس بهداشتی." },
        { "title": "پرده خصوصی", "text": "هر تخت پرده دارد تا حریم خصوصی داشته باشید." }
      ],
      "amenities": ["سشوار", "اتو", "آشپزخانه مشترک", "وای‌فای پرسرعت", "ماشین لباسشویی", "حوله و ملحفه", "نگهداری چمدان", "پریز برق کنار هر تخت"],
      "gallery": [
        { "title": "سالن نشیمن", "caption": "مبل و جایی برای دیدار با مهمانان دیگر" },
        { "title": "آشپزخانه", "caption": "آشپزخانه مشترک با وسایل پخت‌وپز" },
        { "title": "بالکن", "caption": "هوای تازه و گوشه‌ای آرام" },
        { "title": "لباسشویی", "caption": "ماشین لباسشویی و خشک‌کن" }
      ],
      "reviews": [
        { "text": "نمونه نظر: از شب اول احساس امنیت کردم و پذیرش همیشه کمک می‌کرد.", "author": "مهمان نمونه" },
        { "text": "نمونه نظر: اتاق‌های تمیز، کمدهای سالم و آشپزخانه‌ای که واقعاً از استفاده از آن لذت بردم.", "author": "مهمان نمونه" },
        { "text": "نمونه نظر: شب‌ها آرام است و رسیدن به مرکز شهر با پیاده‌روی آسان است.", "author": "مهمان نمونه" }
      ],
      "nearby": [
        { "place": "ایستگاه مترو", "detail": "حدود ۵ دقیقه پیاده" },
        { "place": "ایستگاه اتوبوس", "detail": "حدود ۲ دقیقه پیاده" },
        { "place": "سوپرمارکت", "detail": "حدود ۳ دقیقه پیاده" },
        { "place": "داروخانه", "detail": "حدود ۴ دقیقه پیاده" },
        { "place": "مرکز شهر و میدان اصلی", "detail": "حدود ۱۵ دقیقه پیاده" }
      ],
      "faq": [
        { "q": "ساعت ورود و خروج چه موقع است؟", "a": "ورود از ساعت ۱۴ و خروج تا ساعت ۱۱ (تأیید نهایی با هاستل)." },
        { "q": "بعد از تحویل اتاق می‌توانم چمدانم را نگه دارم؟", "a": "بله، پس از ترک اتاق نگهداری چمدان ممکن است (تأیید نهایی با هاستل)." },
        { "q": "حوله و ملحفه داخل قیمت است؟", "a": "بله، حوله و ملحفه در مدت اقامت شما وجود دارد (تأیید نهایی با هاستل)." },
        { "q": "می‌توانم مهمان آقا بیاورم؟", "a": "خیر. خوابگاه‌ها و هاستل فقط برای مهمانان خانم هستند (قوانین داخلی تأیید نهایی می‌شود)." },
        { "q": "محدودیت ساعت ورود دارد؟", "a": "قوانین داخلی و ساعت‌های ورود هنگام رزرو برای شما ارسال می‌شود (تأیید نهایی)." },
        { "q": "کارکنان به چه زبان‌هایی صحبت می‌کنند؟", "a": "انگلیسی، فارسی و ارمنی (تأیید نهایی)." }
      ]
    },

    /* ================= ARMENIAN ================= */
    hy: {
      "skip": "Անցնել բովանդակությանը",
      "brand.aria": "Grammy — գլխավոր էջ",
      "brand.sub": "Միայն կանանց համար · Երևան",
      "rooms.scroll": "Հատակագիծ — փոքր էկրաններին քաշեք կողքի",
      "plan.askGeneric": "Հարցնել այս սենյակի մասին",
      "meta.title": "Grammy — միայն կանանց հոստել, Երևան, Հայաստան",
      "site.location": "Երևան, Հայաստան",
      "nav.about": "Մեր մասին", "nav.safety": "Անվտանգություն", "nav.rooms": "Սենյակներ",
      "nav.prices": "Գներ", "nav.faq": "Հաճախ տրվող հարցեր", "nav.contact": "Կապ", "nav.book": "Ամրագրել",
      "nav.menuOpen": "Բացել ընտրացանկը", "nav.menuClose": "Փակել ընտրացանկը",
      "lang.label": "Լեզու", "theme.toggle": "Փոխել բաց և մուգ թեման",
      "hero.w1": "Grammy", "hero.w2": "Hostel", "hero.w3": "Միայն կանանց համար",
      "hero.tagline": "Հանգիստ և անվտանգ տուն կին ճանապարհորդների համար։ <em>Քո Երևանը։</em>",
      "hero.book": "Ամրագրել WhatsApp-ով", "hero.rooms": "Տեսնել սենյակների ազատ տեղերը",
      "hero.caption": "Մահճակալներ գիշերով · Մնալ ամսով",
      "hero.scroll": "Անցնել «Մեր մասին» բաժին",
      "about.eyebrow": "Հոստելի մասին",
      "about.title": "Հանգիստ և ընկերական հենակետ <em>կին ճանապարհորդների համար։</em>",
      "about.lead": "Grammy-ը առաջարկում է միայն կանանց համար նախատեսված ընդհանուր մահճակալներ ճանապարհորդների, ուսանողների և երկար մնացողների համար՝ գիշերով կամ ամսով։",
      "about.placeholder": "<span class=\"tag\">Օրինակ</span> Այս ներածական տեքստը խմբագրելի օրինակ է։ Հոստելի պատմությունը, հասցեն և հարմարությունները կավելացվեն, երբ սեփականատերը տրամադրի դրանք։",
      "about.p1": "Միայն կանանց համար նախատեսված սենյակներ", "about.p2": "Մահճակալ գիշերով կամ ամսով", "about.p3": "Ազատ տեղերի տեսանելիություն մեկ հայացքով",
      "safety.eyebrow": "Անվտանգություն և հարմարություններ", "safety.title": "Զգացեք ապահով, <em>մուտքից մինչև ելք։</em>",
      "safety.sub": "Ինչ է հոստելը տրամադրում կին հյուրերի անվտանգության և հարմարության համար։",
      "safety.demo": "Այս էջը հրապարակելուց առաջ յուրաքանչյուր կետ հաստատեք հոստելի հետ։",
      "safety.amenities": "Հարմարություններ",
      "rooms.eyebrow": "Սենյակներ", "rooms.title": "Գտեք ձեր մահճակալը <em>հատակագծի վրա։</em>",
      "rooms.sub": "Սավառնեք կամ հպեք սենյակին՝ տեսնելու ազատ մահճակալների քանակը։ Բոլոր սենյակները միայն կանանց համար են։",
      "rooms.hint": "← Քաշեք՝ ամբողջ հարկը տեսնելու համար →",
      "rooms.panelEyebrow": "Ընտրված սենյակ", "rooms.empty": "Ընտրեք սենյակ հատակագծից՝ մանրամասները տեսնելու համար։",
      "rooms.available": "Ազատ մահճակալներ", "rooms.capacity": "Ընդհանուր տարողություն",
      "rooms.legendHigh": "Լավ ազատություն", "rooms.legendLimited": "Սահմանափակ ազատություն", "rooms.legendFull": "Լրիվ զբաղված",
      "rooms.demo": "Ազատությունը ցուցադրական է։",
      "shared.eyebrow": "Ընդհանուր տարածքներ", "shared.title": "Այնտեղ, որտեղ <em>հանդիպում եք և հանգստանում։</em>",
      "shared.sub": "Հանգստի սենյակ, խոհանոց, լվացքատուն և պատշգամբ՝ տեղեր, որտեղ հյուրերը ծանոթանում են։",
      "shared.placeholder": "Սենյակների և ընդհանուր տարածքների իրական լուսանկարները կփոխարինեն այս շրջանակները։",
      "photo.soon": "Լուսանկարը շուտով",
      "prices.eyebrow": "Գներ", "prices.title": "Պարզ գներ, <em>առանց անակնկալների։</em>",
      "prices.sub": "Ընտրեք մահճակալ մեկ գիշերվա համար կամ մնացեք ամբողջ ամսվա ընթացքում։",
      "prices.private": "Անձնական սենյակներ", "prices.badge": "Երկար մնալ",
      "prices.demo": "Գները օրինակելի են և հոստելի իրական գները չեն։",
      "reviews.eyebrow": "Հյուրերի կարծիքներ", "reviews.title": "Ինչ են ասում <em>հյուրերը։</em>",
      "reviews.sub": "Վստահությունը գալիս է իրական մնալուց։ Փոխարինեք այս օրինակները հաստատված հյուրերի կարծիքներով։",
      "reviews.sample": "Այս կարծիքները միայն օրինակ են և իրական հյուրերից չեն։",
      "location.eyebrow": "Գտնվելու վայր", "location.title": "Մոտ՝ <em>ամեն ինչին, ինչ պետք է։</em>",
      "location.sub": "Հեռավորությունները ոտքով գնահատական են։ Հաստատեք հոստելի հետ։",
      "faq.eyebrow": "Հաճախ տրվող հարցեր", "faq.title": "Լավ է <em>իմանալ։</em>", "faq.sub": "Ամենից հաճախ տրվող հարցերի կարճ պատասխաններ։",
      "contact.eyebrow": "Կապ", "contact.title": "Հարցրեք ցանկացած բան։ <em>Պատասխանում ենք WhatsApp-ով։</em>",
      "contact.sub": "Գրեք հաղորդագրություն՝ մահճակալների, ամսաթվերի և գների մասին հարցնելու համար։ Հոստելը կհաստատի ձեր ամրագրումը։",
      "contact.wa": "WhatsApp", "contact.phone": "Հեռախոս", "contact.ig": "Instagram",
      "contact.waHint": "Համարը շուտով", "contact.phoneHint": "Համարը շուտով", "contact.igHint": "Հաշիվը շուտով",
      "contact.waMsg": "Բարև։ Ուզում եմ մահճակալ ամրագրել Grammy-ում։",
      "cta.book": "Ամրագրել", "cta.contact": "Կապվել հոստելի հետ", "cta.howContact": "Ինչպես կապվել",
      "plan.title": "GRAMMY — ՀԱՏԱԿԱԳԻԾ",
      "plan.footnote": "Ցուցադրական հայեցակարգային հատակագիծ, ոչ իրական ճարտարապետական նախագիծ։",
      "plan.summary": "6 ՍԵՆՅԱԿ · 1 ՄԻՋԱՆՑ", "plan.corridor": "ՄԻՋԱՆՑ", "plan.lounge": "ՀԱՆԳԻՍՏԻ ՍԵՆՅԱԿ",
      "plan.reception": "ՌԵՑԵՊՑԻԱ", "plan.entrance": "ՄՈՒՏՔ", "plan.availableBeds": "ԱԶԱՏ ՄԱՀՃԱԿԱԼՆԵՐ",
      "plan.bedsFree": "ազատ մահճակալ", "plan.bedsAvailable": "ազատ մահճակալ",
      "plan.ask": "Հարցնել {room}-ի մասին", "plan.waitlist": "Միանալ սպասման ցուցակին",
      "plan.waMsg": "Բարև։ {room}-ում ազատ մահճակալ կա՞ Grammy-ում։",
      "plan.roomWord": "Սենյակ",
      "status.full": "Լրիվ զբաղված", "status.high": "Լավ ազատություն", "status.limited": "Սահմանափակ ազատություն",
      "footer.note": "Կայքի ցուցադրական հայեցակարգ։ Գները, ազատությունը, կարծիքները և նկարագրությունները օրինակելի են և չեն ներկայացնում ստուգված տեղեկատվություն։",
      "footer.copy": "© {year} Grammy",
      "tag.placeholder": "Օրինակ", "tag.demo": "Ցուցադրական", "tag.sample": "Օրինակ",
      "plans": {
        "daily-bed": { "title": "Օրական մահճակալ", "period": "մեկ անձի / գիշեր", "description": "Մահճակալ միայն կանանց համար նախատեսված ընդհանուր սենյակում։ Հարմար է կարճ մնալու և քաղաքով անցնող ճանապարհորդների համար։" },
        "monthly-bed": { "title": "Ամսական մահճակալ", "period": "մեկ անձի / ամիս", "description": "Մահճակալ միայն կանանց սենյակում երկար մնալու համար՝ մեկ պարզ ամսական գնով։" },
        "daily-private": { "title": "Օրական անձնական սենյակ", "period": "մեկ սենյակի / գիշեր", "description": "Ամբողջական սենյակ ձեզ կամ ձեր խմբի համար։ Ազատությունը հաստատում է հոստելը։" },
        "monthly-private": { "title": "Ամսական անձնական սենյակ", "period": "մեկ սենյակի / ամիս", "description": "Անձնական սենյակ ամբողջ ամսվա համար։ Ազատությունը հաստատում է հոստելը։" }
      },
      "safety": [
        { "title": "Միայն կանանց սենյակներ", "text": "Յուրաքանչյուր սենյակ վերապահված է կին հյուրերի համար։" },
        { "title": "24-ժամյա ընդունարան", "text": "Անձնակազմը գրասեղանի մոտ է ամբողջ օրը։" },
        { "title": "Փակվող պահարաններ", "text": "Յուրաքանչյուր մահճակալ ունի պահարան, որպեսզի արժեքավոր իրերը ձեզ հետ լինեն։" },
        { "title": "Խելացի քարտով մուտք", "text": "Յուրաքանչյուր հյուր մտնում է իր քարտով, մուտքը սահմանափակված է հոստելով։" },
        { "title": "Տեսահսկում ընդհանուր տարածքներում", "text": "Տեսախցիկները ծածկում են միայն մուտքերն ու ընդհանուր տարածքները, երբեք սենյակներն ու սանհանգույցը։" },
        { "title": "Անձնական վարագույրներ", "text": "Յուրաքանչյուր մահճակալ ունի վարագույր՝ գաղտնիության համար։" }
      ],
      "amenities": ["Մազի չորացուցիչ", "Արդուկ", "Ընդհանուր խոհանոց", "Արագ Wi-Fi", "Լվացքի մեքենա", "Սրբիչներ և սավաններ", "Ուղեբեռի պահեստավորում", "Էլ. վարդակ յուրաքանչյուր մահճակալի մոտ"],
      "gallery": [
        { "title": "Հանգստի սենյակ", "caption": "Բազմոցներ և տեղ՝ այլ հյուրերի հետ ծանոթանալու համար" },
        { "title": "Խոհանոց", "caption": "Ընդհանուր խոհանոց՝ պարզ պահեստներով" },
        { "title": "Պատշգամբ", "caption": "Թարմ օդ և հանգիստ անկյուն" },
        { "title": "Լվացքատուն", "caption": "Լվացքի և չորացման մեքենա" }
      ],
      "reviews": [
        { "text": "Օրինակ կարծիք. առաջին գիշերից զգացի անվտանգություն, ընդունարանը միշտ օգնում էր։", "author": "Օրինակ հյուր" },
        { "text": "Օրինակ կարծիք. մաքուր սենյակներ, աշխատող պահարաններ և խոհանոց, որից իսկապես հաճույք ստացա։", "author": "Օրինակ հյուր" },
        { "text": "Օրինակ կարծիք. գիշերները հանգիստ են, կենտրոն հասնելը հեշտ է ոտքով։", "author": "Օրինակ հյուր" }
      ],
      "nearby": [
        { "place": "Մետրոյի կայարան", "detail": "մոտ 5 րոպե ոտքով" },
        { "place": "Ավտոբուսի կանգառ", "detail": "մոտ 2 րոպե ոտքով" },
        { "place": "Սուպերմարկետ", "detail": "մոտ 3 րոպե ոտքով" },
        { "place": "Դեղատուն", "detail": "մոտ 4 րոպե ոտքով" },
        { "place": "Կենտրոն և գլխավոր հրապարակ", "detail": "մոտ 15 րոպե ոտքով" }
      ],
      "faq": [
        { "q": "Ո՞ր ժամին է մուտքը և ելքը։", "a": "Մուտքը՝ 14:00-ից, ելքը՝ մինչև 11:00 (պետք է հաստատվի)։" },
        { "q": "Ելքից հետո կարո՞ղ եմ ուղեբեռս թողնել։", "a": "Այո, սենյակից հեռանալուց հետո ուղեբեռի պահեստավորումը հասանելի է (պետք է հաստատվի)։" },
        { "q": "Սրբիչներն ու սավանները ներառված են՞։", "a": "Այո, սրբիչներն ու մահճակալի սավանները ներառված են ձեր մնալու ընթացքում (պետք է հաստատվի)։" },
        { "q": "Կարո՞ղ եմ տղամարդ հյուր բերել։", "a": "Ոչ։ Սենյակներն ու հոստելը միայն կին հյուրերի համար են (կանոնները պետք է հաստատվեն)։" },
        { "q": "Կա՞ արգելված ժամ։", "a": "Ներքին կանոնները և մուտքի ժամերը կուղարկվեն ամրագրելիս (պետք է հաստատվի)։" },
        { "q": "Ի՞նչ լեզուներով են խոսում անձնակազմը։", "a": "Անգլերեն, պարսկերեն և հայերեն (պետք է հաստատվի)։" }
      ]
    },

    /* ================= RUSSIAN ================= */
    ru: {
      "skip": "Перейти к содержанию",
      "brand.aria": "Grammy — на главную",
      "brand.sub": "Только для женщин · Ереван",
      "rooms.scroll": "План этажа — на маленьких экранах листайте в сторону",
      "plan.askGeneric": "Узнать про эту комнату",
      "meta.title": "Grammy — женский хостел, Ереван, Армения",
      "site.location": "Ереван, Армения",
      "nav.about": "О нас", "nav.safety": "Безопасность", "nav.rooms": "Комнаты",
      "nav.prices": "Цены", "nav.faq": "FAQ", "nav.contact": "Контакты", "nav.book": "Забронировать",
      "nav.menuOpen": "Открыть меню", "nav.menuClose": "Закрыть меню",
      "lang.label": "Язык", "theme.toggle": "Переключить светлую и тёмную тему",
      "hero.w1": "Grammy", "hero.w2": "Hostel", "hero.w3": "Только для женщин",
      "hero.tagline": "Спокойный и безопасный дом для женщин-путешественниц. <em>Ваш Ереван.</em>",
      "hero.book": "Забронировать в WhatsApp", "hero.rooms": "Посмотреть свободные места",
      "hero.caption": "Места на ночь · Проживание на месяц",
      "hero.scroll": "Перейти к разделу «О нас»",
      "about.eyebrow": "О хостеле",
      "about.title": "Тихая и дружелюбная база <em>для женщин-путешественниц.</em>",
      "about.lead": "Grammy предлагает общие женские спальные места для путешественниц, студенток и тех, кто остаётся надолго — на ночь или на месяц.",
      "about.placeholder": "<span class=\"tag\">Заглушка</span> Этот текст — редактируемый пример. История, адрес и удобства хостела появятся здесь, когда владелец их предоставит.",
      "about.p1": "Женские спальные комнаты", "about.p2": "Место на ночь или на месяц", "about.p3": "Свободные места видно сразу",
      "safety.eyebrow": "Безопасность и удобства", "safety.title": "Чувствуйте себя спокойно <em>от заселения до выезда.</em>",
      "safety.sub": "Что хостел делает, чтобы гостьям было безопасно и комфортно.",
      "safety.demo": "Перед публикацией страницы подтвердите каждый пункт с хостелом.",
      "safety.amenities": "Удобства",
      "rooms.eyebrow": "Комнаты", "rooms.title": "Найдите свою кровать <em>на плане.</em>",
      "rooms.sub": "Наведите курсор или нажмите на комнату, чтобы увидеть свободные места. Все спальные комнаты только для женщин.",
      "rooms.hint": "← Проведите, чтобы увидеть весь этаж →",
      "rooms.panelEyebrow": "Выбранная комната", "rooms.empty": "Выберите комнату на плане, чтобы увидеть подробности.",
      "rooms.available": "Свободных мест", "rooms.capacity": "Всего мест",
      "rooms.legendHigh": "Много свободных мест", "rooms.legendLimited": "Мало свободных мест", "rooms.legendFull": "Всё занято",
      "rooms.demo": "Наличие мест показано для демонстрации.",
      "shared.eyebrow": "Общие пространства", "shared.title": "Где вы <em>встречаетесь и отдыхаете.</em>",
      "shared.sub": "Гостиная, кухня, прачечная и балкон — места, где гости знакомятся друг с другом.",
      "shared.placeholder": "Настоящие фото комнат и общих зон заменят эти рамки.",
      "photo.soon": "Фото скоро",
      "prices.eyebrow": "Цены", "prices.title": "Простые цены, <em>без сюрпризов.</em>",
      "prices.sub": "Выберите место на одну ночь или поселитесь на месяц.",
      "prices.private": "Отдельные комнаты", "prices.badge": "Долгое проживание",
      "prices.demo": "Цены указаны как примеры и не являются реальными ценами хостела.",
      "reviews.eyebrow": "Отзывы гостей", "reviews.title": "Что говорят <em>гости.</em>",
      "reviews.sub": "Доверие строится на реальном проживании. Замените эти примеры проверенными отзывами гостей.",
      "reviews.sample": "Эти отзывы — только примеры и не написаны реальными гостями.",
      "location.eyebrow": "Расположение", "location.title": "Рядом <em>со всем, что нужно.</em>",
      "location.sub": "Расстояния пешком приблизительные. Уточните их у хостела.",
      "faq.eyebrow": "FAQ", "faq.title": "Полезно <em>знать.</em>", "faq.sub": "Короткие ответы на самые частые вопросы.",
      "contact.eyebrow": "Контакты", "contact.title": "Спрашивайте что угодно. <em>Отвечаем в WhatsApp.</em>",
      "contact.sub": "Напишите, чтобы узнать о местах, датах и ценах. Хостел подтвердит бронь вместе с вами.",
      "contact.wa": "WhatsApp", "contact.phone": "Телефон", "contact.ig": "Instagram",
      "contact.waHint": "Номер скоро", "contact.phoneHint": "Номер скоро", "contact.igHint": "Аккаунт скоро",
      "contact.waMsg": "Здравствуйте! Хочу забронировать место в Grammy.",
      "cta.book": "Забронировать", "cta.contact": "Связаться с хостелом", "cta.howContact": "Как связаться",
      "plan.title": "GRAMMY — ПЛАН ЭТАЖА",
      "plan.footnote": "Концептуальная схема для демонстрации — не настоящий архитектурный план.",
      "plan.summary": "6 КОМНАТ · 1 КОРИДОР", "plan.corridor": "КОРИДОР", "plan.lounge": "ГОСТИНАЯ",
      "plan.reception": "РЕСЕПШН", "plan.entrance": "ВХОД", "plan.availableBeds": "СВОБОДНЫЕ МЕСТА",
      "plan.bedsFree": "свободно", "plan.bedsAvailable": "свободно",
      "plan.ask": "Узнать про {room}", "plan.waitlist": "Встать в лист ожидания",
      "plan.waMsg": "Здравствуйте! Есть ли свободное место в {room} в Grammy?",
      "plan.roomWord": "Комната",
      "status.full": "Всё занято", "status.high": "Много свободных мест", "status.limited": "Мало свободных мест",
      "footer.note": "Концепт сайта для демонстрации. Цены, наличие мест, отзывы и описания — примеры и не являются проверенной информацией о бизнесе.",
      "footer.copy": "© {year} Grammy",
      "tag.placeholder": "Заглушка", "tag.demo": "Демо", "tag.sample": "Пример",
      "plans": {
        "daily-bed": { "title": "Место на ночь", "period": "за человека / ночь", "description": "Место в общей спальне только для женщин. Подходит для коротких поездок и тех, кто проездом в городе." },
        "monthly-bed": { "title": "Место на месяц", "period": "за человека / месяц", "description": "Место в спальне только для женщин для долгого проживания — одна простая месячная цена." },
        "daily-private": { "title": "Отдельная комната на ночь", "period": "за комнату / ночь", "description": "Вся комната для вас или вашей группы. Наличие подтверждает хостел." },
        "monthly-private": { "title": "Отдельная комната на месяц", "period": "за комнату / месяц", "description": "Отдельная комната на целый месяц. Наличие подтверждает хостел." }
      },
      "safety": [
        { "title": "Спальни только для женщин", "text": "Каждая спальня предназначена только для гостий." },
        { "title": "Ресепшен 24 часа", "text": "Персонал на стойке круглосуточно." },
        { "title": "Закрывающиеся шкафчики", "text": "У каждого места есть шкафчик, чтобы ценные вещи были с вами." },
        { "title": "Вход по умной карте", "text": "Каждая гостья входит по своей карте, доступ ограничен территорией хостела." },
        { "title": "Видеонаблюдение в общих зонах", "text": "Камеры снимают только входы и общие пространства, но не спальни и санузлы." },
        { "title": "Личные шторы", "text": "У каждого места есть штора для приватности." }
      ],
      "amenities": ["Фен", "Утюг", "Общая кухня", "Быстрый Wi-Fi", "Стиральная машина", "Полотенца и постельное бельё", "Хранение багажа", "Розетка у каждого места"],
      "gallery": [
        { "title": "Гостиная", "caption": "Диваны и место, чтобы познакомиться с гостями" },
        { "title": "Кухня", "caption": "Общая кухня с базовой посудой" },
        { "title": "Балкон", "caption": "Свежий воздух и тихий уголок" },
        { "title": "Прачечная", "caption": "Стиральная и сушильная машины" }
      ],
      "reviews": [
        { "text": "Пример отзыва: с первой ночи было спокойно, на ресепшене всегда помогали.", "author": "Пример гостьи" },
        { "text": "Пример отзыва: чистые комнаты, рабочие шкафчики и кухня, которой было приятно пользоваться.", "author": "Пример гостьи" },
        { "text": "Пример отзыва: ночью тихо, до центра легко дойти пешком.", "author": "Пример гостьи" }
      ],
      "nearby": [
        { "place": "Станция метро", "detail": "около 5 мин пешком" },
        { "place": "Автобусная остановка", "detail": "около 2 мин пешком" },
        { "place": "Супермаркет", "detail": "около 3 мин пешком" },
        { "place": "Аптека", "detail": "около 4 мин пешком" },
        { "place": "Центр и главная площадь", "detail": "около 15 мин пешком" }
      ],
      "faq": [
        { "q": "Во сколько заезд и выезд?", "a": "Заезд с 14:00, выезд до 11:00 (уточняется)." },
        { "q": "Можно оставить багаж после выезда?", "a": "Да, хранение багажа доступно после освобождения комнаты (уточняется)." },
        { "q": "Полотенца и постельное бельё включены?", "a": "Да, полотенца и постельное бельё входят в проживание (уточняется)." },
        { "q": "Можно привести гостя-мужчину?", "a": "Нет. Спальни и хостел предназначены только для женщин (правила уточняются)." },
        { "q": "Есть ли комендантский час?", "a": "Правила проживания и время входа отправим при бронировании (уточняется)." },
        { "q": "На каких языках говорит персонал?", "a": "Английский, персидский и армянский (уточняется)." }
      ]
    }
  };

  var LANGS = [
    { code: "en", native: "English", short: "EN", dir: "ltr" },
    { code: "fa", native: "فارسی", short: "FA", dir: "rtl" },
    { code: "hy", native: "Հայերեն", short: "HY", dir: "ltr" },
    { code: "ru", native: "Русский", short: "RU", dir: "ltr" }
  ];
  var STORAGE = "her-hostel-lang";
  var current = "en";

  function t(key) {
    var d = DICT[current];
    if (d && d[key] !== undefined) return d[key];
    return DICT.en[key] !== undefined ? DICT.en[key] : key;
  }

  /* Persian keeps Latin digits in prices; the year token is filled here */
  function applyStatic() {
    var html = document.documentElement;
    var meta = LANGS.filter(function (l) { return l.code === current; })[0];
    html.lang = current;
    html.dir = meta.dir;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var val = t(key);
      if (typeof val !== "string") continue;
      val = val.replace("{year}", String(new Date().getFullYear()));
      if (nodes[i].hasAttribute("data-i18n-html")) nodes[i].innerHTML = val;
      else nodes[i].textContent = val;
    }
    var alt = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < alt.length; j++) {
      alt[j].setAttribute("aria-label", t(alt[j].getAttribute("data-i18n-aria")));
    }
    document.title = t("meta.title");
    var label = document.querySelector("#lang-current");
    if (label) label.textContent = meta.short;
  }

  function setLang(code) {
    if (!DICT[code]) return;
    current = code;
    try { localStorage.setItem(STORAGE, code); } catch (e) { /* private mode */ }
    applyStatic();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: code } }));
  }

  function detect() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE); } catch (e) { /* ignore */ }
    if (saved && DICT[saved]) return saved;
    var n = (navigator.language || "en").slice(0, 2).toLowerCase();
    return DICT[n] ? n : "en";
  }

  window.t = t;
  window.I18N = { t: t, setLang: setLang, getLang: function () { return current; }, LANGS: LANGS };
  current = detect();
  applyStatic();
})();
