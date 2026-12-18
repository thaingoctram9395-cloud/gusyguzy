// EDIT THESE DETAILS BEFORE PUBLISHING
const PROFILE = {
  email: "your.email@example.com",
  linkedin: "", // e.g. https://www.linkedin.com/in/your-profile/
  cv: ""         // e.g. assets/Thai-Ngoc-Tram-CV.pdf
};

const translations = {
  en: {
    navAbout:"About",navEducation:"Education",navExperience:"Experience",navResearch:"Research",navSkills:"Skills",navContact:"Contact",
    heroEyebrow:"ACADEMIC & PROFESSIONAL PORTFOLIO",heroTitle:"Thái Ngọc<br><em>Trâm</em>",heroRole:"Educator · Linguistics · Literature",
    heroIntro:"An educator with an academic background in linguistics, Chinese language and literature, and comparative literary studies. Interested in language, literature, education, and intercultural exchange.",
    explore:"Explore profile",getInTouch:"Get in touch",based:"Based in Vietnam",openTo:"Academic & education opportunities",photoNote:"Add your portrait here",captionTop:"LANGUAGE · CULTURE · EDUCATION",noteText:"Curiosity across<br>languages and cultures.",
    aboutLabel:"A LITTLE ABOUT ME",aboutHeading:"A path shaped by<br><em>languages and literature.</em>",
    aboutP1:"My academic journey has taken me across different languages, educational environments, and literary traditions. I hold a background in linguistics and have pursued postgraduate study in Chinese language and literature.",
    aboutP2:"My interests include language education, literary studies, comparative perspectives, and the ways individuals express identity and authenticity through literature.",
    educationLabel:"ACADEMIC BACKGROUND",educationHeading:"Education <em>& milestones</em>",postgraduate:"POSTGRADUATE STUDY",
    mastersTitle:"Master's in Chinese Language and Literature",mastersDesc:"Completed a three-year, English-taught master's program with a full Chinese Government Scholarship. Graduated with a strong academic record and completed a thesis on existential questions, individual identity, and authenticity in Lưu Quang Vũ's works.",
    undergraduate:"UNDERGRADUATE STUDY",undergradDate:"2014 — 2019",bachelorTitle:"Bachelor's degree in Linguistics",bachelorDesc:"Graduated with an Excellent classification and received a full scholarship for undergraduate study.",fullScholarship:"Full Scholarship",excellent:"Excellent Graduate",
    experienceLabel:"PROFESSIONAL JOURNEY",experienceHeading:"Teaching <em>& practice</em>",experienceLead:"Experience in language teaching, learner support, and classroom practice.",
    teaching:"LANGUAGE EDUCATION",teachingTitle:"English Language Teacher / Tutor",teachingDesc:"More than five years of experience teaching and tutoring English. Work has included lesson preparation, explaining language concepts, supporting learners, and adapting classroom activities to students' needs.",
    experienceEdit:"Add employer names, dates, teaching levels, and measurable outcomes before publishing.",additionalTeaching:"ADDITIONAL TEACHING",chineseTitle:"Chinese Language Teaching",chineseDesc:"A developing professional direction supported by advanced Chinese-language proficiency (HSK 6). Add relevant teaching roles, tutoring experience, or course design projects here.",
    researchLabel:"RESEARCH & SCHOLARSHIP",researchHeading:"Questions of identity,<br><em>freedom and authenticity.</em>",mastersThesis:"MASTER'S THESIS",
    thesisTitle:"A Study of Existential Problems in Lưu Quang Vũ’s Works: Individual Identity and Authenticity in the Context of Pre-Reform Vietnam",
    thesisDesc:"The thesis examines existential concerns in Lưu Quang Vũ's works, focusing primarily on drama and exploring individual identity, authenticity, alienation, freedom, choice, and social roles in the context of pre-reform Vietnam.",
    topic1:"Vietnamese literature",topic2:"Existentialism",topic3:"Identity & authenticity",topic4:"Drama studies",researchFootnote:"Add publications, conference presentations, research projects, or thesis abstract when available.",
    skillsLabel:"TOOLS & CAPABILITIES",skillsHeading:"A multilingual <em>toolkit</em>",languagesLabel:"LANGUAGES",native:"Native",proficient:"Professional use",advanced:"Advanced background",
    languageNote:"Adjust proficiency descriptions to reflect your current level and certificates.",areasLabel:"AREAS OF PRACTICE",skill1:"Language teaching",skill2:"Lesson planning",skill3:"Classroom management",skill4:"Learner assessment",skill5:"Literary analysis",skill6:"Academic research",skill7:"Digital teaching tools",skill8:"Intercultural communication",
    contactLabel:"LET'S CONNECT",contactHeading:"Open to meaningful<br><em>academic conversations.</em>",contactDesc:"For academic collaboration, teaching opportunities, or professional inquiries, feel free to get in touch.",
    downloadCV:"Download CV",contactEdit:"Replace the sample email and links in script.js before publishing.",footerText:"A personal academic portfolio · Made with care",backTop:"Back to top ↑"
  },
  vi: {
    navAbout:"Giới thiệu",navEducation:"Học vấn",navExperience:"Kinh nghiệm",navResearch:"Nghiên cứu",navSkills:"Kỹ năng",navContact:"Liên hệ",
    heroEyebrow:"HỒ SƠ HỌC THUẬT & NGHỀ NGHIỆP",heroTitle:"Thái Ngọc<br><em>Trâm</em>",heroRole:"Giáo dục · Ngôn ngữ học · Văn học",
    heroIntro:"Nhà giáo dục có nền tảng học thuật về ngôn ngữ học, ngôn ngữ và văn học Trung Quốc, cùng nghiên cứu văn học so sánh. Quan tâm đến ngôn ngữ, văn học, giáo dục và giao lưu liên văn hóa.",
    explore:"Khám phá hồ sơ",getInTouch:"Liên hệ",based:"Hiện đang ở Việt Nam",openTo:"Cơ hội trong lĩnh vực học thuật & giáo dục",photoNote:"Thêm ảnh chân dung tại đây",captionTop:"NGÔN NGỮ · VĂN HÓA · GIÁO DỤC",noteText:"Nuôi dưỡng sự tò mò<br>qua ngôn ngữ và văn hóa.",
    aboutLabel:"ĐÔI NÉT VỀ TÔI",aboutHeading:"Hành trình được bồi đắp bởi<br><em>ngôn ngữ và văn học.</em>",
    aboutP1:"Hành trình học thuật đưa tôi đi qua nhiều ngôn ngữ, môi trường giáo dục và truyền thống văn học khác nhau. Tôi có nền tảng về ngôn ngữ học và đã hoàn thành chương trình sau đại học về ngôn ngữ và văn học Trung Quốc.",
    aboutP2:"Mối quan tâm của tôi bao gồm giảng dạy ngôn ngữ, nghiên cứu văn học, góc nhìn so sánh và cách con người thể hiện bản sắc cũng như tính chân thực thông qua văn học.",
    educationLabel:"NỀN TẢNG HỌC VẤN",educationHeading:"Học vấn <em>& dấu mốc</em>",postgraduate:"SAU ĐẠI HỌC",
    mastersTitle:"Thạc sĩ Ngôn ngữ và Văn học Trung Quốc",mastersDesc:"Hoàn thành chương trình thạc sĩ giảng dạy bằng tiếng Anh kéo dài ba năm với học bổng toàn phần Chính phủ Trung Quốc. Tốt nghiệp với thành tích học tập nổi bật và hoàn thành luận văn về các vấn đề hiện sinh, bản sắc cá nhân và tính chân thực trong sáng tác của Lưu Quang Vũ.",
    undergraduate:"ĐẠI HỌC",undergradDate:"2014 — 2019",bachelorTitle:"Cử nhân Ngôn ngữ học",bachelorDesc:"Tốt nghiệp loại Xuất sắc và nhận học bổng toàn phần bậc đại học.",fullScholarship:"Học bổng toàn phần",excellent:"Tốt nghiệp Xuất sắc",
    experienceLabel:"HÀNH TRÌNH NGHỀ NGHIỆP",experienceHeading:"Giảng dạy <em>& thực hành</em>",experienceLead:"Kinh nghiệm giảng dạy ngôn ngữ, hỗ trợ người học và tổ chức hoạt động lớp học.",
    teaching:"GIÁO DỤC NGÔN NGỮ",teachingTitle:"Giáo viên / Gia sư tiếng Anh",teachingDesc:"Hơn năm năm kinh nghiệm giảng dạy và gia sư tiếng Anh. Công việc bao gồm chuẩn bị bài giảng, giải thích kiến thức ngôn ngữ, hỗ trợ người học và điều chỉnh hoạt động lớp học theo nhu cầu của học viên.",
    experienceEdit:"Bổ sung tên đơn vị, thời gian, cấp độ giảng dạy và kết quả cụ thể trước khi công bố.",additionalTeaching:"GIẢNG DẠY BỔ SUNG",chineseTitle:"Giảng dạy tiếng Trung",chineseDesc:"Định hướng nghề nghiệp đang phát triển, được hỗ trợ bởi năng lực tiếng Trung ở trình độ cao (HSK 6). Có thể bổ sung vị trí giảng dạy, kinh nghiệm gia sư hoặc dự án thiết kế khóa học tại đây.",
    researchLabel:"NGHIÊN CỨU & HỌC THUẬT",researchHeading:"Những câu hỏi về bản sắc,<br><em>tự do và tính chân thực.</em>",mastersThesis:"LUẬN VĂN THẠC SĨ",
    thesisTitle:"Nghiên cứu các vấn đề hiện sinh trong sáng tác của Lưu Quang Vũ: Bản sắc cá nhân và tính chân thực trong bối cảnh Việt Nam trước Đổi mới",
    thesisDesc:"Luận văn khảo sát các vấn đề hiện sinh trong sáng tác của Lưu Quang Vũ, tập trung chủ yếu vào kịch và tìm hiểu bản sắc cá nhân, tính chân thực, sự tha hóa, tự do, lựa chọn và vai trò xã hội trong bối cảnh Việt Nam trước Đổi mới.",
    topic1:"Văn học Việt Nam",topic2:"Chủ nghĩa hiện sinh",topic3:"Bản sắc & tính chân thực",topic4:"Nghiên cứu kịch",researchFootnote:"Bổ sung công trình công bố, tham luận hội thảo, dự án nghiên cứu hoặc tóm tắt luận văn khi có.",
    skillsLabel:"CÔNG CỤ & NĂNG LỰC",skillsHeading:"Bộ năng lực <em>đa ngôn ngữ</em>",languagesLabel:"NGÔN NGỮ",native:"Bản ngữ",proficient:"Sử dụng chuyên môn",advanced:"Nền tảng nâng cao",
    languageNote:"Điều chỉnh mô tả trình độ theo năng lực và chứng chỉ hiện tại.",areasLabel:"LĨNH VỰC CHUYÊN MÔN",skill1:"Giảng dạy ngôn ngữ",skill2:"Thiết kế bài giảng",skill3:"Quản lý lớp học",skill4:"Đánh giá người học",skill5:"Phân tích văn học",skill6:"Nghiên cứu học thuật",skill7:"Công cụ dạy học số",skill8:"Giao tiếp liên văn hóa",
    contactLabel:"KẾT NỐI",contactHeading:"Sẵn sàng cho những<br><em>trao đổi học thuật ý nghĩa.</em>",contactDesc:"Vui lòng liên hệ nếu bạn quan tâm đến hợp tác học thuật, cơ hội giảng dạy hoặc trao đổi chuyên môn.",
    downloadCV:"Tải CV",contactEdit:"Thay email và các đường dẫn mẫu trong tệp script.js trước khi xuất bản.",footerText:"Hồ sơ học thuật cá nhân · Được tạo bằng sự trân trọng",backTop:"Lên đầu trang ↑"
  },
  zh: {
    navAbout:"关于我",navEducation:"教育背景",navExperience:"工作经历",navResearch:"学术研究",navSkills:"专业能力",navContact:"联系方式",
    heroEyebrow:"学术与职业个人主页",heroTitle:"Thái Ngọc<br><em>Trâm</em>",heroRole:"教育 · 语言学 · 文学",
    heroIntro:"具有语言学、中国语言文学及比较文学学术背景的教育工作者。关注语言、文学、教育与跨文化交流。",
    explore:"浏览个人主页",getInTouch:"联系我",based:"现居越南",openTo:"关注学术与教育领域机会",photoNote:"请在此添加个人照片",captionTop:"语言 · 文化 · 教育",noteText:"在语言与文化之间<br>保持好奇。",
    aboutLabel:"关于我",aboutHeading:"一段由<br><em>语言与文学塑造的旅程。</em>",
    aboutP1:"我的学术经历跨越不同语言、教育环境与文学传统。我拥有语言学专业背景，并完成了中国语言文学方向的研究生学习。",
    aboutP2:"我的兴趣包括语言教育、文学研究、比较研究视角，以及文学作品中个体身份与真实性的表达。",
    educationLabel:"教育背景",educationHeading:"教育经历 <em>与重要节点</em>",postgraduate:"研究生阶段",
    mastersTitle:"中国语言文学硕士",mastersDesc:"获得中国政府全额奖学金，完成为期三年的英语授课硕士项目。以优异的学业成绩毕业，并完成关于刘光武作品中的存在主义问题、个体身份与真实性的学位论文。",
    undergraduate:"本科阶段",undergradDate:"2014 — 2019",bachelorTitle:"语言学学士",bachelorDesc:"以优异成绩毕业，并获得本科全额奖学金。",fullScholarship:"全额奖学金",excellent:"优秀毕业生",
    experienceLabel:"职业经历",experienceHeading:"教学 <em>与实践</em>",experienceLead:"拥有语言教学、学习支持及课堂实践经验。",
    teaching:"语言教育",teachingTitle:"英语教师 / 家教",teachingDesc:"拥有五年以上英语教学与辅导经验，工作内容包括课程准备、语言知识讲解、学习支持，以及根据学生需求调整课堂活动。",
    experienceEdit:"发布前请补充任职机构、时间、授课级别及具体成果。",additionalTeaching:"其他教学方向",chineseTitle:"中文教学",chineseDesc:"正在发展的职业方向，具备HSK六级中文能力。可在此补充中文教学岗位、辅导经验或课程设计项目。",
    researchLabel:"研究与学术",researchHeading:"关于身份、<br><em>自由与真实性的思考。</em>",mastersThesis:"硕士学位论文",
    thesisTitle:"刘光武作品中的存在主义问题研究：革新前越南语境下的个体身份与真实性",
    thesisDesc:"论文主要研究刘光武戏剧作品中的存在主义问题，探讨革新前越南语境下的个体身份、真实性、异化、自由、选择与社会角色。",
    topic1:"越南文学",topic2:"存在主义",topic3:"身份与真实性",topic4:"戏剧研究",researchFootnote:"可根据实际情况补充学术论文、会议报告、研究项目或学位论文摘要。",
    skillsLabel:"工具与能力",skillsHeading:"多语言 <em>能力组合</em>",languagesLabel:"语言能力",native:"母语",proficient:"专业使用",advanced:"具有较强基础",
    languageNote:"请根据目前的实际水平及证书调整语言能力描述。",areasLabel:"专业领域",skill1:"语言教学",skill2:"课程设计",skill3:"课堂管理",skill4:"学习评估",skill5:"文学分析",skill6:"学术研究",skill7:"数字教学工具",skill8:"跨文化交流",
    contactLabel:"欢迎联系",contactHeading:"期待有意义的<br><em>学术交流。</em>",contactDesc:"欢迎就学术合作、教学机会或专业交流与我联系。",
    downloadCV:"下载简历",contactEdit:"发布前请在 script.js 中替换示例邮箱及链接。",footerText:"个人学术主页 · 用心制作",backTop:"返回顶部 ↑"
  },
  ru: {
    navAbout:"Обо мне",navEducation:"Образование",navExperience:"Опыт",navResearch:"Исследования",navSkills:"Навыки",navContact:"Контакты",
    heroEyebrow:"АКАДЕМИЧЕСКОЕ И ПРОФЕССИОНАЛЬНОЕ ПОРТФОЛИО",heroTitle:"Thái Ngọc<br><em>Trâm</em>",heroRole:"Преподавание · Лингвистика · Литература",
    heroIntro:"Преподаватель с академической подготовкой в области лингвистики, китайского языка и литературы, а также сравнительного литературоведения. Интересуюсь языками, литературой, образованием и межкультурным взаимодействием.",
    explore:"Посмотреть профиль",getInTouch:"Связаться",based:"Нахожусь во Вьетнаме",openTo:"Академические и образовательные возможности",photoNote:"Добавьте портрет",captionTop:"ЯЗЫК · КУЛЬТУРА · ОБРАЗОВАНИЕ",noteText:"Любознательность<br>на стыке языков и культур.",
    aboutLabel:"КОРОТКО ОБО МНЕ",aboutHeading:"Путь, сформированный<br><em>языками и литературой.</em>",
    aboutP1:"Мой академический путь связан с разными языками, образовательными средами и литературными традициями. У меня лингвистическое образование и степень магистра в области китайского языка и литературы.",
    aboutP2:"Мои интересы включают преподавание языков, литературоведение, сравнительный подход и способы выражения идентичности и подлинности в литературе.",
    educationLabel:"ОБРАЗОВАНИЕ",educationHeading:"Образование <em>и достижения</em>",postgraduate:"МАГИСТРАТУРА",
    mastersTitle:"Магистр китайского языка и литературы",mastersDesc:"Окончила трёхлетнюю магистерскую программу на английском языке при полной стипендии Правительства Китая. Завершила обучение с высокими академическими результатами и защитила исследование экзистенциальных проблем, индивидуальной идентичности и подлинности в произведениях Лю Куанг Ву.",
    undergraduate:"БАКАЛАВРИАТ",undergradDate:"2014 — 2019",bachelorTitle:"Бакалавр лингвистики",bachelorDesc:"Окончила университет с отличием, обучаясь по полной стипендии.",fullScholarship:"Полная стипендия",excellent:"Диплом с отличием",
    experienceLabel:"ПРОФЕССИОНАЛЬНЫЙ ПУТЬ",experienceHeading:"Преподавание <em>и практика</em>",experienceLead:"Опыт преподавания языков, поддержки учащихся и организации учебного процесса.",
    teaching:"ЯЗЫКОВОЕ ОБРАЗОВАНИЕ",teachingTitle:"Преподаватель / репетитор английского языка",teachingDesc:"Более пяти лет опыта преподавания английского языка и индивидуальных занятий. В обязанности входили подготовка уроков, объяснение языковых тем, поддержка учащихся и адаптация занятий к их потребностям.",
    experienceEdit:"Перед публикацией добавьте названия организаций, даты, уровни преподавания и конкретные результаты.",additionalTeaching:"ДОПОЛНИТЕЛЬНОЕ НАПРАВЛЕНИЕ",chineseTitle:"Преподавание китайского языка",chineseDesc:"Развивающееся профессиональное направление, подкреплённое высоким уровнем владения китайским языком (HSK 6). Здесь можно добавить опыт преподавания, репетиторства или разработки курсов.",
    researchLabel:"ИССЛЕДОВАНИЯ И НАУКА",researchHeading:"Вопросы идентичности,<br><em>свободы и подлинности.</em>",mastersThesis:"МАГИСТЕРСКАЯ ДИССЕРТАЦИЯ",
    thesisTitle:"Исследование экзистенциальных проблем в произведениях Лю Куанг Ву: индивидуальная идентичность и подлинность в контексте Вьетнама до реформ",
    thesisDesc:"В диссертации рассматриваются экзистенциальные проблемы в произведениях Лю Куанг Ву, прежде всего в драматургии, с акцентом на индивидуальную идентичность, подлинность, отчуждение, свободу, выбор и социальные роли во Вьетнаме до реформ.",
    topic1:"Вьетнамская литература",topic2:"Экзистенциализм",topic3:"Идентичность и подлинность",topic4:"Драматургия",researchFootnote:"При наличии добавьте публикации, доклады на конференциях, исследовательские проекты или аннотацию диссертации.",
    skillsLabel:"КОМПЕТЕНЦИИ",skillsHeading:"Многоязычный <em>набор навыков</em>",languagesLabel:"ЯЗЫКИ",native:"Родной",proficient:"Профессиональное использование",advanced:"Продвинутая база",
    languageNote:"Уточните описания уровня в соответствии с текущими знаниями и сертификатами.",areasLabel:"ПРОФЕССИОНАЛЬНЫЕ ОБЛАСТИ",skill1:"Преподавание языков",skill2:"Планирование уроков",skill3:"Управление классом",skill4:"Оценивание учащихся",skill5:"Литературный анализ",skill6:"Академические исследования",skill7:"Цифровые инструменты обучения",skill8:"Межкультурная коммуникация",
    contactLabel:"БУДЕМ НА СВЯЗИ",contactHeading:"Открыта к содержательному<br><em>академическому диалогу.</em>",contactDesc:"Буду рада общению по вопросам академического сотрудничества, преподавания и профессионального взаимодействия.",
    downloadCV:"Скачать CV",contactEdit:"Перед публикацией замените пример адреса электронной почты и ссылки в script.js.",footerText:"Личное академическое портфолио · Создано с заботой",backTop:"Наверх ↑"
  }
};

function setLanguage(language) {
  const dict = translations[language] || translations.en;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dict[key] !== undefined) element.innerHTML = dict[key];
  });
  document.title = language === "vi" ? "Thái Ngọc Trâm | Hồ sơ học thuật"
    : language === "zh" ? "Thái Ngọc Trâm | 学术主页"
    : language === "ru" ? "Thái Ngọc Trâm | Академическое портфолио"
    : "Thái Ngọc Trâm | Academic Portfolio";
  localStorage.setItem("portfolio-language", language);
}

const languageSelect = document.getElementById("languageSelect");
const savedLanguage = localStorage.getItem("portfolio-language") || "en";
languageSelect.value = savedLanguage;
languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));
setLanguage(savedLanguage);

document.getElementById("year").textContent = new Date().getFullYear();
const emailLink = document.getElementById("emailLink");
emailLink.href = PROFILE.email ? `mailto:${PROFILE.email}` : "#";
emailLink.textContent = PROFILE.email || "Add your email";
const linkedinLink = document.getElementById("linkedinLink");
linkedinLink.href = PROFILE.linkedin || "#";
linkedinLink.hidden = !PROFILE.linkedin;
const cvLink = document.getElementById("cvLink");
cvLink.href = PROFILE.cv || "#";
cvLink.hidden = !PROFILE.cv;
