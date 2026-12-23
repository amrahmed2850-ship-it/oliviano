// أوليفيانو — الرياض. المنيو والأسعار والصور من oliviano.net، والبوسترات من instagram.com/oliviano_sa (22 ديسمبر 2026)
(() => {
  const I = 'brands/oliviano/img/', SHOP = 'https://riopaprika.web.order.sa/products/list/';
  const layer = (id, ar, en, group = 'sauce') => ({ id, group, name: { ar, en }, chip: `${I}${id}-chip.webp`, layer: `${I}${id}-layer.webp` });
  const piece = (id, ar, en, count, size) => ({ id, group: 'top', name: { ar, en }, chip: `${I}${id}-chip.webp`, piece: `${I}${id}.webp`, count, size });
  const PIZZAS = [
    ['margherita', 'مارجريتا', 'Margherita', 30, 416124, ['marinara', 'mozzarella', 'basil']],
    ['pepperoni', 'بيبروني', 'Pepperoni', 42, 416127, ['marinara', 'mozzarella', 'pepperoni', 'herb']],
    ['truffle', 'ترافل', 'Truffle', 48, 443578, ['truffle', 'mozzarella', 'mushroom', 'parmesan']],
    ['ranch', 'رانش الدجاج', 'Chicken Ranch', 38, 416128, ['ranch', 'mix', 'chicken', 'crouton']],
    ['texmex', 'تكس مكس', 'Tex-Mex', 48, 416129, ['bbq', 'mix', 'meat', 'jalapeno', 'corn', 'beans']],
    ['pesto', 'بيستو', 'Pesto', 48, 416130, ['pesto', 'mozzarella', 'tomato', 'pine']],
    ['greek', 'يونانية', 'Greek', 42, 416012, ['feta', 'olive', 'tomato', 'onion', 'herb']],
    ['eggplant', 'باذنجان', 'Eggplant', 38, 416126, ['marinara', 'mozzarella', 'eggplant', 'basil']],
    ['mushroom', 'مشروم', 'Mushroom', 38, 416125, ['mozzarella', 'mushroom', 'herb']],
  ];
  const drink = (img, ar, en, price = 4) => ({ img: `${I}drink-${img}.webp`, name: { ar, en }, price });

  window.BRAND = {
    name: { ar: 'أوليفيانو', en: 'Oliviano' },
    logo: `${I}logo.png`,
    tagline: { ar: 'جودة تفوق التوقعات... والطعم؟ خليكم الحكم!', en: 'Quality beyond expectations. The taste? You be the judge.' },
    langs: ['ar', 'en'],
    currency: { ar: 'ر.س', en: 'SAR' },
    colors: { primary: '#5f6838', accent: '#c2562a', cloth: '#dd8258', tag: '#eeb08c', tagink: '#3a2114' },
    fonts: { display: 'IBM Plex Sans Arabic', hand: 'Aref Ruqaa', google: 'family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=Aref+Ruqaa:wght@400;700&family=Caveat:wght@600' },
    contact: { phone: '0539080860', phoneLabel: '0539080860', whatsapp: '966539080860', orderUrl: 'https://oliviano.net/', instagram: 'https://www.instagram.com/oliviano_sa/', tiktok: 'https://www.tiktok.com/@olivianosa' },
    ui: { ar: { go: 'اطلب الحين', cut: 'قطّع', cutHint: 'اسحب على البيتزا عشان تقطّعها', name: 'سمّ طلبك (اختياري)', again: 'اطلب مرة ثانية', phone: 'اتصل بالفرع', ride: 'انزل ووصّلها', pick: 'اختر منطقتك', menu: 'القائمة', pickIt: 'اخترها', call: 'كلّمنا', reset: 'رجّع الكل', base: 'بيتزا', hello: 'السلام عليكم، أبي أطلب:', next: 'التالي', prev: 'السابق' }, en: { base: 'Pizza', reset: 'Reset' } },

    surface: {
      image: 'assets/stone.jpg',
      props: [
        { img: `${I}prop-olive.webp`, side: 'left', x: '-5vw', y: '5vh', w: '30vw' },
        { img: `${I}prop-sauce.webp`, side: 'left', x: '-6vw', y: '62vh', w: '21vw' },
        { img: `${I}prop-basil.webp`, side: 'right', x: '-5vw', y: '8vh', w: '23vw' },
        { img: `${I}prop-cloth.webp`, side: 'right', x: '-8vw', y: '60vh', w: '31vw' },
      ],
    },

    builder: {
      recipeOnly: true, // وصفاتهم ثابتة ومفيش سعر معلن للإضافات
      nav: { ar: 'اختر بيتزتك', en: 'Pick your pizza' },
      title: { ar: 'اختر بيتزتك', en: 'Pick your pizza' },
      cta: { ar: 'ابدأ طلبك', en: 'Start your order' },
      itemsTitle: { ar: 'وش داخلها؟', en: "What's on it?" },
      hint: { ar: 'اضغط على أي مكوّن تبي تشيله أو ترجّعه', en: 'Tap an ingredient to take it off or put it back' },
      presetsTitle: { ar: 'بيتزا أوليفيانو', en: 'Oliviano pizzas' },
      product: { ar: 'بيتزتك', en: 'Your pizza' },
      startFirst: { ar: 'رجّع مكوّن واحد على الأقل', en: 'Put at least one ingredient back' },
      base: { img: `${I}base.webp`, done: `${I}base-done.webp` },
      area: { w: 60, h: 60 },
      sizes: [{ id: 'one', name: '' }], size: 'one',
      groups: [{ id: 'sauce', name: '' }, { id: 'cheese', name: '' }, { id: 'top', name: '' }],
      items: [
        layer('marinara', 'صلصة سان مارزانو', 'San Marzano sauce'), layer('pesto', 'صلصة البيستو', 'Pesto sauce'), layer('truffle', 'كريمة الترافل الأسود', 'Black truffle cream'), layer('ranch', 'صلصة الرانش بالثوم', 'Garlic ranch'), layer('bbq', 'باربكيو مدخن', 'Smoky BBQ'),
        layer('mozzarella', 'موزاريلا', 'Mozzarella', 'cheese'), layer('mix', 'مكس أجبان', 'Cheese mix', 'cheese'), layer('parmesan', 'بارميزان', 'Parmesan', 'cheese'),
        piece('pepperoni', 'بيبروني', 'Pepperoni', 12, 14), piece('chicken', 'دجاج مشوي', 'Grilled chicken', 11, 12), piece('meat', 'لحم مفروم', 'Minced beef', 11, 11), piece('eggplant', 'باذنجان مشوي', 'Grilled eggplant', 6, 20),
        piece('feta', 'فيتا', 'Feta', 8, 13), piece('mushroom', 'فطر', 'Mushroom', 13, 11), piece('tomato', 'طماطم', 'Tomato', 8, 10), piece('olive', 'زيتون أسود', 'Black olives', 13, 7), piece('onion', 'بصل أحمر', 'Red onion', 8, 13),
        piece('jalapeno', 'هالبينو', 'Jalapeño', 9, 10), piece('corn', 'ذرة', 'Sweet corn', 9, 9), piece('beans', 'فاصوليا حمراء', 'Red beans', 7, 10), piece('pine', 'صنوبر', 'Pine nuts', 9, 9), piece('crouton', 'بقسماط مدخن', 'Smoky crumbs', 12, 6), piece('herb', 'أعشاب', 'Herbs', 7, 10), piece('basil', 'ريحان', 'Basil', 5, 17),
      ],
      presets: PIZZAS.map(([id, ar, en, price, sku, items]) => ({ id, name: { ar, en }, items, price: { one: price }, done: `${I}pizza-${id}.webp`, url: SHOP + sku })),
      process: { label: { ar: 'في الفرن', en: 'In the oven' }, seconds: 4, stamp: { ar: 'جاهزة — قطّعها', en: 'Ready — slice it' } },
      cut: true,
      pack: { ar: 'حطّها في البوكس', en: 'Box it' },
      box: `${I}box.webp`,
      nameHint: { ar: 'مثلًا: بيتزا الخميس', en: 'e.g. Thursday pizza' },
      journey: { from: { ar: 'فرن أوليفيانو', en: 'Oliviano oven' }, to: { ar: 'بيتك', en: 'Your home' } },
    },

    offers: {
      title: { ar: 'العروض والجديد', en: 'Offers & news' }, sub: { ar: 'من ثلاجة أوليفيانو', en: 'Fresh off the fridge' },
      list: [
        { img: `${I}post-truffle.webp`, name: { ar: 'موسم الترافل — ٥٥ ر.س', en: 'Truffle season — 55 SAR' } },
        { img: `${I}post-box.webp`, order: true, name: { ar: 'طلب واحد', en: 'One order' } },
        { img: `${I}post-challenge.webp`, order: true, name: { ar: 'عيش التحدي', en: 'Take the challenge' } },
        { img: `${I}post-road.webp`, order: true, name: { ar: 'رفيق الطريق', en: 'Road companion' } },
        { img: `${I}post-craving.webp`, order: true, name: { ar: 'اشتهيت البيتزا؟', en: 'Craving pizza?' } },
        { name: { ar: 'باقة الحفلات', en: 'Party package' }, title: { ar: 'باقة الحفلات', en: 'Party Package' }, sub: { ar: 'السعر حسب الاختيار', en: 'Price depends on your picks' }, preset: 'pepperoni' },
        { img: `${I}post-app.webp`, order: true, name: { ar: 'طلبك أسهل وأقرب', en: 'Ordering made easier' } },
      ],
    },

    menu: {
      title: { ar: 'المنيو', en: 'Menu' }, sub: { ar: 'كل بيتزا لها طعمها', en: 'Every pizza has its own taste' },
      cats: [
        { name: { ar: 'بيتزا أوليفيانو', en: 'Pizza' }, items: PIZZAS.map(([id, ar, en, price]) => ({ img: `${I}pizza-${id}.webp`, preset: id, name: { ar: `بيتزا ${ar}`, en }, price })) },
        { name: { ar: 'المقبلات', en: 'Appetizers' }, items: [{ img: `${I}bites.webp`, name: { ar: 'هالبينو تشيز بايتس', en: 'Jalapeño cheese bites' }, price: 10 }] },
        { name: { ar: 'المشروبات', en: 'Drinks' }, items: [drink('pepsi', 'بيبسي 360', 'Pepsi 360'), drink('sevenup', 'سفن أب 360', '7UP 360'), drink('mirinda', 'ميرندا 360', 'Mirinda 360'), drink('citrus', 'حمضيات 360', 'Citrus 360'), drink('diet', 'بيبسي دايت 360', 'Diet Pepsi 360'), drink('nova', 'ماء نوفا', 'Nova water', 2)] },
      ],
    },

    // الجمل دي من وصف المنيو الرسمي والبايو، مفيش معلومة مضافة
    story: {
      title: { ar: 'الجودة', en: 'Quality' },
      lines: [
        { ar: 'عجينة مقرمشة ومخبوزة على الحجر.', en: 'Crispy dough, baked on stone.' },
        { ar: 'صلصة طماطم سان مارزانو، وموزاريلا طازجة، وزيت زيتون بكر.', en: 'San Marzano tomatoes, fresh mozzarella and virgin olive oil.' },
        { ar: 'والطعم؟ خليكم الحكم!', en: 'And the taste? You be the judge!' },
      ],
    },

    branches: {
      title: { ar: 'الفرع', en: 'Branch' }, sub: { ar: 'حي الريان، الرياض — يوميًا من ٩ صباحًا إلى ١١ مساءً', en: 'Ar Rayyan, Riyadh — daily 9 AM to 11 PM' }, map: 'saudi',
      groups: [{ name: { ar: 'الرياض', en: 'Riyadh' }, at: [46.78, 24.7], areas: [{ ar: 'الريان', en: 'Ar Rayyan' }] }],
    },
  };
})();
