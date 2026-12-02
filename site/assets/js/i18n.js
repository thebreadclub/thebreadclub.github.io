/*
 * The Bread Club: English and Hebrew text.
 * Hebrew was written by Claude and must be proofread by a native speaker before launch
 * (checklist kept in the owners' private guide).
 */
var BreadClubI18n = (function () {
  'use strict';

  var T = {
    en: {
      'meta.title': 'The Bread Club | Homemade sourdough in Ra\'anana',
      'meta.orderTitle': 'Order | The Bread Club',
      'nav.menu': 'menu', 'nav.how': 'how it works', 'nav.about': 'about', 'nav.order': 'Order',
      'nav.lang': 'עברית', 'nav.langLabel': 'קראו את האתר בעברית', 'nav.home': 'The Bread Club, home',
      'hero.line': 'homemade sourdough, baked to order', 'hero.place': 'Ra\'anana', 'hero.title': 'Sourdough, baked to order.',
      'menu.addLink': 'Order this', 'loafAlt': '{name} sourdough, cut in half to show the inside',
      'cta.order': 'Order now', 'cta.menu': 'See the menu',
      'intro.lead': 'Small batches of slow sourdough, baked twice a week in Ra\'anana.',
      'intro.sub': 'Order by Sunday for Tuesday, by Wednesday for Friday.',
      'gallery.swipe': 'swipe for more', 'nav.back': 'Back to the menu',
      'nav.info': 'info', 'cta.info': 'Delivery, pickup & questions', 'info.eyebrow': 'Good to know', 'info.title': 'Info',
      'meta.infoTitle': 'Info | The Bread Club',
      'meta.wsTitle': 'Workshops | The Bread Club', 'nav.workshops': 'workshops', 'nav.pages': 'Pages',
      'ws.eyebrow': 'Workshops', 'ws.title': 'Bake with the club', 'ws.line': 'a sourdough workshop for you and your people',
      'ws.typesTitle': 'Choose your workshop',
      'ws.one.label': 'The workshop', 'ws.one.title': 'Sourdough, start to finish',
      'ws.one.text': 'Learn how we make our sourdough: feeding the starter, mixing, shaping and scoring. We plan each workshop around your group, from a relaxed first try to a hands-on deep dive.',
      'ws.one.i1': 'Shape and score your own loaf', 'ws.one.i2': 'Take home your loaf', 'ws.one.i3': 'Your own sourdough starter', 'ws.one.i4': 'Recipe card',
      'ws.f.level': 'What are you looking for?',
      'ws.lv.basic': 'A relaxed first try', 'ws.lv.basicHint': 'Beginner friendly, fun and easy',
      'ws.lv.advanced': 'A hands-on deep dive', 'ws.lv.advancedHint': 'Mix your own dough and learn our scoring',
      'ws.lv.unsure': 'Not sure yet', 'ws.lv.unsureHint': 'We\'ll help you choose',
      'ws.f.peopleUnsure': 'Not sure yet', 'ws.msg.level': 'Looking for', 'ws.msg.about': 'about {n}', 'ws.msg.notSure': 'not sure yet',
      'ws.typesIntro': 'Three levels, from a first taste to the full club experience. Every level can be a private workshop for your group.',
      'ws.t1.label': 'Level one', 'ws.t1.title': 'The Taste', 'ws.t1.time': 'about 1 hour',
      'ws.t1.text': 'A relaxed first go. Watch how sourdough comes together, then shape and score your own loaf from dough we\'ve prepared.',
      'ws.t1.i1': 'Shape and score your own loaf', 'ws.t1.i2': 'Take home your loaf', 'ws.t1.i3': 'Recipe card',
      'ws.t2.label': 'Level two', 'ws.t2.title': 'The Classic', 'ws.t2.time': 'about 1½ hours',
      'ws.t2.text': 'The real thing, hands on. Mix your own dough, shape it, score it, and pick a flavor from our menu.',
      'ws.t2.i0': 'Everything in The Taste', 'ws.t2.i1': 'Mix your own dough', 'ws.t2.i2': 'Choose a flavor for your loaf', 'ws.t2.i3': 'Your own sourdough starter',
      'ws.t3.label': 'Level three · the best', 'ws.t3.title': 'The Full Club', 'ws.t3.time': 'about 2 hours',
      'ws.t3.text': 'Everything we know. Our signature leaf and wheat scoring, two flavors, and a Bread Club gift to take home.',
      'ws.t3.i0': 'Everything in The Classic', 'ws.t3.i1': 'Learn our leaf and wheat scoring', 'ws.t3.i2': 'Bake two flavors',
      'ws.t3.i3': 'Starter in a Bread Club jar', 'ws.t3.i4': 'Your loaf wrapped in our bag and ribbon',
      'ws.basics.label': 'For anyone', 'ws.basics.title': 'Sourdough basics',
      'ws.basics.text': 'Learn to make a sourdough loaf from start to finish: feeding a starter, mixing, shaping and scoring. You leave knowing how to bake it again at home.',
      'ws.private.label': 'Just your group', 'ws.private.title': 'Private group',
      'ws.private.text': 'Your own workshop for your friends, family or team. We plan it around your occasion, at our place or yours.',
      'ws.occTitle': 'Perfect for',
      'ws.occ.birthday': 'Birthdays', 'ws.occ.night': 'A fun night out', 'ws.occ.brunch': 'Brunch',
      'ws.occ.mitzvah': 'Bar & bat mitzvahs', 'ws.occ.team': 'Team events', 'ws.occ.family': 'Family get-togethers',
      'ws.occ.other': 'Something else',
      'ws.incTitle': 'The details',
      'ws.inc.time': 'How long', 'ws.inc.timeText': '1 to 2 hours.',
      'ws.inc.home': 'You take home', 'ws.inc.homeText': 'The loaf you shaped, your own sourdough starter, and a recipe card.',
      'ws.inc.where': 'Where', 'ws.inc.whereText': 'At our place in Ra\'anana, or we come to you. We\'ll send the address on WhatsApp.',
      'ws.inc.price': 'Price', 'ws.inc.priceText': 'Every workshop is a little different, so message us for a quote.',
      'ws.formTitle': 'Plan your workshop',
      'ws.formIntro': 'Tell us a little, then send it to us on WhatsApp. We\'ll reply with dates and a price.',
      'ws.f.type': 'Workshop', 'ws.f.event': 'Your event', 'ws.f.occasion': 'Occasion', 'ws.f.choose': 'Choose…',
      'ws.f.people': 'About how many people?', 'ws.f.date': 'Preferred date (optional)', 'ws.f.dateHint': 'We\'ll confirm a date together.',
      'ws.f.where': 'Where', 'ws.f.ours': 'At your place', 'ws.f.oursHint': 'In Ra\'anana',
      'ws.f.theirs': 'At my place', 'ws.f.theirsHint': 'We come to you', 'ws.f.city': 'Which city?',
      'ws.f.you': 'You', 'ws.f.notes': 'Anything else? (optional)',
      'ws.f.send': 'Send on WhatsApp', 'ws.f.sendHint': 'Opens WhatsApp with your message ready. Just press send.',
      'ws.err.type': 'Choose what you\'re looking for.', 'ws.err.people': 'Write about how many people (1 to 60), or tick "Not sure yet".', 'ws.err.where': 'Choose where.',
      'ws.msg.hello': 'Hi! I\'d like to book a workshop with The Bread Club.', 'ws.msg.type': 'Workshop',
      'ws.msg.occasion': 'Occasion', 'ws.msg.people': 'People', 'ws.msg.date': 'Preferred date', 'ws.msg.flexible': 'flexible',
      'ws.msg.where': 'Where', 'ws.msg.ours': 'at your place', 'ws.msg.theirs': 'at my place',
      'ws.msg.name': 'Name', 'ws.msg.notes': 'Notes',
      'ws.teaser': 'Sourdough workshops for birthdays, nights out, brunches, bar and bat mitzvahs, or just for fun. At our place or yours.',
      'ws.teaserCta': 'See workshops',
      'menu.title': 'The menu',
      'menu.original': 'The original', 'menu.collection': 'The collection', 'menu.extras': 'Extras',
      'menu.delivery': 'Delivery, Tue & Fri', 'menu.deliveryNote': 'free on orders of 100 ₪ or more',
      'menu.pay1': 'Payment via Bit confirms your order', 'menu.pay2': 'or cash at the door',
      'menu.tagline': 'members only. everyone\'s a member.',
      'how.label': 'How ordering works',
      'how.1.title': 'Choose', 'how.1.text': 'Pick a bake day, Tuesday or Friday, and your loaves.',
      'how.2.title': 'Pay', 'how.2.text': 'Bit with your full name in the note, or cash at the door. Your order is confirmed once it\'s paid.',
      'how.3.title': 'Enjoy', 'how.3.text': 'We deliver to your door, or you pick up. We\'ll send the pickup address on WhatsApp.',
      'info.label': 'Delivery & pickup',
      'info.days': 'Bake days', 'info.daysText': 'Tuesday and Friday',
      'info.cutoff': 'Order by', 'info.cutoffText': 'Sunday 4pm for Tuesday. Wednesday 4pm for Friday.',
      'info.delivery': 'Delivery', 'info.deliveryText': '+5 ₪, free on orders of 100 ₪ or more. Ra\'anana, Herzliya and close by. Further away for bigger orders, just ask.',
      'info.pickup': 'Pickup', 'info.pickupText': 'Free. We\'ll send you the address on WhatsApp after you order.',
      'info.payment': 'Payment', 'info.paymentText': 'Bit to 054-911-2175 with your full name in the note, or cash at the door.',
      'info.limit': 'Each bake', 'info.limitText': 'We bake a small batch each day. When it\'s full, message us and we\'ll see what we can do.',
      'about.label': 'About the club',
      'about.title': 'Two friends, one oven',
      'about.p1': 'The Bread Club is Eliana and Shayna, two friends baking sourdough in Ra\'anana.',
      'about.p2': 'Last year we baked plain loaves for neighbours and friends. This year we came back with new flavors and new packaging, and the same slow sourdough.',
      'about.p3': 'Every loaf is baked to order, twice a week.',
      'gallery.label': 'From the oven',
      'gallery.more': 'more on Instagram',
      'faq.label': 'Questions',
      'faq.q1': 'Can I order a different flour, like spelt?', 'faq.a1': 'Yes. Message us on WhatsApp, minimum 2 loaves.',
      'faq.q2': 'Do you deliver outside Ra\'anana?', 'faq.a2': 'We deliver around Ra\'anana, Herzliya and close by. For bigger orders we\'re happy to drive further, so message us first.',
      'faq.q3': 'I have an allergy.', 'faq.a3': 'Please write it in the notes when you order.',
      'faq.q4': 'How do you match my Bit payment?', 'faq.a4': 'By your full name in the Bit note, so please don\'t skip it.',
      'contact.label': 'Say hello', 'contact.title': 'Questions? Message us',
      'contact.instagram': 'Follow on Instagram', 'contact.wa': 'WhatsApp {name}',
      'baker.0': 'Eliana', 'baker.1': 'Shayna', 'nav.skip': 'Skip to content',
      'menu.noscript': 'Please turn on JavaScript to see the menu, or see it on Instagram.',
      'footer.est': 'Est. 2025', 'footer.small': 'Homemade sourdough, baked to order in Ra\'anana.',
      // order page
      'order.label': 'Order', 'order.title': 'Place an order', 'order.line': 'baked to order, Tuesdays and Fridays',
      'order.day': 'Bake day', 'order.loaves': 'Your loaves', 'order.method': 'Pickup or delivery',
      'order.details': 'Your details', 'order.payment': 'Payment', 'order.notes': 'Notes',
      'order.orderBy': 'order by {day}, 4pm',
      'order.soldOut': 'fully booked', 'order.askRoom': 'Message us to check for room',
      'order.loadingDays': 'Checking bake days…',
      'order.daysError': 'We couldn\'t load the bake days. Check your connection and try again.',
      'order.retry': 'Try again',
      'order.noDays': 'Ordering is closed right now. Message us on WhatsApp.',
      'order.less': 'One less {item}', 'order.more': 'One more {item}',
      'order.pickup': 'Pickup', 'order.pickupHint': 'Free. We\'ll send the address on WhatsApp.',
      'order.delivery': 'Delivery', 'order.deliveryHint': '+5 ₪, free from 100 ₪. Ra\'anana, Herzliya and close by.',
      'order.address': 'Delivery address', 'order.addressHint': 'Street, number, city. Further away? Message us first.',
      'order.name': 'Full name', 'order.phone': 'Mobile number', 'order.phoneHint': 'We\'ll message you on WhatsApp.',
      'order.bit': 'Bit', 'order.bitHint': 'Pay to 054-911-2175 with your full name in the note.',
      'order.cash': 'Cash at the door', 'order.cashHint': 'Pay when you get your bread.',
      'order.notesLabel': 'Notes or allergies (optional)',
      'order.subtotal': 'Loaves', 'order.deliveryFee': 'Delivery', 'order.free': 'free', 'order.total': 'Total',
      'order.submit': 'Place order', 'order.sending': 'Placing your order…',
      'order.confirmNote': 'Bit payment confirms your order. Cash is paid at the door.',
      'done.confirmBit': 'Your order is confirmed once your Bit payment arrives.', 'done.confirmCash': 'See you at the door.',
      'order.left': 'Only {n} loaves left for {day}. Choose fewer, or message us to check.',
      'order.leftOne': 'Only 1 loaf left for {day}. Choose fewer, or message us to check.',
      'order.fullNow': '{day} just filled up. Choose another day, or message us to check for room.',
      'order.dayClosed': 'Ordering for that day just closed. Please choose another day.',
      'order.unknown': 'We couldn\'t confirm your order went through. Please tap "Place order" again on this page. It\'s safe: from this page you won\'t get a duplicate order. Still stuck? Message us:',
      'order.fix': 'Please check the highlighted fields.',
      'order.offline': 'Online ordering opens soon. For now, please use our order form.',
      'order.useForm': 'Open the order form',
      'err.name': 'Please write your full name.', 'err.phone': 'Please enter an Israeli mobile number, like 054-123-4567.',
      'err.items': 'Choose at least one loaf.', 'err.method': 'Choose pickup or delivery.',
      'err.address': 'Please write the delivery address.', 'err.payment': 'Choose how you\'ll pay.',
      'err.date': 'Choose a bake day.', 'err.notes': 'Notes are too long (500 characters max).',
      'err.too_long': 'This is too long.',
      // confirmation
      'done.label': 'Order received', 'done.title': 'Thank you, {name}',
      'done.summary': 'Order #{n} · {day} · {loaves} loaves',
      'done.summaryOne': 'Order #{n} · {day} · 1 loaf',
      'done.payBit': 'To confirm, send {total} by Bit to', 'done.payBitNote': 'Write your full name in the Bit note so we can match it to your order.',
      'done.copy': 'Copy number', 'done.copied': 'Copied',
      'done.payCash': 'Please have {total} in cash ready when you get your bread.',
      'done.pickup': 'We\'ll send you the pickup address on WhatsApp.',
      'done.delivery': 'We\'ll deliver to the address you gave us.',
      'done.questions': 'Questions or changes? Message us on WhatsApp.',
      'done.another': 'Place another order',
      'wa.room': 'Hi, I\'d like to order for {day}: {items}. Is there room?',
      'wa.hello': 'Hi, I have a question about The Bread Club.',
      'wa.check': 'Hi, I just ordered on the website for {day} ({items}) and I\'m not sure it went through. My name is {name}. Can you check?',
    },
    he: {
      'meta.title': 'The Bread Club | לחם מחמצת ביתי ברעננה',
      'meta.orderTitle': 'הזמנה | The Bread Club',
      'nav.menu': 'תפריט', 'nav.how': 'איך מזמינים', 'nav.about': 'עלינו', 'nav.order': 'להזמנה',
      'nav.lang': 'English', 'nav.langLabel': 'Read this site in English', 'nav.home': 'The Bread Club, דף הבית',
      'hero.line': 'לחם מחמצת ביתי, נאפה לפי הזמנה', 'hero.place': 'רעננה', 'hero.title': 'מחמצת, נאפית לפי הזמנה.',
      'menu.addLink': 'להזמנה', 'loafAlt': 'לחם {name}, חצוי כדי להראות את הפנים',
      'cta.order': 'להזמנה', 'cta.menu': 'לתפריט',
      'intro.lead': 'מחמצת איטית בכמויות קטנות, נאפית פעמיים בשבוע ברעננה.',
      'intro.sub': 'מזמינים עד ראשון לשלישי, ועד רביעי לשישי.',
      'gallery.swipe': 'החליקו לעוד', 'nav.back': 'חזרה לתפריט',
      'nav.info': 'מידע', 'cta.info': 'משלוח, איסוף ושאלות', 'info.eyebrow': 'כדאי לדעת', 'info.title': 'מידע',
      'meta.infoTitle': 'מידע | The Bread Club',
      'meta.wsTitle': 'סדנאות | The Bread Club', 'nav.workshops': 'סדנאות', 'nav.pages': 'עמודים',
      'ws.eyebrow': 'סדנאות', 'ws.title': 'אופים עם המועדון', 'ws.line': 'סדנת מחמצת בשבילכם ובשביל האנשים שלכם',
      'ws.typesTitle': 'בחרו את הסדנה שלכם',
      'ws.one.label': 'הסדנה', 'ws.one.title': 'מחמצת, מההתחלה ועד הסוף',
      'ws.one.text': 'לומדים איך אנחנו מכינות את המחמצת שלנו: האכלת המחמצת, לישה, עיצוב וחריצה. מתכננות כל סדנה לפי הקבוצה שלכם, מהיכרות רגועה ועד צלילה לעומק בידיים.',
      'ws.one.i1': 'מעצבים וחורצים לחם משלכם', 'ws.one.i2': 'לוקחים את הלחם הביתה', 'ws.one.i3': 'מחמצת משלכם', 'ws.one.i4': 'כרטיס מתכון',
      'ws.f.level': 'מה אתם מחפשים?',
      'ws.lv.basic': 'היכרות רגועה', 'ws.lv.basicHint': 'מתאים למתחילים, כיף וקל',
      'ws.lv.advanced': 'צלילה לעומק', 'ws.lv.advancedHint': 'לשים בצק משלכם ולומדים את החריצות שלנו',
      'ws.lv.unsure': 'עוד לא בטוחים', 'ws.lv.unsureHint': 'נעזור לכם לבחור',
      'ws.f.peopleUnsure': 'עוד לא יודעים', 'ws.msg.level': 'מחפשים', 'ws.msg.about': 'בערך {n}', 'ws.msg.notSure': 'עוד לא יודעים',
      'ws.typesIntro': 'שלוש רמות, מטעימה ראשונה ועד חוויית המועדון המלאה. כל רמה יכולה להיות סדנה פרטית לקבוצה שלכם.',
      'ws.t1.label': 'רמה ראשונה', 'ws.t1.title': 'The Taste', 'ws.t1.time': 'כשעה',
      'ws.t1.text': 'היכרות רגועה. רואים איך מחמצת נוצרת, ואז מעצבים וחורצים לחם משלכם מבצק שהכנו מראש.',
      'ws.t1.i1': 'מעצבים וחורצים לחם משלכם', 'ws.t1.i2': 'לוקחים את הלחם הביתה', 'ws.t1.i3': 'כרטיס מתכון',
      'ws.t2.label': 'רמה שנייה', 'ws.t2.title': 'The Classic', 'ws.t2.time': 'כשעה וחצי',
      'ws.t2.text': 'הדבר האמיתי, בידיים. לשים בצק משלכם, מעצבים, חורצים ובוחרים טעם מהתפריט שלנו.',
      'ws.t2.i0': 'כל מה שיש ב-The Taste', 'ws.t2.i1': 'לשים בצק משלכם', 'ws.t2.i2': 'בוחרים טעם ללחם', 'ws.t2.i3': 'מחמצת משלכם',
      'ws.t3.label': 'רמה שלישית · הכי טובה', 'ws.t3.title': 'The Full Club', 'ws.t3.time': 'כשעתיים',
      'ws.t3.text': 'כל מה שאנחנו יודעות. חריצת העלים והשיבולים שלנו, שני טעמים, ומתנה של The Bread Club הביתה.',
      'ws.t3.i0': 'כל מה שיש ב-The Classic', 'ws.t3.i1': 'לומדים את חריצת העלים והשיבולים שלנו', 'ws.t3.i2': 'אופים שני טעמים',
      'ws.t3.i3': 'מחמצת בצנצנת של The Bread Club', 'ws.t3.i4': 'הלחם עטוף בשקית ובסרט שלנו',
      'ws.basics.label': 'לכולם', 'ws.basics.title': 'יסודות המחמצת',
      'ws.basics.text': 'לומדים להכין לחם מחמצת מההתחלה ועד הסוף: האכלת המחמצת, לישה, עיצוב וחריצה. יוצאים עם הידע לאפות שוב בבית.',
      'ws.private.label': 'רק הקבוצה שלכם', 'ws.private.title': 'סדנה פרטית',
      'ws.private.text': 'סדנה משלכם לחברים, למשפחה או לצוות. מתכננות אותה סביב האירוע שלכם, אצלנו או אצלכם.',
      'ws.occTitle': 'מושלם ל',
      'ws.occ.birthday': 'ימי הולדת', 'ws.occ.night': 'ערב כיף', 'ws.occ.brunch': 'בראנץ׳',
      'ws.occ.mitzvah': 'בר ובת מצווה', 'ws.occ.team': 'ערבי צוות', 'ws.occ.family': 'מפגשים משפחתיים',
      'ws.occ.other': 'משהו אחר',
      'ws.incTitle': 'הפרטים',
      'ws.inc.time': 'כמה זמן', 'ws.inc.timeText': 'שעה עד שעתיים.',
      'ws.inc.home': 'לוקחים הביתה', 'ws.inc.homeText': 'את הלחם שעיצבתם, מחמצת משלכם וכרטיס מתכון.',
      'ws.inc.where': 'איפה', 'ws.inc.whereText': 'אצלנו ברעננה, או שאנחנו מגיעות אליכם. את הכתובת נשלח בוואטסאפ.',
      'ws.inc.price': 'מחיר', 'ws.inc.priceText': 'כל סדנה קצת שונה, אז כתבו לנו לקבלת הצעת מחיר.',
      'ws.formTitle': 'תכננו את הסדנה שלכם',
      'ws.formIntro': 'ספרו לנו קצת, ושלחו לנו בוואטסאפ. נחזור אליכם עם תאריכים ומחיר.',
      'ws.f.type': 'סדנה', 'ws.f.event': 'האירוע שלכם', 'ws.f.occasion': 'סוג האירוע', 'ws.f.choose': 'בחרו…',
      'ws.f.people': 'בערך כמה משתתפים?', 'ws.f.date': 'תאריך מועדף (לא חובה)', 'ws.f.dateHint': 'נקבע תאריך ביחד.',
      'ws.f.where': 'איפה', 'ws.f.ours': 'אצלכן', 'ws.f.oursHint': 'ברעננה',
      'ws.f.theirs': 'אצלי', 'ws.f.theirsHint': 'אתן מגיעות אליי', 'ws.f.city': 'באיזו עיר?',
      'ws.f.you': 'הפרטים שלכם', 'ws.f.notes': 'עוד משהו? (לא חובה)',
      'ws.f.send': 'לשליחה בוואטסאפ', 'ws.f.sendHint': 'וואטסאפ ייפתח עם ההודעה מוכנה. רק ללחוץ שלח.',
      'ws.err.type': 'בחרו מה אתם מחפשים.', 'ws.err.people': 'כתבו בערך כמה משתתפים (1 עד 60), או סמנו "עוד לא יודעים".', 'ws.err.where': 'בחרו איפה.',
      'ws.msg.hello': 'היי! אשמח להזמין סדנה עם The Bread Club.', 'ws.msg.type': 'סדנה',
      'ws.msg.occasion': 'אירוע', 'ws.msg.people': 'משתתפים', 'ws.msg.date': 'תאריך מועדף', 'ws.msg.flexible': 'גמיש',
      'ws.msg.where': 'איפה', 'ws.msg.ours': 'אצלכן', 'ws.msg.theirs': 'אצלי',
      'ws.msg.name': 'שם', 'ws.msg.notes': 'הערות',
      'ws.teaser': 'סדנאות מחמצת לימי הולדת, ערבי כיף, בראנץ׳, בר ובת מצווה, או סתם בשביל הכיף. אצלנו או אצלכם.',
      'ws.teaserCta': 'לסדנאות',
      'menu.title': 'התפריט',
      'menu.original': 'הקלאסי', 'menu.collection': 'הקולקציה', 'menu.extras': 'תוספות',
      'menu.delivery': 'משלוח, שלישי ושישי', 'menu.deliveryNote': 'חינם בהזמנה מ-100 ₪',
      'menu.pay1': 'תשלום בביט מאשר את ההזמנה', 'menu.pay2': 'או מזומן בדלת',
      'menu.tagline': 'members only. everyone\'s a member.',
      'how.label': 'איך מזמינים',
      'how.1.title': 'בוחרים', 'how.1.text': 'בוחרים יום אפייה, שלישי או שישי, ואת הלחמים.',
      'how.2.title': 'משלמים', 'how.2.text': 'בביט עם השם המלא בהערה, או במזומן בדלת. ההזמנה מאושרת אחרי התשלום.',
      'how.3.title': 'נהנים', 'how.3.text': 'אנחנו מביאות עד הבית, או שאתם אוספים. את כתובת האיסוף נשלח בוואטסאפ.',
      'info.label': 'משלוח ואיסוף',
      'info.days': 'ימי אפייה', 'info.daysText': 'שלישי ושישי',
      'info.cutoff': 'מזמינים עד', 'info.cutoffText': 'ראשון ב-16:00 לשלישי. רביעי ב-16:00 לשישי.',
      'info.delivery': 'משלוח', 'info.deliveryText': 'תוספת 5 ₪, חינם בהזמנה מ-100 ₪. רעננה, הרצליה והסביבה. להזמנות גדולות אפשר גם רחוק יותר, רק תשאלו.',
      'info.pickup': 'איסוף', 'info.pickupText': 'חינם. את הכתובת נשלח בוואטסאפ אחרי ההזמנה.',
      'info.payment': 'תשלום', 'info.paymentText': 'ביט ל-054-911-2175 עם השם המלא בהערה, או מזומן בדלת.',
      'info.limit': 'בכל אפייה', 'info.limitText': 'אנחנו אופות כמות קטנה בכל יום. כשהיום מלא, שלחו לנו הודעה ונראה מה אפשר לעשות.',
      'about.label': 'על המועדון',
      'about.title': 'שתי חברות, תנור אחד',
      'about.p1': 'The Bread Club זה אליאנה ושיינה, שתי חברות שאופות לחם מחמצת ברעננה.',
      'about.p2': 'בשנה שעברה אפינו לחמים פשוטים לשכנים ולחברים. השנה חזרנו עם טעמים חדשים, אריזה חדשה, ואותה מחמצת איטית.',
      'about.p3': 'כל לחם נאפה לפי הזמנה, פעמיים בשבוע.',
      'gallery.label': 'מהתנור',
      'gallery.more': 'עוד באינסטגרם',
      'faq.label': 'שאלות',
      'faq.q1': 'אפשר להזמין מקמח אחר, כמו כוסמין?', 'faq.a1': 'כן. שלחו לנו הודעה בוואטסאפ, מינימום 2 לחמים.',
      'faq.q2': 'יש משלוחים מחוץ לרעננה?', 'faq.a2': 'אנחנו מגיעות לרעננה, הרצליה והסביבה. להזמנות גדולות נשמח לנסוע רחוק יותר, אז כתבו לנו קודם.',
      'faq.q3': 'יש לי אלרגיה.', 'faq.a3': 'כתבו את זה בהערות בזמן ההזמנה.',
      'faq.q4': 'איך אתן יודעות שהתשלום בביט שלי?', 'faq.a4': 'לפי השם המלא בהערה של הביט, אז חשוב לא לדלג על זה.',
      'contact.label': 'דברו איתנו', 'contact.title': 'שאלות? כתבו לנו',
      'contact.instagram': 'עקבו באינסטגרם', 'contact.wa': 'וואטסאפ ל{name}',
      'baker.0': 'אליאנה', 'baker.1': 'שיינה', 'nav.skip': 'דילוג לתוכן',
      'footer.est': 'Est. 2025', 'footer.small': 'לחם מחמצת ביתי, נאפה לפי הזמנה ברעננה.',
      'order.label': 'הזמנה', 'order.title': 'הזמנה חדשה', 'order.line': 'נאפה לפי הזמנה, בימי שלישי ושישי',
      'order.day': 'יום אפייה', 'order.loaves': 'הלחמים שלכם', 'order.method': 'איסוף או משלוח',
      'order.details': 'הפרטים שלכם', 'order.payment': 'תשלום', 'order.notes': 'הערות',
      'order.orderBy': 'להזמין עד {day} ב-16:00',
      'order.soldOut': 'מלא', 'order.askRoom': 'כתבו לנו לבדוק אם יש מקום',
      'order.loadingDays': 'בודקות ימי אפייה…',
      'order.daysError': 'לא הצלחנו לטעון את ימי האפייה. בדקו את החיבור ונסו שוב.',
      'order.retry': 'לנסות שוב',
      'order.noDays': 'ההזמנות סגורות כרגע. כתבו לנו בוואטסאפ.',
      'order.less': 'פחות {item}', 'order.more': 'עוד {item}',
      'order.pickup': 'איסוף', 'order.pickupHint': 'חינם. את הכתובת נשלח בוואטסאפ.',
      'order.delivery': 'משלוח', 'order.deliveryHint': 'תוספת 5 ₪, חינם מ-100 ₪. רעננה, הרצליה והסביבה.',
      'order.address': 'כתובת למשלוח', 'order.addressHint': 'רחוב, מספר, עיר. רחוק יותר? כתבו לנו קודם.',
      'order.name': 'שם מלא', 'order.phone': 'מספר נייד', 'order.phoneHint': 'נכתוב לכם בוואטסאפ.',
      'order.bit': 'ביט', 'order.bitHint': 'ל-054-911-2175 עם השם המלא בהערה.',
      'order.cash': 'מזומן בדלת', 'order.cashHint': 'משלמים כשמקבלים את הלחם.',
      'order.notesLabel': 'הערות או אלרגיות (לא חובה)',
      'order.subtotal': 'לחמים', 'order.deliveryFee': 'משלוח', 'order.free': 'חינם', 'order.total': 'סה״כ',
      'order.submit': 'לשליחת ההזמנה', 'order.sending': 'שולחות את ההזמנה…',
      'order.confirmNote': 'תשלום בביט מאשר את ההזמנה. מזומן משלמים בדלת.',
      'done.confirmBit': 'ההזמנה מאושרת כשהתשלום בביט מגיע.', 'done.confirmCash': 'נתראה בדלת.',
      'order.left': 'נשארו רק {n} לחמים ל{day}. בחרו פחות, או כתבו לנו לבדוק.',
      'order.leftOne': 'נשאר רק לחם אחד ל{day}. בחרו פחות, או כתבו לנו לבדוק.',
      'order.fullNow': '{day} התמלא הרגע. בחרו יום אחר, או כתבו לנו לבדוק אם יש מקום.',
      'order.dayClosed': 'ההזמנות ליום הזה נסגרו הרגע. בחרו יום אחר.',
      'order.unknown': 'לא הצלחנו לוודא שההזמנה התקבלה. לחצו שוב על "לשליחת ההזמנה" בעמוד הזה. זה בטוח: מהעמוד הזה ההזמנה לא תירשם פעמיים. עדיין לא עובד? כתבו לנו:',
      'order.fix': 'בדקו את השדות המסומנים.',
      'order.offline': 'ההזמנה באתר תיפתח בקרוב. בינתיים, הזמינו דרך הטופס שלנו.',
      'order.useForm': 'לטופס ההזמנה',
      'err.name': 'כתבו שם מלא.', 'err.phone': 'הכניסו מספר נייד ישראלי, למשל 054-123-4567.',
      'err.items': 'בחרו לפחות לחם אחד.', 'err.method': 'בחרו איסוף או משלוח.',
      'err.address': 'כתבו כתובת למשלוח.', 'err.payment': 'בחרו איך תשלמו.',
      'err.date': 'בחרו יום אפייה.', 'err.notes': 'ההערות ארוכות מדי (עד 500 תווים).',
      'err.too_long': 'ארוך מדי.',
      'done.label': 'ההזמנה התקבלה', 'done.title': 'תודה, {name}',
      'done.summary': 'הזמנה #{n} · {day} · {loaves} לחמים',
      'done.summaryOne': 'הזמנה #{n} · {day} · לחם אחד',
      'done.payBit': 'כדי לאשר, שלחו {total} בביט ל-', 'done.payBitNote': 'כתבו את השם המלא בהערה של הביט כדי שנוכל לזהות את ההזמנה.',
      'done.copy': 'העתקת המספר', 'done.copied': 'הועתק',
      'done.payCash': 'הכינו בבקשה {total} במזומן לקבלת הלחם.',
      'done.pickup': 'את כתובת האיסוף נשלח לכם בוואטסאפ.',
      'done.delivery': 'נביא את ההזמנה לכתובת שנתתם.',
      'done.questions': 'שאלות או שינויים? כתבו לנו בוואטסאפ.',
      'done.another': 'הזמנה נוספת',
      'wa.room': 'היי, אשמח להזמין ל{day}: {items}. יש מקום?',
      'wa.hello': 'היי, יש לי שאלה על The Bread Club.',
      'wa.check': 'היי, הזמנתי עכשיו באתר ל{day} ({items}) ואני לא בטוח/ה שזה עבר. השם שלי {name}. תוכלו לבדוק?',
    }
  };

  var STORAGE_KEY = 'bc-lang';

  function read(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function write(key, v) { try { window.localStorage.setItem(key, v); } catch (e) { /* private mode */ } }

  function detect() {
    var fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'he' || fromUrl === 'en') return fromUrl;
    var saved = read(STORAGE_KEY);
    return saved === 'he' ? 'he' : 'en';
  }

  var lang = detect();

  function t(key, vars) {
    var s = T[lang][key];
    if (s === undefined) s = T.en[key];
    return s.replace(/\{(\w+)\}/g, function (m, name) { return vars && name in vars ? vars[name] : m; });
  }

  function apply(root) {
    var scope = root || document;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    scope.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    scope.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var bits = pair.split(':');
        el.setAttribute(bits[0], t(bits[1]));
      });
    });
    document.querySelectorAll('[data-lang-toggle]').forEach(function (b) { b.lang = lang === 'he' ? 'en' : 'he'; });
    var titleKey = document.body.getAttribute('data-title');
    if (titleKey) document.title = t(titleKey);
  }

  function setLang(next) {
    lang = next;
    write(STORAGE_KEY, next);
    try {
      var url = new URL(window.location.href);
      url.searchParams.delete('lang');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) { /* some embedded viewers don't allow changing the address */ }
    apply();
    document.dispatchEvent(new CustomEvent('bc:lang', { detail: next }));
  }

  function formatDay(iso, opts) {
    var d = new Date(iso + 'T00:00:00Z');
    return new Intl.DateTimeFormat(lang === 'he' ? 'he-IL' : 'en-GB',
      Object.assign({ timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }, opts || {})).format(d);
  }

  function money(n) { return n + ' ₪'; }

  document.addEventListener('DOMContentLoaded', function () {
    apply();
    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () { setLang(lang === 'he' ? 'en' : 'he'); });
    });
  });

  return {
    t: t, apply: apply, formatDay: formatDay, money: money,
    get lang() { return lang; }
  };
})();
