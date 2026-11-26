/**
 * Curated database of 48 authentic Sahih Hadiths (8 per chapter)
 * Sources: Agreed Upon (Sahih al-Bukhari & Sahih Muslim), Sahih al-Bukhari, Sahih Muslim
 */

export const CATEGORIES = [
  {
    id: 'faith',
    index: '01',
    label: { ar: 'الإيمان والنية', en: 'Faith & Intention' },
  },
  {
    id: 'worship',
    index: '02',
    label: { ar: 'الصلاة والعبادات', en: 'Prayer & Worship' },
  },
  {
    id: 'character',
    index: '03',
    label: { ar: 'الأخلاق وحسن التعامل', en: 'Character & Manners' },
  },
  {
    id: 'dhikr',
    index: '04',
    label: { ar: 'الأذكار والدعاء', en: 'Remembrance & Supplication' },
  },
  {
    id: 'mercy',
    index: '05',
    label: { ar: 'البر والصلة والرحمة', en: 'Kindness, Family Ties & Mercy' },
  },
  {
    id: 'wisdom',
    index: '06',
    label: { ar: 'جوامع الكلم والعمل الصالح', en: 'Concise Wisdom & Good Deeds' },
  },
];

export const HADITHS = [
  // =========================================================================
  // 01. الإيمان والنية | Faith & Intention
  // =========================================================================
  {
    id: 'faith-01',
    number: 1,
    categoryId: 'faith',
    category: { ar: 'الإيمان والنية', en: 'Faith & Intention' },
    arabicText:
      'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ.',
    englishText:
      'Actions are judged strictly by intentions, and every person shall have only what they intended. Whoever migrates for the sake of Allah and His Messenger, their migration is truly for Allah and His Messenger; and whoever migrates to gain worldly wealth or to marry a woman, their migration is for whatever they migrated toward.',
    narrator: {
      ar: 'عمر بن الخطاب رضي الله عنه',
      en: 'Umar ibn al-Khattab (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'تصحيح النية وإخلاصها لله يحوّل الأعمال اليومية المباحة إلى عبادات يُؤجَر عليها المسلم.',
      en: 'Purifying one’s intention for Allah elevates ordinary daily acts into rewarded worship.',
    },
  },
  {
    id: 'faith-02',
    number: 2,
    categoryId: 'faith',
    category: { ar: 'الإيمان والنية', en: 'Faith & Intention' },
    arabicText:
      'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ.',
    englishText:
      'None of you truly believes until he loves for his brother what he loves for himself.',
    narrator: {
      ar: 'أنس بن مالك رضي الله عنه',
      en: 'Anas ibn Malik (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'كمال الإيمان يظهر في سلامة الصدر وتمنّي الخير للناس دون حسد أو أثَرة.',
      en: 'Mature faith is reflected in a pure heart that genuinely wishes good for others without envy.',
    },
  },
  {
    id: 'faith-03',
    number: 3,
    categoryId: 'faith',
    category: { ar: 'الإيمان والنية', en: 'Faith & Intention' },
    arabicText:
      'ثَلَاثٌ مَنْ كُنَّ فِيهِ وَجَدَ حَلَاوَةَ الإِيمَانِ: أَنْ يَكُونَ اللَّهُ وَرَسُولُهُ أَحَبَّ إِلَيْهِ مِمَّا سِوَاهُمَا، وَأَنْ يُحِبَّ المَرْءَ لَا يُحِبُّهُ إِلَّا لِلَّهِ، وَأَنْ يَكْرَهَ أَنْ يَعُودَ فِي الكُفْرِ كَمَا يَكْرَهُ أَنْ يُقْذَفَ فِي النَّارِ.',
    englishText:
      'Whoever possesses three qualities will taste the sweetness of faith: that Allah and His Messenger are dearer to him than anything else; that he loves a person solely for the sake of Allah; and that he detests returning to disbelief just as he detests being cast into the Fire.',
    narrator: {
      ar: 'أنس بن مالك رضي الله عنه',
      en: 'Anas ibn Malik (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'حلاوة الإيمان ثمرةٌ لمحبة الله الصادقة والصحبة الصالحة والثبات على الحق.',
      en: 'Inner serenity in faith blossoms through loving Allah above all, sincere companionship, and steadfastness.',
    },
  },
  {
    id: 'faith-04',
    number: 4,
    categoryId: 'faith',
    category: { ar: 'الإيمان والنية', en: 'Faith & Intention' },
    arabicText:
      'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ.',
    englishText:
      'Indeed, Allah does not look at your outward appearances or your wealth; rather, He looks at your hearts and your deeds.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'ميزان القبول عند الله هو صلاح القلب واستقامة العمل، لا المظاهر أو كثرة المال.',
      en: 'True worth before Allah is measured by sincerity of heart and righteous action, not status or appearance.',
    },
  },
  {
    id: 'faith-05',
    number: 5,
    categoryId: 'faith',
    category: { ar: 'الإيمان والنية', en: 'Faith & Intention' },
    arabicText:
      'الإِيمَانُ بِضْعٌ وَسَبْعُونَ — أَوْ بِضْعٌ وَسِتُّونَ — شُعْبَةً، فَأَفْضَلُهَا قَوْلُ لَا إِلَهَ إِلَّا اللَّهُ، وَأَدْنَاهَا إِمَاطَةُ الأَذَى عَنِ الطَّرِيقِ، وَالحَيَاءُ شُعْبَةٌ مِنَ الإِيمَانِ.',
    englishText:
      'Faith has seventy-something—or sixty-something—branches. The highest of them is declaring that there is no deity worthy of worship except Allah, the lowest is removing something harmful from the road, and modesty is a branch of faith.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'الإيمان يشمل التوحيد وأعمال القلوب والسلوك العام، حتى أبسط عمل ينفع الناس في الطريق.',
      en: 'Faith spans creed, inner character, and civic care—even the smallest act that keeps paths safe for others.',
    },
  },
  {
    id: 'faith-06',
    number: 6,
    categoryId: 'faith',
    category: { ar: 'الإيمان والنية', en: 'Faith & Intention' },
    arabicText:
      'عَجَبًا لِأَمْرِ المُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ؛ إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ.',
    englishText:
      'How wondrous is the affair of the believer! All of his affairs are good, and this belongs to no one except the believer: if prosperity reaches him, he is grateful and that is good for him; and if adversity befalls him, he is patient and that is good for him.',
    narrator: {
      ar: 'صهيب بن سنان الرومي رضي الله عنه',
      en: 'Suhayb al-Rumi (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'الجمع بين الشكر في الرخاء والصبر في الشدة يحفظ طمأنينة المؤمن في كل أحواله.',
      en: 'Responding to ease with gratitude and hardship with patience turns every life season into spiritual growth.',
    },
  },
  {
    id: 'faith-07',
    number: 7,
    categoryId: 'faith',
    category: { ar: 'الإيمان والنية', en: 'Faith & Intention' },
    arabicText:
      'قُلْ: آمَنْتُ بِاللَّهِ، ثُمَّ اسْتَقِمْ.',
    englishText:
      'Say: "I believe in Allah," and then remain steadfast.',
    narrator: {
      ar: 'سفيان بن عبد الله الثقفي رضي الله عنه',
      en: 'Sufyan ibn Abdullah al-Thaqafi (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'الإسلام يقوم على ركيزتين متلازمتين: اعتقادٌ صحيحٌ بالله واستقامةٌ عمليةٌ دائمة.',
      en: 'The entire path of faith distills into two pillars: firm conviction in Allah and consistent integrity in action.',
    },
  },
  {
    id: 'faith-08',
    number: 8,
    categoryId: 'faith',
    category: { ar: 'الإيمان والنية', en: 'Faith & Intention' },
    arabicText:
      'إِنَّ الدِّينَ يُسْرٌ، وَلَنْ يُشَادَّ الدِّينَ أَحَدٌ إِلَّا غَلَبَهُ، فَسَدِّدُوا وَقَارِبُوا وَأَبْشِرُوا.',
    englishText:
      'Indeed, this religion is ease, and no one overburdens himself in religion except that it will overwhelm him. So aim for what is right, come close to perfection, and be of good cheer.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح البخاري',
      en: 'Sahih al-Bukhari',
    },
    benefit: {
      ar: 'الاعتدال والتدرج والاستمرار في الطاعة أحب وأدوم من التشدد الذي يورث الانقطاع.',
      en: 'Balance, realism, and steady devotion endure far better than unsustainable extremes.',
    },
  },

  // =========================================================================
  // 02. الصلاة والعبادات | Prayer & Worship
  // =========================================================================
  {
    id: 'worship-01',
    number: 9,
    categoryId: 'worship',
    category: { ar: 'الصلاة والعبادات', en: 'Prayer & Worship' },
    arabicText:
      'أَرَأَيْتُمْ لَوْ أَنَّ نَهْرًا بِبَابِ أَحَدِكُمْ يَغْتَسِلُ مِنْهُ كُلَّ يَوْمٍ خَمْسَ مَرَّاتٍ، هَلْ يَبْقَى مِنْ دَرَنِهِ شَيْءٌ؟ قَالُوا: لَا يَبْقَى مِنْ دَرَنِهِ شَيْءٌ. قَالَ: فَذَلِكَ مَثَلُ الصَّلَوَاتِ الخَمْسِ، يَمْحُو اللَّهُ بِهِنَّ الخَطَايَا.',
    englishText:
      'What do you think if there were a river by the door of one of you in which he bathed five times every day—would any filth remain upon him? They replied: "No filth would remain." He said: "That is the likeness of the five daily prayers; through them Allah erases sins."',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'المحافظة على الصلوات الخمس تطهيرٌ متجددٌ للقلب وتكفيرٌ للخطايا على مدار اليوم.',
      en: 'Guarding the five daily prayers continually renews the heart and washes away daily shortcomings.',
    },
  },
  {
    id: 'worship-02',
    number: 10,
    categoryId: 'worship',
    category: { ar: 'الصلاة والعبادات', en: 'Prayer & Worship' },
    arabicText:
      'أَقْرَبُ مَا يَكُونُ العَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ، فَأَكْثِرُوا الدُّعَاءَ.',
    englishText:
      'The closest a servant comes to his Lord is while he is in prostration, so increase your supplication therein.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'اطمئن في سجودك واغتنمه في مناجاة الله وسؤاله خير الدنيا والآخرة.',
      en: 'Slow down in prostration and use those moments of humility to pour out your most sincere prayers.',
    },
  },
  {
    id: 'worship-03',
    number: 11,
    categoryId: 'worship',
    category: { ar: 'الصلاة والعبادات', en: 'Prayer & Worship' },
    arabicText:
      'الطُّهُورُ شَطْرُ الإِيمَانِ، وَالحَمْدُ لِلَّهِ تَمْلَأُ المِيزَانَ، وَسُبْحَانَ اللَّهِ وَالحَمْدُ لِلَّهِ تَمْلَآنِ — أَوْ تَمْلَأُ — مَا بَيْنَ السَّمَاوَاتِ وَالأَرْضِ، وَالصَّلَاةُ نُورٌ، وَالصَّدَقَةُ بُرْهَانٌ، وَالصَّبْرُ ضِيَاءٌ، وَالقُرْآنُ حُجَّةٌ لَكَ أَوْ عَلَيْكَ.',
    englishText:
      'Purity is half of faith. Saying "Alhamdulillah" fills the scale, and "SubhanAllah" and "Alhamdulillah" fill what is between the heavens and the earth. Prayer is light, charity is proof, patience is illumination, and the Qur’an is an argument either for you or against you.',
    narrator: {
      ar: 'أبو مالك الأشعري رضي الله عنه',
      en: 'Abu Malik al-Ash’ari (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'العبادات المتنوعة من طهارة وذكر وصلاة وصدقة وصبر تُنير حياة المسلم وتُثقّل ميزانه.',
      en: 'Cleanliness, gratitude, prayer, generosity, and patience together illuminate a believer’s life.',
    },
  },
  {
    id: 'worship-04',
    number: 12,
    categoryId: 'worship',
    category: { ar: 'الصلاة والعبادات', en: 'Prayer & Worship' },
    arabicText:
      'الصَّلَوَاتُ الخَمْسُ، وَالجُمُعَةُ إِلَى الجُمُعَةِ، وَرَمَضَانُ إِلَى رَمَضَانَ، مُكَفِّرَاتٌ مَا بَيْنَهُنَّ إِذَا اجْتَنَبَ الكَبَائِرَ.',
    englishText:
      'The five daily prayers, from one Friday prayer to the next, and from one Ramadan to the next, are expiations for the sins committed between them, so long as major sins are avoided.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'جعل الله مواسم الطاعة اليومية والأسبوعية والسنوية محطاتٍ متجددةً للمغفرة وتصحيح المسار.',
      en: 'Daily, weekly, and annual rhythms of worship serve as built-in milestones for renewal and forgiveness.',
    },
  },
  {
    id: 'worship-05',
    number: 13,
    categoryId: 'worship',
    category: { ar: 'الصلاة والعبادات', en: 'Prayer & Worship' },
    arabicText:
      'مَنْ صَلَّى البَرْدَيْنِ دَخَلَ الجَنَّةَ.',
    englishText:
      'Whoever regularly performs the two cool prayers (Fajr and Asr) will enter Paradise.',
    narrator: {
      ar: 'أبو موسى الأشعري رضي الله عنه',
      en: 'Abu Musa al-Ash’ari (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'المحافظة على صلاتي الفجر والعصر في وقتهما علامةٌ صادقةٌ على تعظيم الصلاة ومجاهدة النفس.',
      en: 'Consistent devotion to Fajr and Asr—when sleep or busyness competes—is a hallmark of sincere commitment.',
    },
  },
  {
    id: 'worship-06',
    number: 14,
    categoryId: 'worship',
    category: { ar: 'الصلاة والعبادات', en: 'Prayer & Worship' },
    arabicText:
      'مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ.',
    englishText:
      'Whoever fasts the month of Ramadan out of sincere faith and hoping for Allah’s reward will have all of his previous sins forgiven.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'استحضار الإيمان واحتساب الأجر أثناء الصيام هو سرّ عظيم ثوابه ومغفرة الذنوب به.',
      en: 'Fasting with mindful faith and hopeful expectation of reward transforms abstinence into profound forgiveness.',
    },
  },
  {
    id: 'worship-07',
    number: 15,
    categoryId: 'worship',
    category: { ar: 'الصلاة والعبادات', en: 'Prayer & Worship' },
    arabicText:
      'خَيْرُكُمْ مَنْ تَعَلَّمَ القُرْآنَ وَعَلَّمَهُ.',
    englishText:
      'The best among you are those who learn the Qur’an and teach it.',
    narrator: {
      ar: 'عثمان بن عفان رضي الله عنه',
      en: 'Uthman ibn Affan (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح البخاري',
      en: 'Sahih al-Bukhari',
    },
    benefit: {
      ar: 'اجعل لك وردًا يوميًا من القرآن تلاوةً وتدبرًا، وشارك ما تتعلمه مع أهلك ومن حولك.',
      en: 'Dedicate daily time to learning and reflecting on the Qur’an, and pass on even a single verse to others.',
    },
  },
  {
    id: 'worship-08',
    number: 16,
    categoryId: 'worship',
    category: { ar: 'الصلاة والعبادات', en: 'Prayer & Worship' },
    arabicText:
      'مَا مِنْ عَبْدٍ مُسْلِمٍ يُصَلِّي لِلَّهِ كُلَّ يَوْمٍ ثِنْتَيْ عَشْرَةَ رَكْعَةً تَطَوُّعًا غَيْرَ فَرِيضَةٍ، إِلَّا بَنَى اللَّهُ لَهُ بَيْتًا فِي الجَنَّةِ.',
    englishText:
      'There is no Muslim servant who prays twelve voluntary units of prayer for Allah each day, beyond the obligatory prayers, except that Allah builds for him a house in Paradise.',
    narrator: {
      ar: 'أم حبيبة رضي الله عنها',
      en: 'Umm Habibah (may Allah be pleased with her)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'المداومة على السنن الرواتب تجبر نقص الفرائض وترفع الدرجات في الجنة.',
      en: 'Maintaining the daily Sunnah prayers complements obligatory worship and builds enduring spiritual discipline.',
    },
  },

  // =========================================================================
  // 03. الأخلاق وحسن التعامل | Character & Manners
  // =========================================================================
  {
    id: 'character-01',
    number: 17,
    categoryId: 'character',
    category: { ar: 'الأخلاق وحسن التعامل', en: 'Character & Manners' },
    arabicText:
      'المُسْلِمُ مَنْ سَلِمَ المُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ، وَالمُهَاجِرُ مَنْ هَجَرَ مَا نَهَى اللَّهُ عَنْهُ.',
    englishText:
      'A true Muslim is one from whose tongue and hand others are safe, and the true emigrant is one who abandons what Allah has forbidden.',
    narrator: {
      ar: 'عبد الله بن عمرو رضي الله عنهما',
      en: 'Abdullah ibn Amr (may Allah be pleased with them both)',
    },
    source: {
      ar: 'صحيح البخاري',
      en: 'Sahih al-Bukhari',
    },
    benefit: {
      ar: 'كفّ الأذى بالقول والفعل أولى علامات حسن الإسلام وسلامة التعامل مع الناس.',
      en: 'Restraining both harsh speech and harmful actions is the foundational measure of good character.',
    },
  },
  {
    id: 'character-02',
    number: 18,
    categoryId: 'character',
    category: { ar: 'الأخلاق وحسن التعامل', en: 'Character & Manners' },
    arabicText:
      'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الغَضَبِ.',
    englishText:
      'The strong person is not the one who overcomes others in wrestling; rather, the truly strong person is the one who controls himself at the moment of anger.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'القوة الحقيقية هي ضبط النفس والحلم عند الاستفزاز، لا الاندفاع والانتصار للنفس.',
      en: 'True strength is emotional mastery and composure under provocation rather than reactive force.',
    },
  },
  {
    id: 'character-03',
    number: 19,
    categoryId: 'character',
    category: { ar: 'الأخلاق وحسن التعامل', en: 'Character & Manners' },
    arabicText:
      'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَاليَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَاليَوْمِ الآخِرِ فَلْيُكْرِمْ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَاليَوْمِ الآخِرِ فَلْيُكْرِمْ ضَيْفَهُ.',
    englishText:
      'Whoever believes in Allah and the Last Day should speak good or remain silent. Whoever believes in Allah and the Last Day should honor his neighbor. Whoever believes in Allah and the Last Day should honor his guest.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'حفظ اللسان وإكرام الجار والضيف ثلاث خصالٍ عمليةٍ تعكس صدق الإيمان في الحياة اليومية.',
      en: 'Mindful speech, neighborly care, and hospitality translate faith directly into everyday courtesy.',
    },
  },
  {
    id: 'character-04',
    number: 20,
    categoryId: 'character',
    category: { ar: 'الأخلاق وحسن التعامل', en: 'Character & Manners' },
    arabicText:
      'إِنَّ الصِّدْقَ يَهْدِي إِلَى البِرِّ، وَإِنَّ البِرَّ يَهْدِي إِلَى الجَنَّةِ، وَإِنَّ الرَّجُلَ لَيَصْدُقُ حَتَّى يُكْتَبَ عِنْدَ اللَّهِ صِدِّيقًا.',
    englishText:
      'Indeed, truthfulness leads to righteousness, and righteousness leads to Paradise. A person continues to speak the truth and strive for truthfulness until he is recorded with Allah as profoundly truthful.',
    narrator: {
      ar: 'عبد الله بن مسعود رضي الله عنه',
      en: 'Abdullah ibn Mas’ud (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'الصدق في القول والوعد والمعاملة مفتاح كل برٍّ وسببٌ للثقة والرفعة في الدنيا والآخرة.',
      en: 'Practicing honesty consistently in small and large matters builds righteousness and lasting trust.',
    },
  },
  {
    id: 'character-05',
    number: 21,
    categoryId: 'character',
    category: { ar: 'الأخلاق وحسن التعامل', en: 'Character & Manners' },
    arabicText:
      'إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ.',
    englishText:
      'Gentleness is not placed in anything except that it adorns it, and it is not removed from anything except that it mars it.',
    narrator: {
      ar: 'عائشة أم المؤمنين رضي الله عنها',
      en: 'Aishah, Mother of the Believers (may Allah be pleased with her)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'اللطف والرفق في الخطاب والتربية والعمل يفتح القلوب ويحقق ما لا تحققه الشدة.',
      en: 'Gentleness in speech, leadership, and family life achieves grace and cooperation where harshness fails.',
    },
  },
  {
    id: 'character-06',
    number: 22,
    categoryId: 'character',
    category: { ar: 'الأخلاق وحسن التعامل', en: 'Character & Manners' },
    arabicText:
      'لَا تَحْقِرَنَّ مِنَ المَعْرُوفِ شَيْئًا، وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ.',
    englishText:
      'Do not belittle any act of kindness, even meeting your brother with a cheerful, welcoming face.',
    narrator: {
      ar: 'أبو ذر الغفاري رضي الله عنه',
      en: 'Abu Dharr al-Ghifari (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'الابتسامة الصادقة وحسن اللقاء معروفٌ يسيرٌ عظيم الأثر في إدخال السرور على القلوب.',
      en: 'Never underestimate small gestures—a warm smile and gentle greeting uplift hearts effortlessly.',
    },
  },
  {
    id: 'character-07',
    number: 23,
    categoryId: 'character',
    category: { ar: 'الأخلاق وحسن التعامل', en: 'Character & Manners' },
    arabicText:
      'إِيَّاكُمْ وَالظَّنَّ، فَإِنَّ الظَّنَّ أَكْذَبُ الحَدِيثِ، وَلَا تَحَسَّسُوا، وَلَا تَجَسَّسُوا، وَلَا تَحَاسَدُوا، وَلَا تَدَابَرُوا، وَلَا تَبَاغَضُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا.',
    englishText:
      'Beware of suspicion, for suspicion is the most untruthful of speech. Do not pry, do not spy on one another, do not envy one another, do not turn your backs on one another, and do not hate one another; rather, be servants of Allah as brothers.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'إحسان الظن وترك التتبع والحسد يحفظ تماسك الأسرة والمجتمع ويصون الأخوة.',
      en: 'Giving others the benefit of the doubt and guarding against envy protects healthy relationships.',
    },
  },
  {
    id: 'character-08',
    number: 24,
    categoryId: 'character',
    category: { ar: 'الأخلاق وحسن التعامل', en: 'Character & Manners' },
    arabicText:
      'إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا.',
    englishText:
      'Indeed, the very best among you are those who possess the finest character.',
    narrator: {
      ar: 'عبد الله بن عمرو رضي الله عنهما',
      en: 'Abdullah ibn Amr (may Allah be pleased with them both)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'الارتقاء بالخلق الحسن هو أصدق مقياس للفضل والخيرية بين الناس.',
      en: 'Cultivating noble character—humility, honesty, and kindness—is the highest measure of excellence.',
    },
  },

  // =========================================================================
  // 04. الأذكار والدعاء | Remembrance & Supplication
  // =========================================================================
  {
    id: 'dhikr-01',
    number: 25,
    categoryId: 'dhikr',
    category: { ar: 'الأذكار والدعاء', en: 'Remembrance & Supplication' },
    arabicText:
      'كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي المِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ العَظِيمِ.',
    englishText:
      'Two phrases are light on the tongue, heavy on the Scale, and beloved to the Most Merciful: "SubhanAllahi wa bihamdihi" (Glory and praise be to Allah), "SubhanAllahil-Azim" (Glory be to Allah the Supreme).',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'ردِّد هذا الذكر اليسير في أوقات الفراغ والتنقل لتنال به أجرًا عظيمًا ومحبة الرحمن.',
      en: 'Repeat these effortless words throughout your day to gather immense reward with minimal effort.',
    },
  },
  {
    id: 'dhikr-02',
    number: 26,
    categoryId: 'dhikr',
    category: { ar: 'الأذكار والدعاء', en: 'Remembrance & Supplication' },
    arabicText:
      'مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ رَبَّهُ مَثَلُ الحَيِّ وَالمَيِّتِ.',
    englishText:
      'The likeness of the one who remembers his Lord and the one who does not remember his Lord is like that of the living and the dead.',
    narrator: {
      ar: 'أبو موسى الأشعري رضي الله عنه',
      en: 'Abu Musa al-Ash’ari (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح البخاري',
      en: 'Sahih al-Bukhari',
    },
    benefit: {
      ar: 'ذكر الله هو حياة القلب الحقيقية وسبب يقظته وطمأنينته وسط مشاغل الحياة.',
      en: 'Consistent remembrance of Allah keeps the heart spiritually alive, alert, and anchored in peace.',
    },
  },
  {
    id: 'dhikr-03',
    number: 27,
    categoryId: 'dhikr',
    category: { ar: 'الأذكار والدعاء', en: 'Remembrance & Supplication' },
    arabicText:
      'يَا عَبْدَ اللَّهِ بْنَ قَيْسٍ، أَلَا أَدُلُّكَ عَلَى كَنْزٍ مِنْ كُنُوزِ الجَنَّةِ؟ فَقُلْتُ: بَلَى يَا رَسُولَ اللَّهِ. قَالَ: قُلْ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.',
    englishText:
      'O Abdullah ibn Qays, shall I not guide you to one of the treasures of Paradise? I said: "Yes, O Messenger of Allah." He said: "Say: La hawla wa la quwwata illa billah (There is no power and no strength except through Allah)."',
    narrator: {
      ar: 'أبو موسى الأشعري رضي الله عنه',
      en: 'Abu Musa al-Ash’ari (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'الحوقلة استعانةٌ وتفويضٌ كاملٌ لله عند الصعاب والأعمال العظيمة، وهي كنزٌ مدّخرٌ في الجنة.',
      en: 'Turning to Allah with this phrase relieves self-reliance anxiety and draws strength from Him in hardship.',
    },
  },
  {
    id: 'dhikr-04',
    number: 28,
    categoryId: 'dhikr',
    category: { ar: 'الأذكار والدعاء', en: 'Remembrance & Supplication' },
    arabicText:
      'مَنْ قَالَ سُبْحَانَ اللَّهِ وَبِحَمْدِهِ فِي يَوْمٍ مِائَةَ مَرَّةٍ، حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ البَحْرِ.',
    englishText:
      'Whoever says "SubhanAllahi wa bihamdihi" (Glory and praise be to Allah) one hundred times in a day will have his sins forgiven, even if they are like the foam of the sea.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'دقائق قليلةٌ كل صباح أو مساء في التسبيح والتحميد كفيلةٌ بمغفرة عظيمة وراحةٍ للصدر.',
      en: 'A few quiet minutes of daily glorification and gratitude opens a vast door to forgiveness.',
    },
  },
  {
    id: 'dhikr-05',
    number: 29,
    categoryId: 'dhikr',
    category: { ar: 'الأذكار والدعاء', en: 'Remembrance & Supplication' },
    arabicText:
      'سَيِّدُ الِاسْتِغْفَارِ أَنْ تَقُولَ: اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.',
    englishText:
      'The master supplication for forgiveness is to say: "O Allah, You are my Lord; there is no deity worthy of worship except You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessings upon me and I acknowledge my sin, so forgive me, for none forgives sins except You."',
    narrator: {
      ar: 'شداد بن أوس رضي الله عنه',
      en: 'Shaddad ibn Aws (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح البخاري',
      en: 'Sahih al-Bukhari',
    },
    benefit: {
      ar: 'حافظ على سيد الاستغفار موقنًا به في الصباح والمساء، فهو يجمع التوحيد والاعتراف بالنعمة والتوبة.',
      en: 'Reciting this prayer morning and evening with conviction unites gratitude, humility, and sincere repentance.',
    },
  },
  {
    id: 'dhikr-06',
    number: 30,
    categoryId: 'dhikr',
    category: { ar: 'الأذكار والدعاء', en: 'Remembrance & Supplication' },
    arabicText:
      'يُسْتَجَابُ لِأَحَدِكُمْ مَا لَمْ يَعْجَلْ، يَقُولُ: دَعَوْتُ فَلَمْ يُسْتَجَبْ لِي.',
    englishText:
      'The supplication of any one of you will be answered so long as he does not grow impatient and say: "I prayed, yet I was not answered."',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'الإلحاح في الدعاء مع حسن الظن بالله وعدم الاستعجال من أعظم أسباب الإجابة.',
      en: 'Perseverance in prayer paired with trust in Allah’s timing is essential to seeing prayers answered.',
    },
  },
  {
    id: 'dhikr-07',
    number: 31,
    categoryId: 'dhikr',
    category: { ar: 'الأذكار والدعاء', en: 'Remembrance & Supplication' },
    arabicText:
      'دَعْوَةُ المَرْءِ المُسْلِمِ لِأَخِيهِ بِظَهْرِ الغَيْبِ مُسْتَجَابَةٌ، عِنْدَ رَأْسِهِ مَلَكٌ مُوَكَّلٌ، كُلَّمَا دَعَا لِأَخِيهِ بِخَيْرٍ قَالَ المَلَكُ المُوَكَّلُ بِهِ: آمِينَ، وَلَكَ بِمِثْلٍ.',
    englishText:
      'The supplication of a Muslim for his brother in his absence is readily answered. At his head stands an appointed angel; whenever he prays for good for his brother, the angel says: "Ameen, and may you receive the same."',
    narrator: {
      ar: 'أبو الدرداء رضي الله عنه',
      en: 'Abu al-Darda (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'الدعاء للآخرين بظهر الغيب يزكّي القلب من الأنانية ويستجلب لك مثل ما دعوت لهم.',
      en: 'Praying silently for the wellbeing of others purifies the heart and invites the same blessings into your own life.',
    },
  },
  {
    id: 'dhikr-08',
    number: 32,
    categoryId: 'dhikr',
    category: { ar: 'الأذكار والدعاء', en: 'Remembrance & Supplication' },
    arabicText:
      'كَانَ أَكْثَرُ دُعَاءِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: اللَّهُمَّ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
    englishText:
      'The most frequent supplication of the Prophet (peace and blessings be upon him) was: "O Allah, our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire."',
    narrator: {
      ar: 'أنس بن مالك رضي الله عنه',
      en: 'Anas ibn Malik (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'هذا الدعاء القرآني الجامع يجمع سعادة الدنيا وصلاحها مع الفوز والنجاة في الآخرة.',
      en: 'This concise, comprehensive prayer gathers every good of earthly life alongside eternal peace in the Hereafter.',
    },
  },

  // =========================================================================
  // 05. البر والصلة والرحمة | Kindness, Family Ties & Mercy
  // =========================================================================
  {
    id: 'mercy-01',
    number: 33,
    categoryId: 'mercy',
    category: { ar: 'البر والصلة والرحمة', en: 'Kindness, Family Ties & Mercy' },
    arabicText:
      'مَنْ لَا يَرْحَمُ لَا يُرْحَمُ.',
    englishText:
      'Whoever does not show mercy will not be shown mercy.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'الرحمة بالصغار والضعفاء والخلق أجمعين سببٌ لنيل رحمة الله الواسعة.',
      en: 'Compassion toward children, the vulnerable, and all creatures opens the door to Allah’s mercy.',
    },
  },
  {
    id: 'mercy-02',
    number: 34,
    categoryId: 'mercy',
    category: { ar: 'البر والصلة والرحمة', en: 'Kindness, Family Ties & Mercy' },
    arabicText:
      'مَنْ سَرَّهُ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، أَوْ يُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ.',
    englishText:
      'Whoever would be pleased to have his provision expanded and his lifespan blessed should uphold the ties of kinship.',
    narrator: {
      ar: 'أنس بن مالك رضي الله عنه',
      en: 'Anas ibn Malik (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'صلة الأرحام بالزيارة والسؤال والإحسان سببٌ للبركة في الرزق والعمر وطيب الأثر.',
      en: 'Nurturing family ties through visits, calls, and kindness brings tangible blessing into provision and life.',
    },
  },
  {
    id: 'mercy-03',
    number: 35,
    categoryId: 'mercy',
    category: { ar: 'البر والصلة والرحمة', en: 'Kindness, Family Ties & Mercy' },
    arabicText:
      'جَاءَ رَجُلٌ إِلَى رَسُولِ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فَقَالَ: يَا رَسُولَ اللَّهِ، مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟ قَالَ: أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أُمُّكَ. قَالَ: ثُمَّ مَنْ؟ قَالَ: ثُمَّ أَبُوكَ.',
    englishText:
      'A man came to the Messenger of Allah (peace and blessings be upon him) and asked: "O Messenger of Allah, who is most deserving of my finest companionship?" He said: "Your mother." The man asked: "Then who?" He said: "Your mother." He asked: "Then who?" He said: "Your mother." He asked: "Then who?" He said: "Your father."',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'برّ الوالدين وإعطاء الأم المكانة العظمى في الصحبة والخدمة من أحب القربات إلى الله.',
      en: 'Devoted companionship and tender care for parents—with special honor for one’s mother—is among the highest virtues.',
    },
  },
  {
    id: 'mercy-04',
    number: 36,
    categoryId: 'mercy',
    category: { ar: 'البر والصلة والرحمة', en: 'Kindness, Family Ties & Mercy' },
    arabicText:
      'لَيْسَ الوَاصِلُ بِالمُكَافِئِ، وَلَكِنِ الوَاصِلُ الَّذِي إِذَا قُطِعَتْ رَحِمُهُ وَصَلَهَا.',
    englishText:
      'The true upholder of family ties is not the one who merely reciprocates; rather, the true upholder is the one who reconnects when his relatives cut ties with him.',
    narrator: {
      ar: 'عبد الله بن عمرو رضي الله عنهما',
      en: 'Abdullah ibn Amr (may Allah be pleased with them both)',
    },
    source: {
      ar: 'صحيح البخاري',
      en: 'Sahih al-Bukhari',
    },
    benefit: {
      ar: 'المبادرة إلى الصلة وتجاوز الجفاء أسمى درجات البر وأعظمها أجرًا عند الله.',
      en: 'Taking the first step to mend strained family bonds reflects spiritual maturity far beyond simple reciprocity.',
    },
  },
  {
    id: 'mercy-05',
    number: 37,
    categoryId: 'mercy',
    category: { ar: 'البر والصلة والرحمة', en: 'Kindness, Family Ties & Mercy' },
    arabicText:
      'مَثَلُ المُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الجَسَدِ؛ إِذَا اشْتَكَى مِنْهُ عُضْوٌ تَدَاعَى لَهُ سَائِرُ الجَسَدِ بِالسَّهَرِ وَالحُمَّى.',
    englishText:
      'The parable of the believers in their mutual affection, mercy, and compassion is that of a single body: when one limb aches, the entire body responds to it with sleeplessness and fever.',
    narrator: {
      ar: 'النعمان بن بشير رضي الله عنهما',
      en: 'Al-Nu’man ibn Bashir (may Allah be pleased with them both)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'الشعور بآلام الآخرين ومواساتهم والوقوف معهم يجسّد معاني التراحم والتكافل.',
      en: 'Genuine empathy means feeling the pain of others and stepping forward with practical solidarity.',
    },
  },
  {
    id: 'mercy-06',
    number: 38,
    categoryId: 'mercy',
    category: { ar: 'البر والصلة والرحمة', en: 'Kindness, Family Ties & Mercy' },
    arabicText:
      'السَّاعِي عَلَى الأَرْمَلَةِ وَالمِسْكِينِ كَالمُجَاهِدِ فِي سَبِيلِ اللَّهِ، أَوِ القَائِمِ اللَّيْلَ الصَّائِمِ النَّهَارَ.',
    englishText:
      'The one who strives to care for the widow and the needy is like one who strives in the path of Allah—or like one who prays continuously through the night and fasts throughout the day.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'خدمة المحتاجين وتفقّد الأسر المتعففة عبادةٌ جليلةٌ يبلغ أجرها منزلة أعظم الطاعات.',
      en: 'Active service to widows and those in financial hardship carries the reward of relentless devotion.',
    },
  },
  {
    id: 'mercy-07',
    number: 39,
    categoryId: 'mercy',
    category: { ar: 'البر والصلة والرحمة', en: 'Kindness, Family Ties & Mercy' },
    arabicText:
      'أَنَا وَكَافِلُ اليَتِيمِ فِي الجَنَّةِ هَكَذَا، وَأَشَارَ بِالسَّبَّابَةِ وَالوُسْطَى وَفَرَّجَ بَيْنَهُمَا شَيْئًا.',
    englishText:
      'I and the one who cares for an orphan will be in Paradise like this—and he pointed with his index and middle fingers, holding them slightly apart.',
    narrator: {
      ar: 'سهل بن سعد الساعدي رضي الله عنه',
      en: 'Sahl ibn Sa’d (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح البخاري',
      en: 'Sahih al-Bukhari',
    },
    benefit: {
      ar: 'رعاية الأيتام والقيام بشؤونهم والإحسان إليهم تبلغ بصاحبها شرف القرب من النبي ﷺ في الجنة.',
      en: 'Supporting and nurturing orphans brings extraordinary closeness to the Prophet (peace be upon him) in Paradise.',
    },
  },
  {
    id: 'mercy-08',
    number: 40,
    categoryId: 'mercy',
    category: { ar: 'البر والصلة والرحمة', en: 'Kindness, Family Ties & Mercy' },
    arabicText:
      'فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ.',
    englishText:
      'In every living creature there is a reward (for showing kindness).',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'الرحمة في الإسلام تشمل الإنسان والحيوان وكل ذي روح، حتى سقي طائرٍ أو دابةٍ عطشى.',
      en: 'Islamic compassion extends to all living beings—even giving water to a thirsty animal earns reward.',
    },
  },

  // =========================================================================
  // 06. جوامع الكلم والعمل الصالح | Concise Wisdom & Good Deeds
  // =========================================================================
  {
    id: 'wisdom-01',
    number: 41,
    categoryId: 'wisdom',
    category: { ar: 'جوامع الكلم والعمل الصالح', en: 'Concise Wisdom & Good Deeds' },
    arabicText:
      'أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ.',
    englishText:
      'The most beloved deeds to Allah are those performed most consistently, even if they are small.',
    narrator: {
      ar: 'عائشة أم المؤمنين رضي الله عنها',
      en: 'Aishah, Mother of the Believers (may Allah be pleased with her)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'الاستمرار على عملٍ صالحٍ يسيرٍ كل يوم أثمرُ وأحبُّ إلى الله من الحماس المؤقت المنقطع.',
      en: 'Small, sustainable daily habits of goodness outweigh brief bursts of enthusiasm that quickly fade.',
    },
  },
  {
    id: 'wisdom-02',
    number: 42,
    categoryId: 'wisdom',
    category: { ar: 'جوامع الكلم والعمل الصالح', en: 'Concise Wisdom & Good Deeds' },
    arabicText:
      'نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالفَرَاغُ.',
    englishText:
      'There are two blessings in which many people lose out: good health and free time.',
    narrator: {
      ar: 'عبد الله بن عباس رضي الله عنهما',
      en: 'Abdullah ibn Abbas (may Allah be pleased with them both)',
    },
    source: {
      ar: 'صحيح البخاري',
      en: 'Sahih al-Bukhari',
    },
    benefit: {
      ar: 'بادر باغتنام صحتك ووقتك في العلم والعمل النافع والطاعة قبل أن تشغلك الأيام.',
      en: 'Treat health and unhurried time as precious capital—invest them in beneficial knowledge and service before they pass.',
    },
  },
  {
    id: 'wisdom-03',
    number: 43,
    categoryId: 'wisdom',
    category: { ar: 'جوامع الكلم والعمل الصالح', en: 'Concise Wisdom & Good Deeds' },
    arabicText:
      'لَيْسَ الغِنَى عَنْ كَثْرَةِ العَرَضِ، وَلَكِنَّ الغِنَى غِنَى النَّفْسِ.',
    englishText:
      'True wealth does not lie in an abundance of worldly possessions; rather, true wealth is the richness and contentment of the soul.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'القناعة والرضا بما قسم الله يغنيان القلب عن التعلق الدائم بالماديات.',
      en: 'Contentment liberates the heart from endless craving and grants a richness money alone cannot buy.',
    },
  },
  {
    id: 'wisdom-04',
    number: 44,
    categoryId: 'wisdom',
    category: { ar: 'جوامع الكلم والعمل الصالح', en: 'Concise Wisdom & Good Deeds' },
    arabicText:
      'إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ.',
    englishText:
      'When a human being passes away, all of his deeds come to an end except for three: an ongoing charity, knowledge from which people continue to benefit, or a righteous child who prays for him.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'احرص أن تترك أثرًا ممتدًا بعدك من وقفٍ نافع أو علمٍ تُعلّمه أو تربيةٍ صالحة.',
      en: 'Build a legacy that outlives you through enduring charity, shared knowledge, and nurturing righteous character.',
    },
  },
  {
    id: 'wisdom-05',
    number: 45,
    categoryId: 'wisdom',
    category: { ar: 'جوامع الكلم والعمل الصالح', en: 'Concise Wisdom & Good Deeds' },
    arabicText:
      'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا، وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ.',
    englishText:
      'Charity never decreases wealth; Allah only increases a servant in honor when he forgives; and no one humbles himself for the sake of Allah except that Allah elevates him.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'البذل والعفو والتواضع قد تبدو تنازلًا في ظاهرها، لكنها في ميزان الله سببٌ للبركة والعزة والرفعة.',
      en: 'Generosity, forgiveness, and humility never diminish a person—they bring blessing, dignity, and elevation.',
    },
  },
  {
    id: 'wisdom-06',
    number: 46,
    categoryId: 'wisdom',
    category: { ar: 'جوامع الكلم والعمل الصالح', en: 'Concise Wisdom & Good Deeds' },
    arabicText:
      'مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ القِيَامَةِ، وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالآخِرَةِ، وَاللَّهُ فِي عَوْنِ العَبْدِ مَا كَانَ العَبْدُ فِي عَوْنِ أَخِيهِ.',
    englishText:
      'Whoever relieves a believer of a worldly hardship, Allah will relieve him of a hardship on the Day of Resurrection. Whoever makes things easy for someone in difficulty, Allah will make things easy for him in this world and the Hereafter. And Allah continues to aid the servant so long as the servant aids his brother.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'تفريج كرب الناس والتيسير عليهم من أسرع الأسباب لنيل عون الله وتيسيره في أمورك.',
      en: 'Easing another person’s burden invites Allah’s direct assistance and ease into your own affairs.',
    },
  },
  {
    id: 'wisdom-07',
    number: 47,
    categoryId: 'wisdom',
    category: { ar: 'جوامع الكلم والعمل الصالح', en: 'Concise Wisdom & Good Deeds' },
    arabicText:
      'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الجَنَّةِ.',
    englishText:
      'Whoever treads a path in pursuit of knowledge, Allah will make easy for him a path leading to Paradise.',
    narrator: {
      ar: 'أبو هريرة رضي الله عنه',
      en: 'Abu Hurayrah (may Allah be pleased with him)',
    },
    source: {
      ar: 'صحيح مسلم',
      en: 'Sahih Muslim',
    },
    benefit: {
      ar: 'طلب العلم النافع بنيةٍ خالصة عبادةٌ ميسِّرةٌ لطريق الهداية والنجاة.',
      en: 'Every sincere step spent seeking beneficial knowledge is itself an act of worship that eases the way forward.',
    },
  },
  {
    id: 'wisdom-08',
    number: 48,
    categoryId: 'wisdom',
    category: { ar: 'جوامع الكلم والعمل الصالح', en: 'Concise Wisdom & Good Deeds' },
    arabicText:
      'اتَّقِ النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ، فَإِنْ لَمْ تَجِدْ فَبِكَلِمَةٍ طَيِّبَةٍ.',
    englishText:
      'Shield yourself from the Fire even by giving half a date in charity; and if you cannot find even that, then with a kind word.',
    narrator: {
      ar: 'عدي بن حاتم رضي الله عنه',
      en: 'Adi ibn Hatim (may Allah be pleased with him)',
    },
    source: {
      ar: 'متفق عليه (البخاري ومسلم)',
      en: 'Agreed Upon (Sahih al-Bukhari & Sahih Muslim)',
    },
    benefit: {
      ar: 'لا تنتظر الغنى لتتصدق؛ فالقليل الصادق والكلمة الطيبة لهما أثرٌ عظيمٌ ووقايةٌ كبرى.',
      en: 'Generosity requires no wealth—even the humblest gift or a sincere, uplifting word carries lasting weight.',
    },
  },
];

export default HADITHS;
