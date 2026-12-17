/* Kapil Sensei public homepage interactions. No authentication or data storage. */
(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const closeMenu = () => {
    nav?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("menu-open");
  };
  menuButton?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open") ?? false;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    document.body.classList.toggle("menu-open", open);
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  const translations = {
    en: {
      navLearn: "Learn Japanese", navExams: "JLPT & JFT", navSsw: "SSW Japan", navAbout: "About", navContact: "Contact",
      heroEyebrow: "Japanese language • Real-world confidence",
      heroTitle: "Your next chapter <em>begins in Japanese.</em>",
      heroLead: "Learn with purpose. Build real understanding. Move from your first words to the confidence to use Japanese in everyday life, study and work.",
      heroPrimary: "Explore learning paths", heroSecondary: "Visit our YouTube",
      stripStrong: "Learn Japanese you can actually use.", stripText: "A clear path from foundations to practical communication.",
      pathEyebrow: "Choose your direction", pathTitle: "A learning path for every ambition",
      pathIntro: "Start with the goal that matters to you. Build your skills step by step, with practical learning at the centre.",
      pathOne: "Japanese foundations", pathOneDesc: "Hiragana, Katakana, essential vocabulary, grammar and the building blocks of confident communication.",
      pathTwo: "JLPT & JFT-Basic", pathTwoDesc: "Structured preparation, reading, listening, vocabulary and grammar practice for your next milestone.",
      pathThree: "Japanese for work", pathThreeDesc: "Practical communication, workplace language, etiquette and preparation for SSW learning pathways.",
      expEyebrow: "How we teach", expTitle: "Understand it. Practise it. Use it.",
      expIntro: "Japanese becomes meaningful when learners can connect what they study with situations they may encounter in real life.",
      featureOne: "Clear explanations", featureOneDesc: "Meaning, pronunciation, sentence structure, formality and natural examples.",
      featureTwo: "Active practice", featureTwoDesc: "Build understanding through vocabulary, reading, listening and guided exercises.",
      featureThree: "Real-world context", featureThreeDesc: "Connect language with daily life, study, culture and workplace communication.",
      sswEyebrow: "Tokutei Ginou • Specified Skilled Worker", sswTitle: "Prepare with understanding, not guesswork.",
      sswText: "Explore Japanese language and sector-related learning foundations for people interested in Japan's SSW pathways. Official requirements can change, so always verify current details with the relevant Japanese authorities.",
      sswButton: "Explore SSW learning", sswNote: "Learning support, not immigration or employment guarantees.",
      resourceEyebrow: "Keep learning", resourceTitle: "Your next step can start today.",
      resourceOne: "Video lessons", resourceOneDesc: "Learn through faceless, visual-first lessons and guided explanations.", resourceTwo: "Practice and review", resourceTwoDesc: "Strengthen vocabulary, grammar and comprehension as you progress.", resourceThree: "Study with the community", resourceThreeDesc: "Follow new lessons and learning updates from Kapil Sensei.",
      aboutEyebrow: "Meet your educator", aboutTitle: "A practical approach to learning Japanese.",
      aboutText: "Kapil Sensei is focused on helping learners understand Japanese clearly and use it with growing confidence. The academy's approach is built around useful explanations, consistent practice and language that connects with real life.",
      contactEyebrow: "Take your first step", contactTitle: "Ready to begin your Japanese journey?",
      contactText: "Explore the learning pathways, follow the lessons, and get in touch if you would like to learn more about the academy.",
      contactButton: "Contact the academy", footerTag: "Learn Japanese that you can use.",
      skipLink: "Skip to content",
      brandSub: "日本語アカデミー · JAPANESE ACADEMY",
      headerCta: "Start learning",
      heroNote: "Learn · Understand · Use",
      journeyLabel: "Your learning journey",
      journeyTitle: "Small steps. Real progress.",
      journeyStepOne: "Build your foundations",
      journeyStepTwo: "Practise with purpose",
      journeyStepThree: "Use Japanese with confidence",
      journeyFoot: "A thoughtful path for learners at every stage.",
      imageCaption: "Language becomes real when you use it.",
      sectorCare: "Caregiving",
      sectorAgriculture: "Agriculture",
      sectorFood: "Food service",
      sectorHospitality: "Accommodation & hospitality",
      resourceTagOne: "Watch · 見る",
      resourceTagTwo: "Practise · 練習",
      resourceTagThree: "Connect · つながる",
      resourceLinkOne: "Explore video lessons ↗",
      resourceLinkTwo: "Open practice tools ↗",
      resourceLinkThree: "Follow Kapil Sensei ↗",
      footerPrivacy: "Privacy",
      footerTerms: "Terms",
      footerDisclaimer: "Disclaimer",
      footerCookies: "Cookies",
      footerPortal: "Existing learning portal",
    },
    ne: {
      navLearn: "जापानी सिक्नुहोस्", navExams: "JLPT र JFT", navSsw: "SSW जापान", navAbout: "हाम्रो बारेमा", navContact: "सम्पर्क",
      heroEyebrow: "जापानी भाषा • वास्तविक जीवनमा आत्मविश्वास",
      heroTitle: "तपाईंको नयाँ यात्रा <em>जापानी भाषाबाट सुरु हुन्छ।</em>",
      heroLead: "उद्देश्यसहित सिक्नुहोस्। भाषा बुझ्नुहोस्। पहिलो शब्ददेखि दैनिक जीवन, अध्ययन र काममा जापानी प्रयोग गर्ने आत्मविश्वाससम्म अघि बढ्नुहोस्।",
      heroPrimary: "सिकाइका मार्गहरू हेर्नुहोस्", heroSecondary: "YouTube हेर्नुहोस्",
      stripStrong: "वास्तविक जीवनमा प्रयोग गर्न सकिने जापानी सिक्नुहोस्।", stripText: "आधारभूत ज्ञानदेखि व्यवहारिक संवादसम्मको स्पष्ट यात्रा।",
      pathEyebrow: "आफ्नो लक्ष्य छान्नुहोस्", pathTitle: "हरेक लक्ष्यका लागि सिकाइको मार्ग",
      pathIntro: "आफूलाई महत्वपूर्ण लाग्ने लक्ष्यबाट सुरु गर्नुहोस्। व्यवहारिक सिकाइमार्फत चरणबद्ध रूपमा सीप विकास गर्नुहोस्।",
      pathOne: "जापानी भाषाको आधार", pathOneDesc: "हिरागाना, काताकाना, आवश्यक शब्दावली, व्याकरण र संवादका आधारहरू।",
      pathTwo: "JLPT र JFT-Basic", pathTwoDesc: "परीक्षाको तयारीका लागि पढाइ, सुनाइ, शब्दावली र व्याकरणको व्यवस्थित अभ्यास।",
      pathThree: "कामका लागि जापानी", pathThreeDesc: "व्यवहारिक संवाद, कार्यस्थलको भाषा, शिष्टाचार र SSW सिकाइका आधारहरू।",
      expEyebrow: "हाम्रो शिक्षण शैली", expTitle: "बुझ्नुहोस्। अभ्यास गर्नुहोस्। प्रयोग गर्नुहोस्।",
      expIntro: "सिकेको कुरा वास्तविक जीवनका परिस्थितिसँग जोड्न सक्दा जापानी भाषा अझ अर्थपूर्ण हुन्छ।",
      featureOne: "स्पष्ट व्याख्या", featureOneDesc: "अर्थ, उच्चारण, वाक्य संरचना, औपचारिकता र प्राकृतिक उदाहरण।",
      featureTwo: "सक्रिय अभ्यास", featureTwoDesc: "शब्दावली, पढाइ, सुनाइ र अभ्यासमार्फत बुझाइ बलियो बनाउनुहोस्।",
      featureThree: "वास्तविक जीवनसँग सम्बन्ध", featureThreeDesc: "दैनिक जीवन, अध्ययन, संस्कृति र कार्यस्थलको संवादसँग भाषा जोड्नुहोस्।",
      sswEyebrow: "तोकुतेइ गिनोउ • Specified Skilled Worker", sswTitle: "अनुमान होइन, सही बुझाइका साथ तयारी गर्नुहोस्।",
      sswText: "जापानको SSW मार्गमा रुचि राख्नेहरूका लागि जापानी भाषा र क्षेत्रसम्बन्धी सिकाइका आधारहरू बुझ्नुहोस्। आधिकारिक नियम परिवर्तन हुन सक्छन्, त्यसैले सम्बन्धित जापानी निकायबाट हालको जानकारी जाँच गर्नुहोस्।",
      sswButton: "SSW सिकाइ हेर्नुहोस्", sswNote: "यो शैक्षिक सहयोग हो, भिसा वा रोजगारीको ग्यारेन्टी होइन।",
      resourceEyebrow: "सिकाइ जारी राख्नुहोस्", resourceTitle: "तपाईंको अर्को कदम आजै सुरु हुन सक्छ।",
      resourceOne: "भिडियो पाठहरू", resourceOneDesc: "दृश्यमा आधारित, फेसलेस पाठ र निर्देशित व्याख्याबाट सिक्नुहोस्।", resourceTwo: "अभ्यास र पुनरावलोकन", resourceTwoDesc: "शब्दावली, व्याकरण र बुझाइलाई निरन्तर अभ्यास गर्नुहोस्।", resourceThree: "समुदायसँग सिक्नुहोस्", resourceThreeDesc: "Kapil Sensei का नयाँ पाठ र सिकाइसम्बन्धी जानकारीसँग जोडिनुहोस्।",
      aboutEyebrow: "शिक्षकसँग परिचय", aboutTitle: "जापानी भाषा सिक्ने व्यवहारिक तरिका।",
      aboutText: "Kapil Sensei ले विद्यार्थीलाई जापानी भाषा स्पष्ट रूपमा बुझ्न र आत्मविश्वासका साथ प्रयोग गर्न सहयोग गर्ने लक्ष्य राख्नुहुन्छ। शिक्षण शैली उपयोगी व्याख्या, नियमित अभ्यास र वास्तविक जीवनसँग जोडिएको भाषामा आधारित छ।",
      contactEyebrow: "पहिलो कदम चाल्नुहोस्", contactTitle: "जापानी भाषाको यात्रा सुरु गर्न तयार हुनुहुन्छ?",
      contactText: "सिकाइका मार्गहरू हेर्नुहोस्, पाठहरू पछ्याउनुहोस् र एकेडेमीबारे थप जान्न सम्पर्क गर्नुहोस्।",
      contactButton: "एकेडेमीलाई सम्पर्क गर्नुहोस्", footerTag: "प्रयोग गर्न सकिने जापानी भाषा सिक्नुहोस्।",
      skipLink: "मुख्य सामग्रीमा जानुहोस्",
      brandSub: "जापानी भाषा एकेडेमी",
      headerCta: "सिक्न सुरु गर्नुहोस्",
      heroNote: "सिक्नुहोस् · बुझ्नुहोस् · प्रयोग गर्नुहोस्",
      journeyLabel: "तपाईंको सिकाइ यात्रा",
      journeyTitle: "साना कदम। वास्तविक प्रगति।",
      journeyStepOne: "आधार बलियो बनाउनुहोस्",
      journeyStepTwo: "उद्देश्यसहित अभ्यास गर्नुहोस्",
      journeyStepThree: "आत्मविश्वासका साथ जापानी प्रयोग गर्नुहोस्",
      journeyFoot: "हरेक तहका विद्यार्थीका लागि सोचविचार गरेर बनाइएको सिकाइ मार्ग।",
      imageCaption: "भाषा प्रयोग गर्दा मात्र वास्तविक बन्छ।",
      sectorCare: "हेरचाह सेवा",
      sectorAgriculture: "कृषि",
      sectorFood: "खाद्य सेवा",
      sectorHospitality: "आवास तथा आतिथ्य सेवा",
      resourceTagOne: "भिडियो हेर्नुहोस् · 見る",
      resourceTagTwo: "अभ्यास गर्नुहोस् · 練習",
      resourceTagThree: "समुदायसँग जोडिनुहोस् · つながる",
      resourceLinkOne: "भिडियो पाठहरू हेर्नुहोस् ↗",
      resourceLinkTwo: "अभ्यासका उपकरण खोल्नुहोस् ↗",
      resourceLinkThree: "Kapil Sensei लाई फलो गर्नुहोस् ↗",
      footerPrivacy: "गोपनीयता",
      footerTerms: "सेवाका सर्तहरू",
      footerDisclaimer: "अस्वीकरण",
      footerCookies: "कुकी नीति",
      footerPortal: "पुरानो सिकाइ पोर्टल",
    },
    ja: {
      navLearn: "日本語を学ぶ", navExams: "JLPT・JFT", navSsw: "特定技能", navAbout: "学院について", navContact: "お問い合わせ",
      heroEyebrow: "日本語 • 実生活で使える自信",
      heroTitle: "新しい一歩を、<em>日本語とともに。</em>",
      heroLead: "目的を持って学び、しっかり理解する。最初の一言から、日常生活・学習・仕事で日本語を使う自信へ。",
      heroPrimary: "学習コースを見る", heroSecondary: "YouTubeを見る",
      stripStrong: "実際に使える日本語を学びましょう。", stripText: "基礎から実践的なコミュニケーションまで。",
      pathEyebrow: "目標を選ぶ", pathTitle: "目標に合わせた学習の道",
      pathIntro: "自分にとって大切な目標から始め、実践的な学習で一歩ずつ力を伸ばしましょう。",
      pathOne: "日本語の基礎", pathOneDesc: "ひらがな、カタカナ、語彙、文法、コミュニケーションの基礎。",
      pathTwo: "JLPT・JFT-Basic", pathTwoDesc: "読解、聴解、語彙、文法を段階的に練習し、試験に備えます。",
      pathThree: "仕事で使う日本語", pathThreeDesc: "実践会話、職場の日本語、マナー、SSW学習の基礎。",
      expEyebrow: "学び方", expTitle: "理解する。練習する。使ってみる。",
      expIntro: "学んだことを実生活の場面と結びつけることで、日本語はもっと身近になります。",
      featureOne: "わかりやすい説明", featureOneDesc: "意味、発音、文の構造、丁寧さ、自然な例文。",
      featureTwo: "実践的な練習", featureTwoDesc: "語彙、読解、聴解、練習問題で理解を深めます。",
      featureThree: "実生活とのつながり", featureThreeDesc: "日常生活、学習、文化、職場での会話に結びつけます。",
      sswEyebrow: "特定技能 • Specified Skilled Worker", sswTitle: "正しい理解をもとに準備しましょう。",
      sswText: "日本の特定技能に関心のある方に向けて、日本語と分野別学習の基礎を紹介します。公式要件は変更される場合があるため、必ず関係する日本の公的機関で最新情報をご確認ください。",
      sswButton: "SSW学習を見る", sswNote: "学習支援であり、在留資格や就職を保証するものではありません。",
      resourceEyebrow: "学び続ける", resourceTitle: "次の一歩を今日から始めましょう。",
      resourceOne: "動画レッスン", resourceOneDesc: "映像を中心とした顔出しなしのレッスンで学びます。", resourceTwo: "練習と復習", resourceTwoDesc: "語彙、文法、理解力を少しずつ伸ばします。", resourceThree: "学習コミュニティ", resourceThreeDesc: "Kapil Senseiの新しいレッスンやお知らせをチェック。",
      aboutEyebrow: "講師紹介", aboutTitle: "実際に使える日本語を学ぶために。",
      aboutText: "Kapil Senseiは、学習者が日本語を明確に理解し、自信を持って使えるようになることを目指しています。わかりやすい説明、継続的な練習、実生活につながる日本語を大切にしています。",
      contactEyebrow: "最初の一歩", contactTitle: "日本語学習を始める準備はできていますか。",
      contactText: "学習の道を探し、レッスンを見て、学院について知りたいことがあればお問い合わせください。",
      contactButton: "学院に問い合わせる", footerTag: "実際に使える日本語を学びましょう。",
      skipLink: "本文へ移動",
      brandSub: "日本語アカデミー",
      headerCta: "学習を始める",
      heroNote: "学ぶ · 理解する · 使う",
      journeyLabel: "学習の道のり",
      journeyTitle: "小さな一歩。確かな成長。",
      journeyStepOne: "基礎を身につける",
      journeyStepTwo: "目的を持って練習する",
      journeyStepThree: "自信を持って日本語を使う",
      journeyFoot: "あらゆる段階の学習者のための、丁寧な学習ステップ。",
      imageCaption: "言葉は使うことで、本当の力になります。",
      sectorCare: "介護",
      sectorAgriculture: "農業",
      sectorFood: "外食",
      sectorHospitality: "宿泊・おもてなし",
      resourceTagOne: "動画を見る · 見る",
      resourceTagTwo: "練習する · 練習",
      resourceTagThree: "つながる · つながる",
      resourceLinkOne: "動画レッスンを見る ↗",
      resourceLinkTwo: "練習ツールを開く ↗",
      resourceLinkThree: "Kapil Senseiをフォロー ↗",
      footerPrivacy: "プライバシー",
      footerTerms: "利用規約",
      footerDisclaimer: "免責事項",
      footerCookies: "Cookieポリシー",
      footerPortal: "従来の学習ポータル",
    }
  };

  const languageButtons = document.querySelectorAll("[data-language]");
  const setLanguage = language => {
    const dictionary = translations[language] || translations.en;
    document.documentElement.lang = language === "ne" ? "ne" : language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.innerHTML = dictionary[key];
    });
    languageButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
  };
  languageButtons.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }
})();