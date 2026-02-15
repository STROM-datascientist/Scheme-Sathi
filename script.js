// --- Carousel Logic ---
let slideIndex = 1;
let slideInterval;

function initCarousel() {
    if (document.querySelector(".carousel-container")) {
        showSlides(slideIndex);
        startAutoSlide();
    }
}

// Next/previous controls
function plusSlides(n) {
    showSlides(slideIndex += n);
    resetAutoSlide();
}

// Thumbnail image controls
function currentSlide(n) {
    showSlides(slideIndex = n);
    resetAutoSlide();
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("carousel-slide");
    let dots = document.getElementsByClassName("dot");

    if (!slides.length) return; // Exit if no carousel

    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        slides[i].classList.remove("active");
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    slides[slideIndex - 1].style.display = "block";
    slides[slideIndex - 1].classList.add("active");
    dots[slideIndex - 1].className += " active";
}

function startAutoSlide() {
    slideInterval = setInterval(function () {
        plusSlides(1);
    }, 3500); // Change image every 3.5 seconds
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// --- Translation Logic ---
// --- Translation Logic ---
const supportedLanguages = ['en', 'hi', 'mr', 'ta', 'te', 'kn', 'gu'];
let currentLanguage = 'en';

const translations = {
    'en': {
        "nav_home": "Home",
        "nav_schemes": "Schemes",
        "nav_categories": "Categories",
        "nav_about": "About Us",
        "nav_how_it_works": "How It Works",
        "nav_contact": "Contact",
        "nav_help": "Help & Support",
        "nav_digilocker": "🔐 DigiLocker",
        "cat_title": "Explore by Category",
        "cat_student": "Student Schemes",
        "cat_farmer": "Farmer Schemes",
        "cat_women": "Women Welfare",
        "cat_senior": "Senior Citizen",
        "cat_startup": "Startup & Business",
        "schemes_title": "Popular Schemes",
        "all_schemes_title": "All Government Schemes",
        "schemes_by_category_title": "Schemes for",
        "scheme_1_name": "Pradhan Mantri Jan Dhan Yojana",
        "scheme_1_desc": "A financial inclusion program providing banking services to all Indian citizens.",
        "scheme_2_name": "Mahatma Gandhi National Rural Employment Guarantee Act",
        "scheme_2_desc": "Provides 100 days of guaranteed wage employment to rural households.",
        "scheme_3_name": "Beti Bachao Beti Padhao",
        "scheme_3_desc": "A campaign to address the declining child sex ratio and promote education for girls.",
        "btn_view": "View Simple Explanation",
        "btn_view_details": "View Details",
        "btn_apply": "Apply on Official Website",
        "ai_title": "AI-Powered Simple Explanation",
        "ai_bullet_1": "This scheme aims to provide financial services to unbanked citizens.",
        "ai_bullet_2": "Eligibility includes Indian residents without a bank account.",
        "ai_bullet_3": "Benefits include zero-balance savings account, RuPay debit card, and accident insurance.",
        "ai_bullet_4": "Application can be done at any bank branch or through online portals.",
        "disclaimer": "This explanation is for guidance only. Final eligibility depends on official government verification.",
        "how_title": "How It Works",
        "step_1_title": "Search or Select a Scheme",
        "step_1_desc": "Use the search bar or browse categories to find relevant schemes.",
        "step_2_title": "AI Simplifies the Information",
        "step_2_desc": "Get clear, easy-to-understand explanations powered by AI.",
        "step_3_title": "Redirect to Official Portal",
        "step_3_desc": "Apply directly on verified government websites.",
        "footer_desc": "A public-impact website to help Indian citizens understand government schemes.",
        "footer_hackathon": "Hackathon Project",
        "footer_privacy": "Privacy",
        "footer_disclaimer": "Disclaimer",
        "footer_gov_sources": "Government Sources",
        "footer_note": "This platform does not represent any government authority.",
        "btn_view_more": "View All Schemes",
        "scheme_4_name": "PM Kisan Samman Nidhi",
        "scheme_4_desc": "Financial support to farmer families.",
        "scheme_5_name": "PM Scholarship Scheme",
        "scheme_5_desc": "Scholarship for students.",
        "about_title": "About Us",
        "about_intro_title": "Who We Are",
        "about_intro_desc": "SchemeSathi is a dedicated platform designed to help Indian citizens discover and understand government schemes easily. We serve as a one-stop solution for Students, Farmers, Women, Senior Citizens, and Entrepreneurs to find relevant financial aid and welfare programs.",
        "feat_category_title": "Category-Based Listing",
        "feat_category_desc": "Easily browse schemes tailored for specific groups like Farmers, Students, and more.",
        "feat_search_title": "Smart Search & Filter",
        "feat_search_desc": "Find exactly what you need with our advanced filtering and real-time search.",
        "feat_link_title": "Direct Access",
        "feat_link_desc": "We provide direct links to official government application portals.",
        "disclaimer_title": "⚠️ Disclaimer",
        "disclaimer_desc": "This website is an information platform only. It does not collect personal data or represent any government authority. All scheme information is sourced from public government domains.",
        "nav_login": "Login",
        "login_title": "User Login",
        "lbl_username": "Username / Email / Mobile",
        "lbl_password": "Password",
        "lbl_remember": "Remember Me",
        "link_forgot_pw": "Forgot Password?",
        "btn_login": "Login",
        "txt_no_account": "Don't have an account?",
        "link_register": "Register Here",
        "msg_login_success": "Login Successful! Redirecting...",
        "sch_pmss_name": "PM Scholarship Scheme",
        "sch_pmss_desc": "Financial help for higher studies for wards of ex-servicemen/police.",
        "sch_nmms_name": "National Means-cum-Merit Scholarship",
        "sch_nmms_desc": "For meritorious students of economically weaker sections.",
        "sch_postmatric_name": "Post Matric Scholarship",
        "sch_postmatric_desc": "Financial assistance for SC/ST/OBC students.",
        "sch_pragati_name": "AICTE Pragati Scholarship",
        "sch_pragati_desc": "Scholarship for girl students in technical education.",
        "sch_vidya_name": "Vidya Lakshmi Portal",
        "sch_vidya_desc": "Education loan support and information.",
        "sch_pmkisan_name": "PM-KISAN Yojana",
        "sch_pmkisan_desc": "₹6000 yearly income support for farmers.",
        "sch_pmfby_name": "Pradhan Mantri Fasal Bima Yojana",
        "sch_pmfby_desc": "Crop insurance support against loss/damage.",
        "sch_soil_name": "Soil Health Card Scheme",
        "sch_soil_desc": "Soil quality testing and recommendations.",
        "sch_pmksy_name": "PM Krishi Sinchai Yojana",
        "sch_pmksy_desc": "Irrigation support and water efficiency.",
        "sch_kcc_name": "Kisan Credit Card (KCC)",
        "sch_kcc_desc": "Low-interest loans for cultivation needs.",
        "sch_bbbp_name": "Beti Bachao Beti Padhao",
        "sch_bbbp_desc": "Girl child education and safety campaign.",
        "sch_ujjwala_name": "Pradhan Mantri Ujjwala Yojana",
        "sch_ujjwala_desc": "Free LPG connections for women in BPL households.",
        "sch_msk_name": "Mahila Shakti Kendra",
        "sch_msk_desc": "Women empowerment through community participation.",
        "sch_ssy_name": "Sukanya Samriddhi Yojana",
        "sch_ssy_desc": "Small savings scheme for girl child.",
        "sch_standup_w_name": "Stand-Up India (Women)",
        "sch_standup_w_desc": "Business loans for women entrepreneurs.",
        "sch_pmvvy_name": "Pradhan Mantri Vaya Vandana Yojana",
        "sch_pmvvy_desc": "Pension scheme for senior citizens aged 60+.",
        "sch_scss_name": "Senior Citizen Savings Scheme",
        "sch_scss_desc": "High-interest savings scheme for seniors.",
        "sch_apy_name": "Atal Pension Yojana",
        "sch_apy_desc": "Retirement pension for unorganized sector.",
        "sch_rvy_name": "Rashtriya Vayoshri Yojana",
        "sch_rvy_desc": "Assistive devices for BPL senior citizens.",
        "sch_nsap_name": "National Social Assistance Programme",
        "sch_nsap_desc": "Old age pension and welfare programme.",
        "sch_startup_name": "Startup India Scheme",
        "sch_startup_desc": "Startup support and tax benefits.",
        "sch_mudra_name": "Pradhan Mantri Mudra Yojana",
        "sch_mudra_desc": "Small business loans up to 10 lakh.",
        "sch_standup_name": "Stand-Up India (SC/ST/Women)",
        "sch_standup_name_desc": "Loan support for greenfield enterprises.",
        "sch_pmegp_name": "PMEGP",
        "sch_pmegp_desc": "Self-employment generation programme.",
        "sch_makein_name": "Make in India",
        "sch_makein_desc": "Manufacturing promotion initiative.",
        "how_title_new": "How to Apply?",
        "step_1_title_new": "1. Search & Check",
        "step_1_desc_new": "Find the right scheme and check your eligibility instantly.",
        "step_2_title_new": "2. Prepare Documents",
        "step_2_desc_new": "Gather necessary documents like Aadhaar, Income Certificate, etc.",
        "step_3_title_new": "3. Apply Online",
        "step_3_desc_new": "Click the link to apply directly on the official portal.",
        "help_title": "Help & Support",
        "help_subtitle": "Choose the following option to get support from our team.",
        "help_phone": "Phone Support",
        "help_email": "Email Support",
        "help_faq": "Frequently Asked Questions",
        "help_faq_desc": "Find answers to common questions",
        "help_feedback": "Send Feedback",
        "help_feedback_desc": "Share your suggestions",
        "help_chat": "Live Chat",
        "help_chat_desc": "Chat with our support executive",

        // Missing Footer Keys
        "footer_quick_links": "Quick Links",
        "footer_imp_links": "Important Links",
        "footer_terms": "Terms & Conditions",
        "footer_official": "Official Government Sources",
        "footer_contact": "Contact & Support",
        "footer_email": "Email:",
        "footer_help_btn": "Visit Help Center",
        "footer_disclaimer_text": "Disclaimer: This is not an official government website. Information is for guidance only.",
        "footer_copyright": "SchemeSathi. Developed by students of Parul University.",

        // Missing Login Keys
        "ph_username": "Enter your ID",
        "ph_password": "Enter your password",

        // Categories Page
        "cat_title": "Explore by Category",
        "cat_student": "Student Schemes",
        "cat_farmer": "Farmer Schemes",
        "cat_women": "Women Welfare",
        "cat_senior": "Senior Citizen",
        "cat_startup": "Startup & Business",

        // Schemes Page
        "all_schemes_title": "All Government Schemes",
        "filter_title": "Filter Schemes",
        "lbl_category": "Category",
        "lbl_benefit": "Benefit Type",
        "lbl_gender": "Gender",
        "lbl_age_group": "Age Group",
        "opt_all_cat": "All Categories",
        "opt_all_ben": "All Benefits",
        "opt_ben_scholarship": "Scholarship",
        "opt_ben_pension": "Pension",
        "opt_ben_loan": "Loan",
        "opt_ben_insurance": "Insurance",
        "opt_ben_savings": "Savings",
        "opt_all_gen": "All",
        "opt_male": "Male",
        "opt_female": "Female",
        "opt_all_age": "All Ages",
        "opt_age_student": "Student (< 25)",
        "opt_age_adult": "Adult (25-60)",
        "opt_age_senior": "Senior (60+)",
        "btn_search": "Search",
        "btn_clear_filters": "Clear Filters",
        "ph_search_schemes": "Search schemes...",

        // Titles
        "title_farmer_schemes": "🌾 Farmer Government Schemes",
        "title_student_schemes": "🎓 Student Government Schemes",
        "title_women_schemes": "👩 Women Welfare Government Schemes",
        "title_senior_schemes": "👴 Senior Citizen Government Schemes",
        "title_startup_schemes": "🚀 Startup & Business Government Schemes",

        // Breadcrumbs
        "bc_farmer": "Farmer Schemes",
        "bc_student": "Student Schemes",
        "bc_women": "Women Welfare Schemes",
        "bc_senior": "Senior Citizen Schemes",
        "bc_startup": "Startup & Business Schemes",

        // About Us Content
        "about_p1": "We are a group of students from Parul University, united by a common goal: to bridge the gap between government schemes and the citizens who need them most.",
        "about_p2": "We realized that many people miss out on valuable benefits simply because of a lack of awareness or the complex official language used in government documents.",
        "about_p3": "Please note that we are not affiliated with any government authority.",
        "about_tagline": "Built by students, for citizens.",
        "team_title": "Meet Our Team",
        "team_subtitle": "Student-led project developed with teamwork and collaboration.",
        "team_role_leader": "Team Leader & Idea",
        "team_role_dev": "Developer",
        "team_role_res": "Researcher",
        "team_role_tester": "Tester",

        // Home Page - Verification
        "ver_title": "Verification Process Before Login",
        "ver_desc": "To ensure security and authenticity, all users must complete this verification process.",
        "ver_step1_title": "1. Login",
        "ver_step1_desc": "Initiate login securely.",
        "ver_step2_title": "2. Mobile Linked",
        "ver_step2_desc": "Verify mobile link with docs.",
        "ver_step3_title": "3. OTP Verification",
        "ver_step3_desc": "Confirm via One-Time Password.",
        "ver_step4_title": "4. Email Match",
        "ver_step4_desc": "Match email with official records.",
        "ver_step5_title": "5. E-KYC Check",
        "ver_step5_desc": "Complete Electronic KYC.",
        "ver_step6_title": "6. Completion",
        "ver_step6_desc": "All steps successful.",
        "ver_step7_title": "7. Result",
        "ver_step7_desc": "Receive eligibility status.",
        "ver_note_1": "Note: Verification time may vary. Results are not always instant.",
        "ver_note_2": "This platform only guides the process. Final verification is handled by official authorities.",

        // Home Page - Eligibility
        "elig_title": "Eligibility Overview",
        "elig_who_title": "Who Is Eligible",
        "elig_who_1": "Indian citizens meeting scheme-specific criteria.",
        "elig_who_2": "Users whose age, income, category, or gender match scheme requirements.",
        "elig_who_3": "Applicants with valid documents (Aadhaar, PAN, ration card, etc.).",
        "elig_who_4": "Mobile number linked with official documents.",
        "elig_not_title": "Who Is Not Eligible",
        "elig_not_1": "Users who do not meet age, income, or category conditions.",
        "elig_not_2": "Applicants with incomplete or invalid documents.",
        "elig_not_3": "Users already benefiting from similar schemes (where applicable).",
        "elig_not_4": "Non-Indian citizens or temporary residents.",
        "elig_note": "Note: Eligibility varies by scheme. This is general guidance.",

        // Home Page - Do's & Don'ts
        "dos_title": "Do's & Don'ts",
        "dos_desc": "Follow these guidelines for a safe and successful application.",
        "dos_card_title": "Do's",
        "dos_1": "Do check eligibility criteria before applying.",
        "dos_2": "Do keep your Aadhaar and PAN updated.",
        "dos_3": "Do link your mobile number with official docs.",
        "dos_4": "Do apply only through official government portals.",
        "dos_5": "Do verify details from trusted sources.",
        "donts_card_title": "Don'ts",
        "donts_1": "Don't share OTPs or passwords with anyone.",
        "donts_2": "Don't apply using fake information.",
        "donts_3": "Don't pay money to middlemen or agents.",
        "donts_4": "Don't rely on unverified websites.",
        "donts_5": "Don't apply multiple times unnecessarily.",
        "dos_disclaimer": "Disclaimer: This is general guidance. Rules may vary by scheme.",

        // Home Page - Why Use
        "why_title": "Why Use SchemeSathi?",
        "why_1_title": "Verified Sources",
        "why_1_desc": "All information is directly sourced from official government portals.",
        "why_2_title": "No Data Collection",
        "why_2_desc": "We do not store your personal data. Your privacy is our priority.",
        "why_3_title": "100% Free",
        "why_3_desc": "Access all information without any hidden charges or logins."
    },
    'hi': {
        "nav_home": "होम",
        "nav_schemes": "योजनाएं",
        "nav_categories": "श्रेणियाँ",
        "nav_about": "हमारे बारे में",
        "nav_how_it_works": "यह कैसे काम करता है",
        "nav_contact": "संपर्क",
        "nav_help": "सहायता और समर्थन",
        "nav_login": "लॉगिन",
        "nav_digilocker": "🔐 डिजिलॉकर",

        // Placeholders for Hindi (using English/Partial Hindi where known)
        "footer_desc": "नागरिकों को सरकारी योजनाओं को आसानी से समझने में मदद करने के लिए एक छात्र-नेतृत्व वाला मंच।",
        "footer_quick_links": "त्वरित लिंक",
        "footer_imp_links": "महत्वपूर्ण लिंक",
        "footer_privacy": "गोपनीयता नीति",
        "footer_disclaimer": "अस्वीकरण",
        "footer_terms": "नियम और शर्तें",
        "footer_official": "आधिकारिक सरकारी स्रोत",
        "footer_contact": "संपर्क और सहायता",
        "footer_email": "ईमेल:",
        "footer_help_btn": "सहायता केंद्र पर जाएं",
        "footer_disclaimer_text": "अस्वीकरण: यह आधिकारिक सरकारी वेबसाइट नहीं है। जानकारी केवल मार्गदर्शन के लिए है।",
        "footer_copyright": "SchemeSathi. पारुल विश्वविद्यालय के छात्रों द्वारा विकसित।",

        // About Us
        "about_title": "हमारे बारे में",
        "about_intro_title": "हम कौन हैं",
        "about_p1": "हम पारुल विश्वविद्यालय के छात्रों का एक समूह हैं।",
        "about_p2": "हमारा उद्देश्य सरकारी योजनाओं और नागरिकों के बीच की खाई को पाटना है।",
        "about_p3": "कृपया ध्यान दें कि हम किसी भी सरकारी प्राधिकरण से संबद्ध नहीं हैं।",
        "about_tagline": "छात्रों द्वारा निर्मित, नागरिकों के लिए।",
        "feat_category_title": "श्रेणी-आधारित सूची",
        "feat_category_desc": "किसानों, छात्रों आदि जैसे विशिष्ट समूहों के लिए योजनाएं ब्राउज़ करें।",
        "feat_search_title": "स्मार्ट खोज और फ़िल्टर",
        "feat_search_desc": "उन्नत फ़िल्टरिंग और रीयल-टाइम खोज के साथ वही खोजें जो आपको चाहिए।",
        "feat_link_title": "सीधी पहुँच",
        "feat_link_desc": "हम आधिकारिक सरकारी आवेदन पोर्टलों के लिए सीधे लिंक प्रदान करते हैं।",
        "team_title": "हमारी टीम से मिलें",
        "team_subtitle": "टीम वर्क और सहयोग के साथ विकसित किया गया छात्र-नेतृत्व वाला प्रोजेक्ट।",
        "team_role_leader": "टीम लीडर और विचार",
        "team_role_dev": "डेवलपर",
        "team_role_res": "शोधकर्ता",
        "team_role_tester": "टेस्टर",
        "disclaimer_title": "⚠️ अस्वीकरण",
        "disclaimer_desc": "यह वेबसाइट केवल एक सूचना मंच है।",

        // Login
        "login_title": "उपयोगकर्ता लॉगिन",
        "lbl_username": "उपयोगकर्ता नाम / ईमेल / मोबाइल",
        "lbl_password": "पासवर्ड",
        "ph_username": "अपनी आईडी दर्ज करें",
        "ph_password": "अपना पासवर्ड दर्ज करें",
        "lbl_remember": "मुझे याद रखें",
        "link_forgot_pw": "पासवर्ड भूल गए?",
        "btn_login": "लॉगिन",
        "txt_no_account": "खाता नहीं है?",
        "link_register": "यहाँ रजिस्टर करें",

        // Categories
        "cat_title": "श्रेणी के अनुसार खोजें",
        "cat_student": "छात्र योजनाएं",
        "cat_farmer": "किसान योजनाएं",
        "cat_women": "महिला कल्याण",
        "cat_senior": "वरिष्ठ नागरिक",
        "cat_startup": "स्टार्टअप और व्यवसाय",

        // Schemes Page
        "all_schemes_title": "सभी सरकारी योजनाएं",
        "filter_title": "योजनाएं फ़िल्टर करें",
        "lbl_category": "श्रेणी",
        "lbl_benefit": "लाभ प्रकार",
        "lbl_gender": "लिंग",
        "lbl_age_group": "आयु समूह",
        "opt_all_cat": "सभी श्रेणियां",
        "opt_all_ben": "सभी लाभ",
        "opt_all_gen": "सभी",
        "opt_all_age": "सभी आयु",
        "btn_search": "खोजें",
        "btn_clear_filters": "फ़िल्टर साफ़ करें",
        "ph_search_schemes": "योजनाएं खोजें...",

        // Titles
        "title_farmer_schemes": "🌾 किसान सरकारी योजनाएं",
        "title_student_schemes": "🎓 छात्र सरकारी योजनाएं",
        "title_women_schemes": "👩 महिला कल्याण सरकारी योजनाएं",
        "title_senior_schemes": "👴 वरिष्ठ नागरिक सरकारी योजनाएं",
        "title_startup_schemes": "🚀 स्टार्टअप और व्यवसाय सरकारी योजनाएं",

        // Breadcrumbs
        "bc_farmer": "किसान योजनाएं",
        "bc_student": "छात्र योजनाएं",
        "bc_women": "महिला कल्याण योजनाएं",
        "bc_senior": "वरिष्ठ नागरिक योजनाएं",
        "bc_startup": "स्टार्टअप और व्यवसाय योजनाएं",
        "cat_title": "श्रेणी के अनुसार खोजें",
        "cat_student": "छात्र योजनाएं",
        "cat_farmer": "किसान योजनाएं",
        "cat_women": "महिला कल्याण",
        "cat_senior": "वरिष्ठ नागरिक",
        "cat_startup": "स्टार्टअप और व्यवसाय",
        "schemes_title": "लोकप्रिय योजनाएं",
        "all_schemes_title": "सभी सरकारी योजनाएं",
        "schemes_by_category_title": "योजनाएं -",
        "scheme_1_name": "प्रधानमंत्री जन धन योजना",
        "scheme_1_desc": "सभी भारतीय नागरिकों को बैंकिंग सेवाएं प्रदान करने वाला एक वित्तीय समावेशन कार्यक्रम।",
        "scheme_2_name": "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम",
        "scheme_2_desc": "ग्रामीण परिवारों को 100 दिनों का गारंटीकृत मजदूरी रोजगार प्रदान करता है।",
        "scheme_3_name": "बेटी बचाओ बेटी पढ़ाओ",
        "scheme_3_desc": "गिरते बाल लिंगानुपात को संबोधित करने और लड़कियों की शिक्षा को बढ़ावा देने के लिए एक अभियान।",
        "scheme_4_name": "पीएम-किसान सम्मान निधि",
        "scheme_4_desc": "किसान परिवारों को वित्तीय सहायता।",
        "scheme_5_name": "पीएम छात्रवृत्ति योजना",
        "scheme_5_desc": "छात्रों के लिए छात्रवृत्ति।",
        "btn_view": "सरल विवरण देखें",
        "btn_view_details": "विवरण देखें",
        "btn_apply": "आधिकारिक वेबसाइट पर आवेदन करें",
        "ai_title": "AI-आधारित सरल विवरण",
        "ai_bullet_1": "इस योजना का उद्देश्य उन नागरिकों को वित्तीय सेवाएं प्रदान करना है जिनके पास बैंक खाता नहीं है।",
        "ai_bullet_2": "पात्रता में वे भारतीय निवासी शामिल हैं जिनके पास बैंक खाता नहीं है।",
        "ai_bullet_3": "लाभों में शून्य-शेष बचत खाता, रुपे डेबिट कार्ड और दुर्घटना बीमा शामिल हैं।",
        "ai_bullet_4": "आवेदन किसी भी बैंक शाखा में या ऑनलाइन पोर्टल के माध्यम से किया जा सकता है।",
        "disclaimer": "यह विवरण केवल मार्गदर्शन के लिए है। अंतिम पात्रता आधिकारिक सरकारी सत्यापन पर निर्भर करती है।",
        "how_title": "यह कैसे काम करता है",
        "step_1_title": "योजना खोजें या चुनें",
        "step_1_desc": "प्रासंगिक योजनाएं खोजने के लिए खोज पट्टी या श्रेणियों का उपयोग करें।",
        "step_2_title": "दस्तावेज़ तैयार करें",
        "step_2_desc": "आवश्यक दस्तावेज़ जैसे आधार, आय प्रमाण पत्र आदि एकत्र करें।",
        "step_3_title": "आधिकारिक पोर्टल पर जाएं",
        "step_3_desc": "सत्यापित सरकारी वेबसाइटों पर सीधे आवेदन करें।",
        "footer_desc": "भारतीय नागरिकों को सरकारी योजनाओं को समझने में मदद करने वाली एक सार्वजनिक प्रभाव वाली वेबसाइट।",
        "footer_hackathon": "हैकाथॉन परियोजना",
        "footer_privacy": "गोपनीयता",
        "footer_disclaimer": "अस्वीकरण",
        "footer_gov_sources": "सरकारी स्रोत",
        "footer_note": "यह मंच किसी भी सरकारी प्राधिकरण का प्रतिनिधित्व नहीं करता है।",
        "btn_view_more": "सभी योजनाएं देखें",
        "about_title": "हमारे बारे में",
        "about_intro_title": "हम कौन हैं",
        "about_intro_desc": "स्कीमसाथी एक समर्पित मंच है जिसे भारतीय नागरिकों को सरकारी योजनाओं को आसानी से खोजने और समझने में मदद करने के लिए डिज़ाइन किया गया है। हम छात्रों, किसानों, महिलाओं, वरिष्ठ नागरिकों और उद्यमियों के लिए प्रासंगिक वित्तीय सहायता और कल्याण कार्यक्रमों को खोजने के लिए एक वन-स्टॉप समाधान के रूप में सेवा प्रदान करते हैं।",
        "feat_category_title": "श्रेणी-आधारित सूची",
        "feat_category_desc": "किसानों, छात्रों और अन्य जैसे विशिष्ट समूहों के लिए तैयार की गई योजनाओं को आसानी से ब्राउज़ करें।",
        "feat_search_title": "स्मार्ट खोज और फ़िल्टर",
        "feat_search_desc": "हमारे उन्नत फ़िल्टरिंग और वास्तविक समय की खोज के साथ वही खोजें जिसकी आपको आवश्यकता है।",
        "feat_link_title": "सीधी पहुंच",
        "feat_link_desc": "हम आधिकारिक सरकारी आवेदन पोर्टलों के लिए सीधे लिंक प्रदान करते हैं।",
        "disclaimer_title": "⚠️ अस्वीकरण",
        "disclaimer_desc": "यह वेबसाइट केवल एक सूचना मंच है। यह व्यक्तिगत डेटा एकत्र नहीं करता है या किसी भी सरकारी प्राधिकरण का प्रतिनिधित्व नहीं करता है। सभी योजना जानकारी सार्वजनिक सरकारी डोमेन से ली गई है।",
        "login_title": "उपयोगकर्ता लॉगिन",
        "lbl_username": "उपयोगकर्ता नाम / ईमेल / मोबाइल",
        "lbl_password": "पासवर्ड",
        "lbl_remember": "मुझे याद रखें",
        "link_forgot_pw": "पासवर्ड भूल गए?",
        "btn_login": "लॉगिन",
        "txt_no_account": "खाता नहीं है?",
        "link_register": "यहाँ पंजीकरण करें",
        "msg_login_success": "लॉगिन सफल! पुनर्निर्देशित किया जा रहा है...",
        "sch_pmss_name": "पीएम छात्रवृत्ति योजना",
        "sch_pmss_desc": "पूर्व सैनिकों/पुलिस के बच्चों के लिए उच्च शिक्षा हेतु वित्तीय सहायता।",
        "sch_nmms_name": "राष्ट्रीय साधन-सह-मेरिट छात्रवृत्ति",
        "sch_nmms_desc": "आर्थिक रूप से कमजोर वर्गों के मेधावी छात्रों के लिए।",
        "sch_postmatric_name": "पोस्ट मैट्रिक छात्रवृत्ति",
        "sch_postmatric_desc": "SC/ST/OBC छात्रों के लिए वित्तीय सहायता।",
        "sch_pragati_name": "AICTE प्रगति छात्रवृत्ति",
        "sch_pragati_desc": "तकनीकी शिक्षा में छात्राओं के लिए छात्रवृत्ति।",
        "sch_vidya_name": "विद्या लक्ष्मी पोर्टल",
        "sch_vidya_desc": "शिक्षा ऋण सहायता और जानकारी।",
        "sch_pmkisan_name": "पीएम-किसान योजना",
        "sch_pmkisan_desc": "किसानों के लिए वार्षिक ₹6000 की आय सहायता।",
        "sch_pmfby_name": "प्रधानमंत्री फसल बीमा योजना",
        "sch_pmfby_desc": "नुकसान/क्षति के खिलाफ फसल बीमा सहायता।",
        "sch_soil_name": "मृदा स्वास्थ्य कार्ड योजना",
        "sch_soil_desc": "मृदा गुणवत्ता परीक्षण और सिफारिशें।",
        "sch_pmksy_name": "पीएम कृषि सिंचाई योजना",
        "sch_pmksy_desc": "सिंचाई सहायता और जल दक्षता।",
        "sch_kcc_name": "किसान क्रेडिट कार्ड (KCC)",
        "sch_kcc_desc": "खेती की आवश्यकताओं के लिए कम ब्याज वाले ऋण।",
        "sch_bbbp_name": "बेटी बचाओ बेटी पढ़ाओ",
        "sch_bbbp_desc": "बालिका शिक्षा और सुरक्षा अभियान।",
        "sch_ujjwala_name": "प्रधानमंत्री उज्ज्वला योजना",
        "sch_ujjwala_desc": "BPL परिवारों में महिलाओं के लिए मुफ्त LPG कनेक्शन।",
        "sch_msk_name": "महिला शक्ति केंद्र",
        "sch_msk_desc": "सामुदायिक भागीदारी के माध्यम से महिला सशक्तिकरण।",
        "sch_ssy_name": "सुकन्या समृद्धि योजना",
        "sch_ssy_desc": "बालिका के लिए छोटी बचत योजना।",
        "sch_standup_w_name": "स्टैंड-अप इंडिया (महिला)",
        "sch_standup_w_desc": "महिला उद्यमियों के लिए व्यवसाय ऋण।",
        "sch_pmvvy_name": "प्रधानमंत्री वय वंदना योजना",
        "sch_pmvvy_desc": "60+ आयु के वरिष्ठ नागरिकों के लिए पेंशन योजना।",
        "sch_scss_name": "वरिष्ठ नागरिक बचत योजना",
        "sch_scss_desc": "वरिष्ठों के लिए उच्च ब्याज बचत योजना।",
        "sch_apy_name": "अटल पेंशन योजना",
        "sch_apy_desc": "असंगठित क्षेत्र के लिए सेवानिवृत्ति पेंशन।",
        "sch_rvy_name": "राष्ट्रीय वयोश्री योजना",
        "sch_rvy_desc": "BPL वरिष्ठ नागरिकों के लिए सहायक उपकरण।",
        "sch_nsap_name": "राष्ट्रीय सामाजिक सहायता कार्यक्रम",
        "sch_nsap_desc": "वृद्धावस्था पेंशन और कल्याण कार्यक्रम।",
        "sch_startup_name": "स्टार्टअप इंडिया योजना",
        "sch_startup_desc": "स्टार्टअप समर्थन और कर लाभ।",
        "sch_mudra_name": "प्रधानमंत्री मुद्रा योजना",
        "sch_mudra_desc": "10 लाख तक के लघु व्यवसाय ऋण।",
        "sch_standup_name": "स्टैंड-अप इंडिया (SC/ST/महिला)",
        "sch_standup_name_desc": "ग्रीनफील्ड उद्यमों के लिए ऋण सहायता।",
        "sch_pmegp_name": "PMEGP",
        "sch_pmegp_desc": "स्वरोजगार सृजन कार्यक्रम।",
        "sch_makein_name": "मेक इन इंडिया",
        "sch_makein_desc": "विनिर्माण प्रोत्साहन पहल।",
        "help_title": "सहायता और समर्थन",
        "help_subtitle": "हमारी टीम से समर्थन प्राप्त करने के लिए निम्नलिखित विकल्प चुनें।",
        "help_phone": "फ़ोन समर्थन",
        "help_email": "ईमेल समर्थन",
        "help_faq": "अक्सर पूछे जाने वाले प्रश्न",
        "help_faq_desc": "सामान्य प्रश्नों के उत्तर खोजें",
        "help_feedback": "प्रतिक्रिया भेजें",
        "help_feedback_desc": "अपने सुझाव साझा करें",
        "help_chat": "लाइव चैट",
        "help_chat_desc": "हमारे समर्थन कार्यकारी के साथ चैट करें",

        // Home Page - Verification (Hindi)
        "ver_title": "लॉगिन से पहले सत्यापन प्रक्रिया",
        "ver_desc": "सुरक्षा और प्रमाणिकता सुनिश्चित करने के लिए, सभी उपयोगकर्ताओं को यह सत्यापन प्रक्रिया पूरी करनी होगी।",
        "ver_step1_title": "1. लॉगिन",
        "ver_step1_desc": "सुरक्षित रूप से लॉगिन शुरू करें।",
        "ver_step2_title": "2. मोबाइल लिंक",
        "ver_step2_desc": "दस्तावेजों के साथ मोबाइल लिंक सत्यापित करें।",
        "ver_step3_title": "3. OTP सत्यापन",
        "ver_step3_desc": "वन-टाइम पासवर्ड के माध्यम से पुष्टि करें।",
        "ver_step4_title": "4. ईमेल मिलान",
        "ver_step4_desc": "आधिकारिक रिकॉर्ड के साथ ईमेल का मिलान करें।",
        "ver_step5_title": "5. ई-केवाईसी चेक",
        "ver_step5_desc": "इलेक्ट्रॉनिक केवाईसी पूरा करें।",
        "ver_step6_title": "6. समापन",
        "ver_step6_desc": "सभी चरण सफल।",
        "ver_step7_title": "7. परिणाम",
        "ver_step7_desc": "पात्रता स्थिति प्राप्त करें।",
        "ver_note_1": "नोट: सत्यापन का समय अलग-अलग हो सकता है। परिणाम हमेशा तत्काल नहीं होते हैं।",
        "ver_note_2": "यह मंच केवल प्रक्रिया का मार्गदर्शन करता है। अंतिम सत्यापन आधिकारिक अधिकारियों द्वारा किया जाता है।",

        // Home Page - Eligibility
        "elig_title": "पात्रता अवलोकन",
        "elig_who_title": "कौन पात्र है",
        "elig_who_1": "योजना-विशिष्ट मानदंडों को पूरा करने वाले भारतीय नागरिक।",
        "elig_who_2": "वे उपयोगकर्ता जिनकी आयु, आय, श्रेणी या लिंग योजना की आवश्यकताओं से मेल खाते हैं।",
        "elig_who_3": "वैध दस्तावेजों (आधार, पैन, राशन कार्ड, आदि) वाले आवेदक।",
        "elig_who_4": "आधिकारिक दस्तावेजों से जुड़ा मोबाइल नंबर।",
        "elig_not_title": "कौन पात्र नहीं है",
        "elig_not_1": "वे उपयोगकर्ता जो आयु, आय या श्रेणी की शर्तों को पूरा नहीं करते हैं।",
        "elig_not_2": "अपूर्ण या अमान्य दस्तावेजों वाले आवेदक।",
        "elig_not_3": "समान योजनाओं से पहले से लाभान्वित उपयोगकर्ता (जहां लागू हो)।",
        "elig_not_4": "गैर-भारतीय नागरिक या अस्थायी निवासी।",
        "elig_note": "नोट: पात्रता योजना के अनुसार भिन्न होती है। यह सामान्य मार्गदर्शन है।",

        // Home Page - Do's & Don'ts
        "dos_title": "क्या करें और क्या न करें",
        "dos_desc": "सुरक्षित और सफल आवेदन के लिए इन दिशानिर्देशों का पालन करें।",
        "dos_card_title": "क्या करें",
        "dos_1": "आवेदन करने से पहले पात्रता मानदंड की जांच करें।",
        "dos_2": "अपना आधार और पैन अपडेट रखें।",
        "dos_3": "अपना मोबाइल नंबर आधिकारिक दस्तावेजों से लिंक करें।",
        "dos_4": "केवल आधिकारिक सरकारी पोर्टलों के माध्यम से आवेदन करें।",
        "dos_5": "विश्वसनीय स्रोतों से विवरण सत्यापित करें।",
        "donts_card_title": "क्या न करें",
        "donts_1": "किसी के साथ ओटीपी या पासवर्ड साझा न करें।",
        "donts_2": "फर्जी जानकारी का उपयोग करके आवेदन न करें।",
        "donts_3": "बिचौलियों या एजेंटों को पैसे न दें।",
        "donts_4": "असत्यापित वेबसाइटों पर भरोसा न करें।",
        "donts_5": "अनावश्यक रूप से कई बार आवेदन न करें।",
        "dos_disclaimer": "अस्वीकरण: यह सामान्य मार्गदर्शन है। नियम योजना के अनुसार भिन्न हो सकते हैं।",

        // Home Page - Why Use
        "why_title": "SchemeSathi क्यों उपयोग करें?",
        "why_1_title": "सत्यापित स्रोत",
        "why_1_desc": "सभी जानकारी सीधे आधिकारिक सरकारी पोर्टलों से ली गई है।",
        "why_2_title": "कोई डेटा संग्रह नहीं",
        "why_2_desc": "हम आपका व्यक्तिगत डेटा संग्रहीत नहीं करते हैं। आपकी गोपनीयता हमारी प्राथमिकता है।",
        "why_3_title": "100% मुफ़्त",
        "why_3_desc": "बिना किसी छिपे शुल्क या लॉगिन के सभी जानकारी तक पहुँच प्राप्त करें।"
    },
    'mr': {
        "nav_home": "मुख्यपृष्ठ",
        "nav_schemes": "योजना",
        "nav_categories": "श्रेणी",
        "nav_how_it_works": "हे कसे कार्य करते",
        "nav_contact": "संपर्क",
        "nav_about": "आमच्याबद्दल",
        "nav_login": "लॉग इन",
        "nav_digilocker": "🔐 डिजीलॉકર",
        "cat_title": "श्रेणीनुसार शोधा",
        "cat_student": "विद्यार्थी योजना",
        "cat_farmer": "शेतकरी योजना",
        "cat_women": "महिला कल्याण",
        "cat_senior": "ज्येष्ठ नागरिक",
        "cat_startup": "स्टार्टअप आणि व्यवसाय",
        "schemes_title": "लोकप्रिय योजना",
        "all_schemes_title": "सर्व सरकारी योजना",
        "schemes_by_category_title": "योजना -",
        "scheme_1_name": "प्रधानमंत्री जन धन योजना",
        "scheme_1_desc": "सर्व भारतीय नागरिकांना बँकिंग सेवा प्रदान करणारा आर्थिक समावेश कार्यक्रम.",
        "scheme_2_name": "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी कायदा",
        "scheme_2_desc": "ग्रामीण कुटुंबांना १०० दिवसांची हमी मजुरी रोजगार प्रदान करते.",
        "scheme_3_name": "बेटी बचाओ बेटी पढाओ",
        "scheme_3_desc": "मुलींचे कमी होणारे लिंग गुणोत्तर आणि शिक्षण प्रोत्साहन यासाठी ही मोहीम आहे.",
        "btn_view": "सोपे स्पष्टीकरण पहा",
        "btn_view_details": "तपशील पहा",
        "btn_apply": "अधिकृत वेबसाइटवर अर्ज करा",
        "ai_title": "AI-आधारित सोपे स्पष्टीकरण",
        "ai_bullet_1": "ही योजना बँक नसलेल्या नागरिकांना आर्थिक सेवा प्रदान करण्याचे उद्दिष्ट ठेवते.",
        "ai_bullet_2": "पात्रतेमध्ये बँक खाते नसलेले भारतीय रहिवासी समाविष्ट आहेत.",
        "ai_bullet_3": "फायद्यांमध्ये शून्य-बॅलन्स बचत खाते, रुपे डेबिट कार्ड आणि अपघात विमा समाविष्ट आहे.",
        "ai_bullet_4": "अर्ज कोणत्याही बँक शाखेत किंवा ऑनलाइन पोर्टलद्वारे केला जाऊ शकतो.",
        "disclaimer": "हे स्पष्टीकरण फक्त मार्गदर्शनासाठी आहे. अंतिम पात्रता अधिकृत सरकारी पडताळणीवर अवलंबून आहे.",
        "how_title": "हे कसे कार्य करते",
        "step_1_title": "योजना शोधा किंवा निवडा",
        "step_1_desc": "संबंधित योजना शोधण्यासाठी सर्च बार वापरा किंवा श्रेणी ब्राउझ करा.",
        "step_2_title": "Prepare Documents",
        "step_2_desc": "Gather necessary documents like Aadhaar, Income Certificate, etc.",
        "step_3_title": "अधिकृत पोर्टलवर पुनर्निर्देशित",
        "step_3_desc": "थेट सत्यापित सरकारी वेबसाइटवर अर्ज करा.",
        "footer_desc": "भारतीय नागरिकांना सरकारी योजना समजून घेण्यास मदत करणारी सार्वजनिक-प्रभाव वेबसाइट.",
        "footer_hackathon": "हॅकाथॉन प्रकल्प",
        "footer_privacy": "गोपनीयता",
        "footer_disclaimer": "अस्वीकरण",
        "footer_gov_sources": "सरकारी स्रोत",
        "footer_note": "हे प्लॅटफॉर्म कोणत्याही सरकारी प्राधिकरणाचे प्रतिनिधित्व करत नाही.",
        "btn_view_more": "सर्व योजना पहा",

        // Placeholders (MR)
        "footer_quick_links": "Quick Links",
        "footer_imp_links": "Important Links",
        "footer_terms": "Terms & Conditions",
        "footer_official": "Official Government Sources",
        "footer_contact": "Contact & Support",
        "footer_email": "Email:",
        "footer_help_btn": "Visit Help Center",
        "footer_disclaimer_text": "Disclaimer: This is not an official government website. Information is for guidance only.",
        "footer_copyright": "SchemeSathi. Developed by students of Parul University.",

        "login_title": "User Login",
        "lbl_username": "Username / Email / Mobile",
        "lbl_password": "Password",
        "ph_username": "Enter your ID",
        "ph_password": "Enter your password",
        "lbl_remember": "Remember Me",
        "link_forgot_pw": "Forgot Password?",
        "btn_login": "Login",
        "txt_no_account": "Don't have an account?",
        "link_register": "Register Here",

        "cat_student": "Student Schemes",
        "cat_farmer": "Farmer Schemes",
        "cat_women": "Women Welfare",
        "cat_senior": "Senior Citizen",
        "cat_startup": "Startup & Business",

        "filter_title": "Filter Schemes",
        "lbl_category": "Category",
        "lbl_benefit": "Benefit Type",
        "lbl_gender": "Gender",
        "lbl_age_group": "Age Group",
        "opt_all_cat": "All Categories",
        "opt_all_ben": "All Benefits",
        "opt_all_gen": "All",
        "opt_all_age": "All Ages",
        "btn_search": "Search",
        "btn_clear_filters": "Clear Filters",
        "ph_search_schemes": "Search schemes...",

        "title_farmer_schemes": "🌾 Farmer Government Schemes",
        "title_student_schemes": "🎓 Student Government Schemes",
        "title_women_schemes": "👩 Women Welfare Government Schemes",
        "title_senior_schemes": "👴 Senior Citizen Government Schemes",
        "title_startup_schemes": "🚀 Startup & Business Government Schemes",

        "bc_farmer": "Farmer Schemes",
        "bc_student": "Student Schemes",
        "bc_women": "Women Welfare Schemes",
        "bc_senior": "Senior Citizen Schemes",
        "bc_startup": "Startup & Business Schemes",

        "about_title": "About Us",
        "about_intro_title": "Who We Are",
        "about_p1": "We are a group of students from Parul University...",
        "about_p2": "We realized that many people miss out...",
        "about_p3": "Please note that we are not affiliated...",
        "about_tagline": "Built by students, for citizens.",
        "feat_category_title": "Category-Based Listing",
        "feat_category_desc": "Easily browse schemes...",
        "feat_search_title": "Smart Search & Filter",
        "feat_search_desc": "Find exactly what you need...",
        "feat_link_title": "Direct Access",
        "feat_link_desc": "We provide direct links...",
        "team_title": "Meet Our Team",
        "team_subtitle": "Student-led project...",
        "team_role_leader": "Team Leader",
        "team_role_dev": "Developer",
        "team_role_res": "Researcher",
        "team_role_tester": "Tester",
        "disclaimer_title": "Disclaimer",
        "disclaimer_desc": "This website is an information platform only...",

        // Home Page - Verification (Marathi)
        "ver_title": "लॉगिन करण्यापूर्वी पडताळणी प्रक्रिया",
        "ver_desc": "सुरक्षितता आणि अधिकृतता सुनिश्चित करण्यासाठी, सर्व वापरकर्त्यांनी ही पडताळणी प्रक्रिया पूर्ण करणे आवश्यक आहे.",
        "ver_step1_title": "१. लॉगिन",
        "ver_step1_desc": "सुरक्षितपणे लॉगिन सुरू करा.",
        "ver_step2_title": "२. मोबाईल लिंक",
        "ver_step2_desc": "कागदपत्रांसह मोबाईल लिंक तपासा.",
        "ver_step3_title": "३. OTP पडताळणी",
        "ver_step3_desc": "वन-टाइम पासवर्डद्वारे पुष्टी करा.",
        "ver_step4_title": "४. ईमेल जुळवणी",
        "ver_step4_desc": "अधिकृत नोंदीसह ईमेल जुळवा.",
        "ver_step5_title": "५. ई-केवायसी तपासणी",
        "ver_step5_desc": "इलेक्ट्रॉनिक केवायसी पूर्ण करा.",
        "ver_step6_title": "६. पूर्णता",
        "ver_step6_desc": "सर्व चरण यशस्वी.",
        "ver_step7_title": "७. निकाल",
        "ver_step7_desc": "पात्रता स्थिती प्राप्त करा.",
        "ver_note_1": "टीप: पडताळणीची वेळ बदलू शकते. निकाल नेहमीच त्वरित नसतात.",
        "ver_note_2": "हे प्लॅटफॉर्म फक्त प्रक्रियेचे मार्गदर्शन करते. अंतिम पडताळणी अधिकृत अधिकाऱ्यांद्वारे केली जाते.",

        // Home Page - Eligibility
        "elig_title": "पात्रता विहंगावलोकन",
        "elig_who_title": "कोण पात्र आहे",
        "elig_who_1": "योजना-विशिष्ट निकष पूर्ण करणारे भारतीय नागरिक.",
        "elig_who_2": "वय, उत्पन्न, श्रेणी किंवा लिंग निकषांशी जुळणारे वापरकर्ते.",
        "elig_who_3": "वैध कागदपत्रे (आधार, पॅन, रेशन कार्ड इ.) असलेले अर्जदार.",
        "elig_who_4": "अधिकृत कागदपत्रांशी लिंक केलेला मोबाईल नंबर.",
        "elig_not_title": "कोण पात्र नाही",
        "elig_not_1": "वय, उत्पन्न किंवा श्रेणी अटी पूर्ण न करणारे वापरकर्ते.",
        "elig_not_2": "अपूर्ण किंवा अवैध कागदपत्रे असलेले अर्जदार.",
        "elig_not_3": "आधीच अशा योजनांचा लाभ घेत असलेले वापरकर्ते (जेथे लागू असेल).",
        "elig_not_4": "बिगर-भारतीय नागरिक किंवा तात्पुरते रहिवासी.",
        "elig_note": "टीप: पात्रता योजनेनुसार बदलते. हे सामान्य मार्गदर्शन आहे.",

        // Home Page - Do's & Don'ts
        "dos_title": "करा आणि करू नका",
        "dos_desc": "सुरक्षित आणि यशस्वी अर्जासाठी या मार्गदर्शक तत्त्वांचे पालन करा.",
        "dos_card_title": "काय करावे",
        "dos_1": "अर्ज करण्यापूर्वी पात्रता निकष तपासा.",
        "dos_2": "तुमचे आधार आणि पॅन अपडेट ठेवा.",
        "dos_3": "तुमचा मोबाईल नंबर अधिकृत कागदपत्रांशी लिंक करा.",
        "dos_4": "फक्त अधिकृत सरकारी पोर्टल्सद्वारे अर्ज करा.",
        "dos_5": "विश्वसनीय स्रोतांकडून तपशील सत्यापित करा.",
        "donts_card_title": "काय करू नये",
        "donts_1": "कोणाशीही ओटीपी किंवा पासवर्ड शेअर करू नका.",
        "donts_2": "बनावट माहिती वापरून अर्ज करू नका.",
        "donts_3": "मध्यस्थ किंवा एजंटना पैसे देऊ नका.",
        "donts_4": "असत्यापित वेबसाइट्सवर अवलंबून राहू नका.",
        "donts_5": "अनावश्यकपणे अनेक वेळा अर्ज करू नका.",
        "dos_disclaimer": "अस्वीकरण: हे सामान्य मार्गदर्शन आहे. नियम योजनेनुसार बदलू शकतात.",

        // Home Page - Why Use
        "why_title": "SchemeSathi का वापरावे?",
        "why_1_title": "सत्यापित स्रोत",
        "why_1_desc": "सर्व माहिती थेट अधिकृत सरकारी पोर्टल्सवरून घेतली आहे.",
        "why_2_title": "डेटा संकलन नाही",
        "why_2_desc": "आम्ही तुमचा वैयक्तिक डेटा साठवत नाही. तुमची गोपनीयता आमची प्राथमिकता आहे.",
        "why_3_title": "100% मोफत",
        "why_3_desc": "कोणत्याही छुपे शुल्काशिवाय किंवा लॉगिनशिवाय सर्व माहितीत प्रवेश करा."
    },
    'ta': {
        "nav_home": "முகப்பு",
        "nav_schemes": "திட்டங்கள்",
        "nav_categories": "வகைகள்",
        "nav_about": "எங்களை பற்றி",
        "btn_view_details": "விவரங்களைப் பார்க்க",
        "nav_how_it_works": "எப்படி செயல்படுகிறது",
        "nav_contact": "தொடர்பு",
        "nav_login": "உள்நுழைக",
        "nav_digilocker": "🔐 டிஜிலாக்கர்",
        "cat_title": "வகை மூலம் ஆராயுங்கள்",
        "cat_student": "மாணவர் திட்டங்கள்",
        "cat_farmer": "விவசாயி திட்டங்கள்",
        "cat_women": "பெண்கள் நலன்",
        "cat_senior": "மூத்த குடிமக்கள்",
        "cat_startup": "தொழில் தொடக்கம்",
        "schemes_title": "பிரபலமான திட்டங்கள்",
        "all_schemes_title": "அனைத்து அரசு திட்டங்கள்",
        "schemes_by_category_title": "திட்டங்கள் -",
        "scheme_1_name": "பிரதான் மந்திரி ஜன தன் யோஜனா",
        "scheme_1_desc": "அனைத்து இந்திய குடிமக்களுக்கும் வங்கி சேவைகளை வழங்கும் நிதி உள்ளடக்க திட்டம்.",
        "scheme_2_name": "மகாத்மா காந்தி தேசிய ஊரக வேலை உறுதி சட்டம்",
        "scheme_2_desc": "கிராமப்புற குடும்பங்களுக்கு 100 நாட்கள் உத்தரவாத ஊதிய வேலைவாய்ப்பை வழங்குகிறது.",
        "scheme_3_name": "பேட்டி பச்சாவோ பேட்டி படாவோ",
        "scheme_3_desc": "பெண் குழந்தை பாலின விகிதம் சரிவு மற்றும் பெண் கல்வி ஊக்குவிப்பு பிரச்சாரம்.",
        "btn_view": "எளிய விளக்கத்தைப் பாருங்கள்",
        "btn_apply": "அதிகாரப்பூர்வ இணையதளத்தில் விண்ணப்பிக்கவும்",
        "ai_title": "AI-ஆற்றல் எளிய விளக்கம்",
        "ai_bullet_1": "வங்கி கணக்கு இல்லாத குடிமக்களுக்கு நிதி சேவைகளை வழங்குவதே இத்திட்டத்தின் நோக்கம்.",
        "ai_bullet_2": "வங்கி கணக்கு இல்லாத இந்திய குடியிருப்பாளர்கள் இதில் சேரலாம்.",
        "ai_bullet_3": "பூஜ்ஜிய இருப்பு சேமிப்பு கணக்கு, RuPay டெபிட் கார்டு மற்றும் விபத்து காப்பீடு ஆகியவை நன்மைகள்.",
        "ai_bullet_4": "விண்ணப்பத்தை எந்த வங்கி கிளையிலும் அல்லது ஆன்லைன் மூலமாகவும் செய்யலாம்.",
        "disclaimer": "இந்த விளக்கம் வழிகாட்டலுக்கு மட்டுமே. இறுதி தகுதி அரசு சரிபார்ப்பைப் பொறுத்தது.",
        "how_title": "எப்படி செயல்படுகிறது",
        "step_1_title": "திட்டத்தைத் தேடுங்கள்",
        "step_1_desc": "தேடல் பட்டை அல்லது வகைகளைப் பயன்படுத்தி திட்டங்களைக் கண்டறியவும்.",
        "step_2_title": "Prepare Documents",
        "step_2_desc": "Gather necessary documents like Aadhaar, Income Certificate, etc.",
        "step_3_title": "அதிகாரப்பூர்வ தளத்திற்குச் செல்லவும்",
        "step_3_desc": "சரிபார்க்கப்பட்ட அரசு இணையதளங்களில் நேரடியாக விண்ணப்பிக்கவும்.",
        "footer_desc": "இந்திய குடிமக்கள் அரசு திட்டங்களைப் புரிந்துகொள்ள உதவும் இணையதளம்.",
        "footer_hackathon": "ஹேக்கத்தான் திட்டம்",
        "footer_privacy": "தனியுரிமை",
        "footer_disclaimer": "மறுப்பு",
        "footer_gov_sources": "அரசு ஆதாரங்கள்",
        "footer_note": "இந்த தளம் எந்த அரசு அதிகாரத்தையும் குறிக்கவில்லை.",
        "btn_view_more": "அனைத்து திட்டங்களையும் காண்க",
        // Placeholders (TA)
        "footer_quick_links": "Quick Links",
        "footer_imp_links": "Important Links",
        "footer_terms": "Terms & Conditions",
        "footer_official": "Official Government Sources",
        "footer_contact": "Contact & Support",
        "footer_email": "Email:",
        "footer_help_btn": "Visit Help Center",
        "footer_disclaimer_text": "Disclaimer: This is not an official government website. Information is for guidance only.",
        "footer_copyright": "SchemeSathi. Developed by students of Parul University.",

        "login_title": "User Login",
        "lbl_username": "Username / Email / Mobile",
        "lbl_password": "Password",
        "ph_username": "Enter your ID",
        "ph_password": "Enter your password",
        "lbl_remember": "Remember Me",
        "link_forgot_pw": "Forgot Password?",
        "btn_login": "Login",
        "txt_no_account": "Don't have an account?",
        "link_register": "Register Here",

        "cat_student": "Student Schemes",
        "cat_farmer": "Farmer Schemes",
        "cat_women": "Women Welfare",
        "cat_senior": "Senior Citizen",
        "cat_startup": "Startup & Business",

        "filter_title": "Filter Schemes",
        "lbl_category": "Category",
        "lbl_benefit": "Benefit Type",
        "lbl_gender": "Gender",
        "lbl_age_group": "Age Group",
        "opt_all_cat": "All Categories",
        "opt_all_ben": "All Benefits",
        "opt_all_gen": "All",
        "opt_all_age": "All Ages",
        "btn_search": "Search",
        "btn_clear_filters": "Clear Filters",
        "ph_search_schemes": "Search schemes...",

        "title_farmer_schemes": "🌾 Farmer Government Schemes",
        "title_student_schemes": "🎓 Student Government Schemes",
        "title_women_schemes": "👩 Women Welfare Government Schemes",
        "title_senior_schemes": "👴 Senior Citizen Government Schemes",
        "title_startup_schemes": "🚀 Startup & Business Government Schemes",

        "bc_farmer": "Farmer Schemes",
        "bc_student": "Student Schemes",
        "bc_women": "Women Welfare Schemes",
        "bc_senior": "Senior Citizen Schemes",
        "bc_startup": "Startup & Business Schemes",

        "about_title": "About Us",
        "about_intro_title": "Who We Are",
        "about_p1": "We are a group of students from Parul University...",
        "about_p2": "We realized that many people miss out...",
        "about_p3": "Please note that we are not affiliated...",
        "about_tagline": "Built by students, for citizens.",
        "feat_category_title": "Category-Based Listing",
        "feat_category_desc": "Easily browse schemes...",
        "feat_search_title": "Smart Search & Filter",
        "feat_search_desc": "Find exactly what you need...",
        "feat_link_title": "Direct Access",
        "feat_link_desc": "We provide direct links...",
        "team_title": "Meet Our Team",
        "team_subtitle": "Student-led project...",
        "team_role_leader": "Team Leader",
        "team_role_dev": "Developer",
        "team_role_res": "Researcher",
        "team_role_tester": "Tester",
        "disclaimer_title": "Disclaimer",
        "disclaimer_desc": "This website is an information platform only...",

        // Home Page - Verification
        "ver_title": "Verification Process Before Login",
        "ver_desc": "To ensure security and authenticity, all users must complete this verification process.",
        "ver_step1_title": "1. Login",
        "ver_step1_desc": "Initiate login securely.",
        "ver_step2_title": "2. Mobile Linked",
        "ver_step2_desc": "Verify mobile link with docs.",
        "ver_step3_title": "3. OTP Verification",
        "ver_step3_desc": "Confirm via One-Time Password.",
        "ver_step4_title": "4. Email Match",
        "ver_step4_desc": "Match email with official records.",
        "ver_step5_title": "5. E-KYC Check",
        "ver_step5_desc": "Complete Electronic KYC.",
        "ver_step6_title": "6. Completion",
        "ver_step6_desc": "All steps successful.",
        "ver_step7_title": "7. Result",
        "ver_step7_desc": "Receive eligibility status.",
        "ver_note_1": "Note: Verification time may vary. Results are not always instant.",
        "ver_note_2": "This platform only guides the process. Final verification is handled by official authorities.",

        // Home Page - Eligibility
        "elig_title": "Eligibility Overview",
        "elig_who_title": "Who Is Eligible",
        "elig_who_1": "Indian citizens meeting scheme-specific criteria.",
        "elig_who_2": "Users whose age, income, category, or gender match scheme requirements.",
        "elig_who_3": "Applicants with valid documents (Aadhaar, PAN, ration card, etc.).",
        "elig_who_4": "Mobile number linked with official documents.",
        "elig_not_title": "Who Is Not Eligible",
        "elig_not_1": "Users who do not meet age, income, or category conditions.",
        "elig_not_2": "Applicants with incomplete or invalid documents.",
        "elig_not_3": "Users already benefiting from similar schemes (where applicable).",
        "elig_not_4": "Non-Indian citizens or temporary residents.",
        "elig_note": "Note: Eligibility varies by scheme. This is general guidance.",

        // Home Page - Do's & Don'ts
        "dos_title": "Do's & Don'ts",
        "dos_desc": "Follow these guidelines for a safe and successful application.",
        "dos_card_title": "Do's",
        "dos_1": "Do check eligibility criteria before applying.",
        "dos_2": "Do keep your Aadhaar and PAN updated.",
        "dos_3": "Do link your mobile number with official docs.",
        "dos_4": "Do apply only through official government portals.",
        "dos_5": "Do verify details from trusted sources.",
        "donts_card_title": "Don'ts",
        "donts_1": "Don't share OTPs or passwords with anyone.",
        "donts_2": "Don't apply using fake information.",
        "donts_3": "Don't pay money to middlemen or agents.",
        "donts_4": "Don't rely on unverified websites.",
        "donts_5": "Don't apply multiple times unnecessarily.",
        "dos_disclaimer": "Disclaimer: This is general guidance. Rules may vary by scheme.",

        // Home Page - Why Use
        "why_title": "Why Use SchemeSathi?",
        "why_1_title": "Verified Sources",
        "why_1_desc": "All information is directly sourced from official government portals.",
        "why_2_title": "No Data Collection",
        "why_2_desc": "We do not store your personal data. Your privacy is our priority.",
        "why_3_title": "100% Free",
        "why_3_desc": "Access all information without any hidden charges or logins."
    },
    'te': {
        "nav_home": "హోమ్",
        "nav_schemes": "పథకాలు",
        "nav_categories": "వర్గాలు",
        "nav_about": "మా గురించి",
        "btn_view_details": "వివరాలను వీక్షించండి",
        "nav_login": "లాగిన్",
        "nav_how_it_works": "ఇది ఎలా పనిచేస్తుంది",
        "nav_contact": "సంప్రదించండి",
        "nav_digilocker": "🔐 డిజిలాకర్",
        "cat_title": "వర్గం ద్వారా అన్వేషించండి",
        "cat_student": "విద్యార్థి పథకాలు",
        "cat_farmer": "రైతు పథకాలు",
        "cat_women": "స్త్రీ సంక్షేమం",
        "cat_senior": "సీనియర్ సిటిజన్",
        "cat_startup": "స్టార్టప్ & వ్యాపారం",
        "schemes_title": "ప్రసిద్ధ పథకాలు",
        "all_schemes_title": "అన్ని ప్రభుత్వ పథకాలు",
        "schemes_by_category_title": "పథకాలు -",
        "scheme_1_name": "ప్రధాన్ మంత్రి జన్ ధన్ యోజన",
        "scheme_1_desc": "భారతీయ పౌరులందరికీ బ్యాంకింగ్ సేవలను అందించే ఆర్థిక చేరిక కార్యక్రమం.",
        "scheme_2_name": "మహాత్మా గాంధీ జాతీయ గ్రామీణ ఉపాధి హామీ చట్టం",
        "scheme_2_desc": "గ్రామీణ కుటుంబాలకు 100 రోజుల వేతన ఉపాధి హామీని అందిస్తుంది.",
        "scheme_3_name": "బేటీ బచావో బేటీ పడావో",
        "scheme_3_desc": "బాలికల లింగ నిష్పత్తి క్షీణత మరియు బాలికల విద్యను ప్రోత్సహించడానికి ఒక ప్రచారం.",
        "btn_view": "సరళమైన వివరణ చూడండి",
        "btn_apply": "అధికారిక వెబ్‌సైట్‌లో దరఖాస్తు చేయండి",
        "ai_title": "AI-ఆధారిత సరళమైన వివరణ",
        "ai_bullet_1": "బ్యాంకు ఖాతా లేని పౌరులకు ఆర్థిక సేవలను అందించడమే ఈ పథకం లక్ష్యం.",
        "ai_bullet_2": "బ్యాంకు ఖాతా లేని భారతీయ నివాసితులు అర్హులు.",
        "ai_bullet_3": "జీరో-బ్యాలెన్స్ సేవింగ్స్ ఖాతా, RuPay డెబిట్ కార్డ్ మరియు ప్రమాద బీమా ప్రయోజనాలు.",
        "ai_bullet_4": "ఏ బ్యాంక్ బ్రాంచ్‌లోనైనా లేదా ఆన్‌లైన్ ద్వారా దరఖాస్తు చేసుకోవచ్చు.",
        "disclaimer": "ఈ వివరణ మార్గదర్శకత్వం కోసం మాత్రమే. తుది అర్హత ప్రభుత్వ ధృవీకరణపై ఆధారపడి ఉంటుంది.",
        "how_title": "ఇది ఎలా పనిచేస్తుంది",
        "step_1_title": "పథకాన్ని శోధించండి లేదా ఎంచుకోండి",
        "step_1_desc": "సంబంధిత పథకాలను కనుగొనడానికి శోధన పట్టీ లేదా వర్గాలను ఉపయోగించండి.",
        "step_2_title": "Prepare Documents",
        "step_2_desc": "Gather necessary documents like Aadhaar, Income Certificate, etc.",
        "step_3_title": "అధికారిక పోర్టల్‌కు వెళ్లండి",
        "step_3_desc": "ధృవీకరించబడిన ప్రభుత్వ వెబ్‌సైట్‌లలో నేరుగా దరఖాస్తు చేయండి.",
        "footer_desc": "ప్రభుత్వ పథకాలను అర్థం చేసుకోవడానికి భారతీయ పౌరులకు సహాయపడే వెబ్‌సైట్.",
        "footer_hackathon": "హ్యాక్‌థాన్ ప్రాజెక్ట్",
        "footer_privacy": "గోప్యత",
        "footer_disclaimer": "నిరాకరణ",
        "footer_gov_sources": "ప్రభుత్వ వనరులు",
        "footer_note": "ఈ ప్లాట్‌ఫారమ్ ఏ ప్రభుత్వ అధికారాన్ని సూచించదు.",
        "btn_view_more": "అన్ని పథకాలను చూడండి",
        // Placeholders (TE)
        "footer_quick_links": "Quick Links",
        "footer_imp_links": "Important Links",
        "footer_terms": "Terms & Conditions",
        "footer_official": "Official Government Sources",
        "footer_contact": "Contact & Support",
        "footer_email": "Email:",
        "footer_help_btn": "Visit Help Center",
        "footer_disclaimer_text": "Disclaimer: This is not an official government website. Information is for guidance only.",
        "footer_copyright": "SchemeSathi. Developed by students of Parul University.",

        "login_title": "User Login",
        "lbl_username": "Username / Email / Mobile",
        "lbl_password": "Password",
        "ph_username": "Enter your ID",
        "ph_password": "Enter your password",
        "lbl_remember": "Remember Me",
        "link_forgot_pw": "Forgot Password?",
        "btn_login": "Login",
        "txt_no_account": "Don't have an account?",
        "link_register": "Register Here",

        "cat_student": "Student Schemes",
        "cat_farmer": "Farmer Schemes",
        "cat_women": "Women Welfare",
        "cat_senior": "Senior Citizen",
        "cat_startup": "Startup & Business",

        "filter_title": "Filter Schemes",
        "lbl_category": "Category",
        "lbl_benefit": "Benefit Type",
        "lbl_gender": "Gender",
        "lbl_age_group": "Age Group",
        "opt_all_cat": "All Categories",
        "opt_all_ben": "All Benefits",
        "opt_all_gen": "All",
        "opt_all_age": "All Ages",
        "btn_search": "Search",
        "btn_clear_filters": "Clear Filters",
        "ph_search_schemes": "Search schemes...",

        "title_farmer_schemes": "🌾 Farmer Government Schemes",
        "title_student_schemes": "🎓 Student Government Schemes",
        "title_women_schemes": "👩 Women Welfare Government Schemes",
        "title_senior_schemes": "👴 Senior Citizen Government Schemes",
        "title_startup_schemes": "🚀 Startup & Business Government Schemes",

        "bc_farmer": "Farmer Schemes",
        "bc_student": "Student Schemes",
        "bc_women": "Women Welfare Schemes",
        "bc_senior": "Senior Citizen Schemes",
        "bc_startup": "Startup & Business Schemes",

        "about_title": "About Us",
        "about_intro_title": "Who We Are",
        "about_p1": "We are a group of students from Parul University...",
        "about_p2": "We realized that many people miss out...",
        "about_p3": "Please note that we are not affiliated...",
        "about_tagline": "Built by students, for citizens.",
        "feat_category_title": "Category-Based Listing",
        "feat_category_desc": "Easily browse schemes...",
        "feat_search_title": "Smart Search & Filter",
        "feat_search_desc": "Find exactly what you need...",
        "feat_link_title": "Direct Access",
        "feat_link_desc": "We provide direct links...",
        "team_title": "Meet Our Team",
        "team_subtitle": "Student-led project...",
        "team_role_leader": "Team Leader",
        "team_role_dev": "Developer",
        "team_role_res": "Researcher",
        "team_role_tester": "Tester",
        "disclaimer_title": "Disclaimer",
        "disclaimer_desc": "This website is an information platform only...",

        // Home Page - Verification
        "ver_title": "Verification Process Before Login",
        "ver_desc": "To ensure security and authenticity, all users must complete this verification process.",
        "ver_step1_title": "1. Login",
        "ver_step1_desc": "Initiate login securely.",
        "ver_step2_title": "2. Mobile Linked",
        "ver_step2_desc": "Verify mobile link with docs.",
        "ver_step3_title": "3. OTP Verification",
        "ver_step3_desc": "Confirm via One-Time Password.",
        "ver_step4_title": "4. Email Match",
        "ver_step4_desc": "Match email with official records.",
        "ver_step5_title": "5. E-KYC Check",
        "ver_step5_desc": "Complete Electronic KYC.",
        "ver_step6_title": "6. Completion",
        "ver_step6_desc": "All steps successful.",
        "ver_step7_title": "7. Result",
        "ver_step7_desc": "Receive eligibility status.",
        "ver_note_1": "Note: Verification time may vary. Results are not always instant.",
        "ver_note_2": "This platform only guides the process. Final verification is handled by official authorities.",

        // Home Page - Eligibility
        "elig_title": "Eligibility Overview",
        "elig_who_title": "Who Is Eligible",
        "elig_who_1": "Indian citizens meeting scheme-specific criteria.",
        "elig_who_2": "Users whose age, income, category, or gender match scheme requirements.",
        "elig_who_3": "Applicants with valid documents (Aadhaar, PAN, ration card, etc.).",
        "elig_who_4": "Mobile number linked with official documents.",
        "elig_not_title": "Who Is Not Eligible",
        "elig_not_1": "Users who do not meet age, income, or category conditions.",
        "elig_not_2": "Applicants with incomplete or invalid documents.",
        "elig_not_3": "Users already benefiting from similar schemes (where applicable).",
        "elig_not_4": "Non-Indian citizens or temporary residents.",
        "elig_note": "Note: Eligibility varies by scheme. This is general guidance.",

        // Home Page - Do's & Don'ts
        "dos_title": "Do's & Don'ts",
        "dos_desc": "Follow these guidelines for a safe and successful application.",
        "dos_card_title": "Do's",
        "dos_1": "Do check eligibility criteria before applying.",
        "dos_2": "Do keep your Aadhaar and PAN updated.",
        "dos_3": "Do link your mobile number with official docs.",
        "dos_4": "Do apply only through official government portals.",
        "dos_5": "Do verify details from trusted sources.",
        "donts_card_title": "Don'ts",
        "donts_1": "Don't share OTPs or passwords with anyone.",
        "donts_2": "Don't apply using fake information.",
        "donts_3": "Don't pay money to middlemen or agents.",
        "donts_4": "Don't rely on unverified websites.",
        "donts_5": "Don't apply multiple times unnecessarily.",
        "dos_disclaimer": "Disclaimer: This is general guidance. Rules may vary by scheme.",

        // Home Page - Why Use
        "why_title": "Why Use SchemeSathi?",
        "why_1_title": "Verified Sources",
        "why_1_desc": "All information is directly sourced from official government portals.",
        "why_2_title": "No Data Collection",
        "why_2_desc": "We do not store your personal data. Your privacy is our priority.",
        "why_3_title": "100% Free",
        "why_3_desc": "Access all information without any hidden charges or logins."
    },
    'kn': {
        "nav_home": "ಮುಖಪುಟ",
        "nav_schemes": "ಯೋಜನೆಗಳು",
        "nav_categories": "ವರ್ಗಗಳು",
        "nav_about": "ನಮ್ಮ ಬಗ್ಗೆ",
        "btn_view_details": "ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
        "nav_login": "ಲಾಗಿನ್",
        "nav_how_it_works": "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
        "nav_contact": "ಸಂಪರ್ಕಿಸಿ",
        "nav_digilocker": "🔐 ಡಿಜಿಲಾಕರ್",
        "cat_title": "ವರ್ಗಗಳ ಮೂಲಕ ಅನ್ವೇಷಿಸಿ",
        "cat_student": "ವಿದ್ಯಾರ್ಥಿ ಯೋಜನೆಗಳು",
        "cat_farmer": "ರೈತ ಯೋಜನೆಗಳು",
        "cat_women": "ಮಹಿಳಾ ಕಲ್ಯಾಣ",
        "cat_senior": "ಹಿರಿಯ ನಾಗರಿಕ",
        "cat_startup": "ಸ್ಟಾರ್ಟ್ಅಪ್ ಮತ್ತು ವ್ಯಾಪಾರ",
        "schemes_title": "ಜನಪ್ರಿಯ ಯೋಜನೆಗಳು",
        "all_schemes_title": "ಎಲ್ಲಾ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
        "schemes_by_category_title": "ಯೋಜನೆಗಳು -",
        "scheme_1_name": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಧನ್ ಬಲಿಷ್ಠ ಯೋಜನೆ",
        "scheme_1_desc": "ಎಲ್ಲಾ ಭಾರತೀಯ ನಾಗರಿಕರಿಗೆ ಬ್ಯಾಂಕಿಂಗ್ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುವ ಆರ್ಥಿಕ ಸೇರ್ಪಡೆ ಕಾರ್ಯಕ್ರಮ.",
        "scheme_2_name": "ಮಹಾತ್ಮ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಮೀಣ ಉದ್ಯೋಗ ಖಾತ್ರಿ ಕಾಯ್ದೆ",
        "scheme_2_desc": "ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳಿಗೆ 100 ದಿನಗಳ ಖಾತರಿ ವೇತನ ಉದ್ಯೋಗವನ್ನು ಒದಗಿಸುತ್ತದೆ.",
        "scheme_3_name": "ಬೇಟಿ ಬಚಾವೋ ಬೇಟಿ ಪಢಾವೋ",
        "scheme_3_desc": "ಹೆಣ್ಣು ಮಕ್ಕಳ ಲಿಂಗ ಅನುಪಾತ ಕುಸಿತ ಮತ್ತು ಹೆಣ್ಣು ಮಕ್ಕಳ ಶಿಕ್ಷಣ ಉತ್ತೇಜನಕ್ಕಾಗಿ ಅಭಿಯಾನ.",
        "btn_view": "ಸರಳ ವಿವರಣೆಯನ್ನು ವೀಕ್ಷಿಸಿ",
        "btn_apply": "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        "ai_title": "AI-ಆಧಾರಿತ ಸರಲ ವಿವರಣೆ",
        "ai_bullet_1": "ಬ್ಯಾಂಕ್ ಖಾತೆ ಇಲ್ಲದ ನಾಗರಿಕರಿಗೆ ಆರ್ಥಿಕ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುವುದು ಈ ಯೋಜನೆಯ ಉದ್ದೇಶ.",
        "ai_bullet_2": "ಬ್ಯಾಂಕ್ ಖಾತೆ ಇಲ್ಲದ ಭಾರತೀಯ ನಿವಾಸಿಗಳು ಅರ್ಹರು.",
        "ai_bullet_3": "ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಉಳಿತಾಯ ಖಾತೆ, ರುಪೇ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಮತ್ತು ಅಪಘಾತ ವಿಮಾ ಸೌಲಭ್ಯಗಳು.",
        "ai_bullet_4": "ಯಾವುದೇ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಅಥವಾ ಆನ್‌ಲೈನ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.",
        "disclaimer": "ಈ ವಿವರಣೆ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ. ಅಂತಿಮ ಅರ್ಹತೆ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪರಿಶೀಲನೆಯನ್ನು ಅವಲಂಬಿಸಿದೆ.",
        "how_title": "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
        "step_1_title": "ಯೋಜನೆಯನ್ನು ಹುಡುಕಿ",
        "step_1_desc": "ಸಂಬಂಧಿತ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು ಹುಡುಕಾಟ ಪಟ್ಟಿ ಅಥವಾ ವರ್ಗಗಳನ್ನು ಬಳಸಿ.",
        "step_2_title": "Prepare Documents",
        "step_2_desc": "Gather necessary documents like Aadhaar, Income Certificate, etc.",
        "step_3_title": "ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿ",
        "step_3_desc": "ಪರಿಶೀಲಿಸಿದ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ನೇರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",
        "footer_desc": "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಭಾರತೀಯ ನಾಗರಿಕರಿಗೆ ಸಹಾಯ ಮಾಡುವ ವೆಬ್‌ಸೈಟ್.",
        "footer_hackathon": "ಹ್ಯಾಕಥಾನ್ ಯೋಜನೆ",
        "footer_privacy": "ಗೌಪ್ಯತೆ",
        "footer_disclaimer": "ಹಕ್ಕು ನಿರಾಕರಣೆ",
        "footer_gov_sources": "ಸರ್ಕಾರಿ ಮೂಲಗಳು",
        "footer_note": "ಈ ವೇದಿಕೆ ಯಾವುದೇ ಸರ್ಕಾರಿ ಪ್ರಾಧಿಕಾರವನ್ನು ಪ್ರತಿನಿಧಿಸುವುದಿಲ್ಲ.",
        "btn_view_more": "ಎಲ್ಲಾ ಯೋಜನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
        // Placeholders (KN)
        "footer_quick_links": "Quick Links",
        "footer_imp_links": "Important Links",
        "footer_terms": "Terms & Conditions",
        "footer_official": "Official Government Sources",
        "footer_contact": "Contact & Support",
        "footer_email": "Email:",
        "footer_help_btn": "Visit Help Center",
        "footer_disclaimer_text": "Disclaimer: This is not an official government website. Information is for guidance only.",
        "footer_copyright": "SchemeSathi. Developed by students of Parul University.",

        "login_title": "User Login",
        "lbl_username": "Username / Email / Mobile",
        "lbl_password": "Password",
        "ph_username": "Enter your ID",
        "ph_password": "Enter your password",
        "lbl_remember": "Remember Me",
        "link_forgot_pw": "Forgot Password?",
        "btn_login": "Login",
        "txt_no_account": "Don't have an account?",
        "link_register": "Register Here",

        "cat_student": "Student Schemes",
        "cat_farmer": "Farmer Schemes",
        "cat_women": "Women Welfare",
        "cat_senior": "Senior Citizen",
        "cat_startup": "Startup & Business",

        "filter_title": "Filter Schemes",
        "lbl_category": "Category",
        "lbl_benefit": "Benefit Type",
        "lbl_gender": "Gender",
        "lbl_age_group": "Age Group",
        "opt_all_cat": "All Categories",
        "opt_all_ben": "All Benefits",
        "opt_all_gen": "All",
        "opt_all_age": "All Ages",
        "btn_search": "Search",
        "btn_clear_filters": "Clear Filters",
        "ph_search_schemes": "Search schemes...",

        "title_farmer_schemes": "🌾 Farmer Government Schemes",
        "title_student_schemes": "🎓 Student Government Schemes",
        "title_women_schemes": "👩 Women Welfare Government Schemes",
        "title_senior_schemes": "👴 Senior Citizen Government Schemes",
        "title_startup_schemes": "🚀 Startup & Business Government Schemes",

        "bc_farmer": "Farmer Schemes",
        "bc_student": "Student Schemes",
        "bc_women": "Women Welfare Schemes",
        "bc_senior": "Senior Citizen Schemes",
        "bc_startup": "Startup & Business Schemes",

        "about_title": "About Us",
        "about_intro_title": "Who We Are",
        "about_p1": "We are a group of students from Parul University...",
        "about_p2": "We realized that many people miss out...",
        "about_p3": "Please note that we are not affiliated...",
        "about_tagline": "Built by students, for citizens.",
        "feat_category_title": "Category-Based Listing",
        "feat_category_desc": "Easily browse schemes...",
        "feat_search_title": "Smart Search & Filter",
        "feat_search_desc": "Find exactly what you need...",
        "feat_link_title": "Direct Access",
        "feat_link_desc": "We provide direct links...",
        "team_title": "Meet Our Team",
        "team_subtitle": "Student-led project...",
        "team_role_leader": "Team Leader",
        "team_role_dev": "Developer",
        "team_role_res": "Researcher",
        "team_role_tester": "Tester",
        "disclaimer_title": "Disclaimer",
        "disclaimer_desc": "This website is an information platform only...",

        // Home Page - Verification
        "ver_title": "Verification Process Before Login",
        "ver_desc": "To ensure security and authenticity, all users must complete this verification process.",
        "ver_step1_title": "1. Login",
        "ver_step1_desc": "Initiate login securely.",
        "ver_step2_title": "2. Mobile Linked",
        "ver_step2_desc": "Verify mobile link with docs.",
        "ver_step3_title": "3. OTP Verification",
        "ver_step3_desc": "Confirm via One-Time Password.",
        "ver_step4_title": "4. Email Match",
        "ver_step4_desc": "Match email with official records.",
        "ver_step5_title": "5. E-KYC Check",
        "ver_step5_desc": "Complete Electronic KYC.",
        "ver_step6_title": "6. Completion",
        "ver_step6_desc": "All steps successful.",
        "ver_step7_title": "7. Result",
        "ver_step7_desc": "Receive eligibility status.",
        "ver_note_1": "Note: Verification time may vary. Results are not always instant.",
        "ver_note_2": "This platform only guides the process. Final verification is handled by official authorities.",

        // Home Page - Eligibility
        "elig_title": "Eligibility Overview",
        "elig_who_title": "Who Is Eligible",
        "elig_who_1": "Indian citizens meeting scheme-specific criteria.",
        "elig_who_2": "Users whose age, income, category, or gender match scheme requirements.",
        "elig_who_3": "Applicants with valid documents (Aadhaar, PAN, ration card, etc.).",
        "elig_who_4": "Mobile number linked with official documents.",
        "elig_not_title": "Who Is Not Eligible",
        "elig_not_1": "Users who do not meet age, income, or category conditions.",
        "elig_not_2": "Applicants with incomplete or invalid documents.",
        "elig_not_3": "Users already benefiting from similar schemes (where applicable).",
        "elig_not_4": "Non-Indian citizens or temporary residents.",
        "elig_note": "Note: Eligibility varies by scheme. This is general guidance.",

        // Home Page - Do's & Don'ts
        "dos_title": "Do's & Don'ts",
        "dos_desc": "Follow these guidelines for a safe and successful application.",
        "dos_card_title": "Do's",
        "dos_1": "Do check eligibility criteria before applying.",
        "dos_2": "Do keep your Aadhaar and PAN updated.",
        "dos_3": "Do link your mobile number with official docs.",
        "dos_4": "Do apply only through official government portals.",
        "dos_5": "Do verify details from trusted sources.",
        "donts_card_title": "Don'ts",
        "donts_1": "Don't share OTPs or passwords with anyone.",
        "donts_2": "Don't apply using fake information.",
        "donts_3": "Don't pay money to middlemen or agents.",
        "donts_4": "Don't rely on unverified websites.",
        "donts_5": "Don't apply multiple times unnecessarily.",
        "dos_disclaimer": "Disclaimer: This is general guidance. Rules may vary by scheme.",

        // Home Page - Why Use
        "why_title": "Why Use SchemeSathi?",
        "why_1_title": "Verified Sources",
        "why_1_desc": "All information is directly sourced from official government portals.",
        "why_2_title": "No Data Collection",
        "why_2_desc": "We do not store your personal data. Your privacy is our priority.",
        "why_3_title": "100% Free",
        "why_3_desc": "Access all information without any hidden charges or logins."
    },
    'gu': {
        "nav_home": "મુખ્ય પૃષ્ઠ",
        "nav_schemes": "યોજનાઓ",
        "nav_categories": "શ્રેણીઓ",
        "nav_about": "અમારા વિશે",
        "btn_view_details": "વિગતો જુઓ",
        "nav_login": "લોગિન",
        "nav_how_it_works": "કેવી રીતે કામ કરે છે",
        "nav_contact": "સંપર્ક",
        "nav_digilocker": "🔐 ડિઝિલોકર",
        "cat_title": "શ્રેણી દ્વારા શોધો",
        "cat_student": "વિદ્યાર્થી યોજનાઓ",
        "cat_farmer": "ખેડૂત યોજનાઓ",
        "cat_women": "મહિલા કલ્યાણ",
        "cat_senior": "વરિષ્ઠ નાગરિક",
        "cat_startup": "સ્ટાર્ટઅપ અને વ્યવસાય",
        "schemes_title": "લોકપ્રિય યોજનાઓ",
        "all_schemes_title": "તમામ સરકારી યોજનાઓ",
        "schemes_by_category_title": "યોજનાઓ -",
        "scheme_1_name": "પ્રધાનમંત્રી જન ધન યોજના",
        "scheme_1_desc": "તમામ ભારતીય નાગરિકોને બેંકિંગ સેવાઓ પ્રદાન કરતો નાણાકીય સમાવેશ કાર્યક્રમ.",
        "scheme_2_name": "મહાત્મા ગાંધી રાષ્ટ્રીય ગ્રામીણ રોજગાર ગેરંટી અધિનિયમ",
        "scheme_2_desc": "ગ્રામીણ પરિવારોને 100 દિવસની ખાતરીપૂર્વકની વેતન રોજગારી પૂરી પાડે છે.",
        "scheme_3_name": "બેટી બચાવો બેટી પઢાવો",
        "scheme_3_desc": "ઘટતા બાળ જાતિ ગુણોત્તર અને છોકરીઓના શિક્ષણને પ્રોત્સાહન આપવા માટેનું અભિયાન.",
        "btn_view": "સરળ સમજૂતી જુઓ",
        "btn_apply": "સત્તાવાર વેબસાઇટ પર અરજી કરો",
        "ai_title": "AI-આધારિત સરળ સમજૂતી",
        "ai_bullet_1": "આ યોજનાનો ઉદ્દેશ બેંક ખાતું ન ધરાવતા નાગરિકોને નાણાકીય સેવાઓ પ્રદાન કરવાનો છે.",
        "ai_bullet_2": "લાયકાતમાં બેંક ખાતું ન ધરાવતા ભારતીય રહેવાસીઓનો સમાવેશ થાય છે.",
        "ai_bullet_3": "લાભોમાં શૂન્ય-બેલેન્સ બચત ખાતું, રુપે ડેબિટ કાર્ડ અને અકસ્માત વીમાનો સમાવેશ થાય છે.",
        "ai_bullet_4": "કોઈપણ બેંક શાખામાં અથવા ઓનલાઈન પોર્ટલ દ્વારા અરજી કરી શકાય છે.",
        "disclaimer": "આ સમજૂતી માત્ર માર્ગદર્શન માટે છે. અંતિમ પાત્રતા સત્તાવાર સરકારી ચકાસણી પર આધારિત છે.",
        "how_title": "કેવી રીતે કામ કરે છે",
        "step_1_title": "યોજના શોધો",
        "step_1_desc": "સંબંધિત યોજનાઓ શોધવા માટે સર્ચ બાર અથવા શ્રેણીઓનો ઉપયોગ કરો.",
        "step_2_title": "Prepare Documents",
        "step_2_desc": "Gather necessary documents like Aadhaar, Income Certificate, etc.",
        "step_3_title": "સત્તાવાર પોર્ટલ પર જાઓ",
        "step_3_desc": "ચકાસાયેલ સરકારી વેબસાઇટ્સ પર સીધી અરજી કરો.",
        "footer_desc": "ભારતીય નાગરિકોને સરકારી યોજનાઓ સમજવામાં મદદ કરતી જાહેર-પ્રભાવ વેબસાઇટ.",
        "footer_hackathon": "હેકાથોન પ્રોજેક્ટ",
        "footer_privacy": "ગોપનીયતા",
        "footer_disclaimer": "અસ્વીકરણ",
        "footer_gov_sources": "સરકારી સ્ત્રોત",
        "footer_note": "આ પ્લેટફોર્મ કોઈપણ સરકારી સત્તાનું પ્રતિનિધિત્વ કરતું નથી.",
        "btn_view_more": "બધી યોજનાઓ જુઓ",
        // Placeholders (GU)
        "footer_quick_links": "Quick Links",
        "footer_imp_links": "Important Links",
        "footer_terms": "Terms & Conditions",
        "footer_official": "Official Government Sources",
        "footer_contact": "Contact & Support",
        "footer_email": "Email:",
        "footer_help_btn": "Visit Help Center",
        "footer_disclaimer_text": "Disclaimer: This is not an official government website. Information is for guidance only.",
        "footer_copyright": "SchemeSathi. Developed by students of Parul University.",

        "login_title": "User Login",
        "lbl_username": "Username / Email / Mobile",
        "lbl_password": "Password",
        "ph_username": "Enter your ID",
        "ph_password": "Enter your password",
        "lbl_remember": "Remember Me",
        "link_forgot_pw": "Forgot Password?",
        "btn_login": "Login",
        "txt_no_account": "Don't have an account?",
        "link_register": "Register Here",

        "cat_startup": "Startup & Business",
        "cat_title": "Explore by Category",

        "filter_title": "Filter Schemes",
        "lbl_category": "Category",
        "lbl_benefit": "Benefit Type",
        "lbl_gender": "Gender",
        "lbl_age_group": "Age Group",
        "opt_all_cat": "All Categories",
        "opt_all_ben": "All Benefits",
        "opt_ben_scholarship": "Scholarship",
        "opt_ben_pension": "Pension",
        "opt_ben_loan": "Loan",
        "opt_ben_insurance": "Insurance",
        "opt_all_gen": "All",
        "opt_male": "Male",
        "opt_female": "Female",
        "opt_all_age": "All Ages",
        "opt_age_student": "Student (< 25)",
        "opt_age_adult": "Adult (25-60)",
        "opt_age_senior": "Senior (60+)",

        "btn_search": "Search",
        "btn_clear_filters": "Clear Filters",
        "ph_search_schemes": "Search schemes...",

        "title_farmer_schemes": "🌾 Farmer Government Schemes",
        "title_student_schemes": "🎓 Student Government Schemes",
        "title_women_schemes": "👩 Women Welfare Government Schemes",
        "title_senior_schemes": "👴 Senior Citizen Government Schemes",
        "title_startup_schemes": "🚀 Startup & Business Government Schemes",

        "bc_farmer": "Farmer Schemes",
        "bc_student": "Student Schemes",
        "bc_women": "Women Welfare Schemes",
        "bc_senior": "Senior Citizen Schemes",
        "bc_startup": "Startup & Business Schemes",

        "about_title": "About Us",
        "about_intro_title": "Who We Are",
        "about_intro_p1": "We are a group of students from Parul University...",
        "about_intro_p2": "We realized that many people miss out...",
        "about_intro_note": "Please note that we are not affiliated...",
        "about_intro_tagline": "Built by students, for citizens.",
        "about_p1": "We are a group of students from Parul University...",
        "about_p2": "We realized that many people miss out...",
        "about_p3": "Please note that we are not affiliated...",
        "about_tagline": "Built by students, for citizens.",
        "feat_category_title": "Category-Based Listing",
        "feat_category_desc": "Easily browse schemes...",
        "feat_search_title": "Smart Search & Filter",
        "feat_search_desc": "Find exactly what you need...",
        "feat_link_title": "Direct Access",
        "feat_link_desc": "We provide direct links...",
        "team_title": "Meet Our Team",
        "team_subtitle": "Student-led project...",
        "team_role_leader": "Team Leader",
        "team_role_dev": "Developer",
        "team_role_res": "Researcher",
        "team_role_tester": "Tester",
        "disclaimer_title": "Disclaimer",
        "disclaimer_desc": "This website is an information platform only...",

        // Login Page Aliases
        "login_forgot": "Forgot Password?",
        "login_no_account": "Don't have an account?",
        "login_signup": "Register Here",

        // Home Page - Verification
        "ver_title": "Verification Process Before Login",
        "ver_desc": "To ensure security and authenticity, all users must complete this verification process.",
        "ver_step1_title": "1. Login",
        "ver_step1_desc": "Initiate login securely.",
        "ver_step2_title": "2. Mobile Linked",
        "ver_step2_desc": "Verify mobile link with docs.",
        "ver_step3_title": "3. OTP Verification",
        "ver_step3_desc": "Confirm via One-Time Password.",
        "ver_step4_title": "4. Email Match",
        "ver_step4_desc": "Match email with official records.",
        "ver_step5_title": "5. E-KYC Check",
        "ver_step5_desc": "Complete Electronic KYC.",
        "ver_step6_title": "6. Completion",
        "ver_step6_desc": "All steps successful.",
        "ver_step7_title": "7. Result",
        "ver_step7_desc": "Receive eligibility status.",
        "ver_note_1": "Note: Verification time may vary. Results are not always instant.",
        "ver_note_2": "This platform only guides the process. Final verification is handled by official authorities.",

        // Home Page - Eligibility
        "elig_title": "Eligibility Overview",
        "elig_who_title": "Who Is Eligible",
        "elig_who_1": "Indian citizens meeting scheme-specific criteria.",
        "elig_who_2": "Users whose age, income, category, or gender match scheme requirements.",
        "elig_who_3": "Applicants with valid documents (Aadhaar, PAN, ration card, etc.).",
        "elig_who_4": "Mobile number linked with official documents.",
        "elig_not_title": "Who Is Not Eligible",
        "elig_not_1": "Users who do not meet age, income, or category conditions.",
        "elig_not_2": "Applicants with incomplete or invalid documents.",
        "elig_not_3": "Users already benefiting from similar schemes (where applicable).",
        "elig_not_4": "Non-Indian citizens or temporary residents.",
        "elig_note": "Note: Eligibility varies by scheme. This is general guidance.",

        // Home Page - Do's & Don'ts
        "dos_title": "Do's & Don'ts",
        "dos_desc": "Follow these guidelines for a safe and successful application.",
        "dos_card_title": "Do's",
        "dos_1": "Do check eligibility criteria before applying.",
        "dos_2": "Do keep your Aadhaar and PAN updated.",
        "dos_3": "Do link your mobile number with official docs.",
        "dos_4": "Do apply only through official government portals.",
        "dos_5": "Do verify details from trusted sources.",
        "donts_card_title": "Don'ts",
        "donts_1": "Don't share OTPs or passwords with anyone.",
        "donts_2": "Don't apply using fake information.",
        "donts_3": "Don't pay money to middlemen or agents.",
        "donts_4": "Don't rely on unverified websites.",
        "donts_5": "Don't apply multiple times unnecessarily.",
        "dos_disclaimer": "Disclaimer: This is general guidance. Rules may vary by scheme.",

        // Home Page - Why Use
        "why_title": "Why Use SchemeSathi?",
        "why_1_title": "Verified Sources",
        "why_1_desc": "All information is directly sourced from official government portals.",
        "why_2_title": "No Data Collection",
        "why_2_desc": "We do not store your personal data. Your privacy is our priority.",
        "why_3_title": "100% Free",
        "why_3_desc": "Access all information without any hidden charges or logins.",

        "msg_no_schemes": "No schemes found matching your criteria.",

        // --- Dynamic Scheme Details (Tags, Eligibility, Benefits) ---
        // Tags
        "tag_scholarship": "Scholarship",
        "tag_student": "Student",
        "tag_merit": "Merit",
        "tag_sc_st_obc": "SC/ST/OBC",
        "tag_women": "Women",
        "tag_technical": "Technical",
        "tag_loan": "Loan",
        "tag_financial": "Financial",
        "tag_farmer": "Farmer",
        "tag_welfare": "Welfare",
        "tag_insurance": "Insurance",
        "tag_agriculture": "Agriculture",
        "tag_soil": "Soil",
        "tag_irrigation": "Irrigation",
        "tag_infrastructure": "Infrastructure",
        "tag_credit": "Credit",
        "tag_girl_child": "Girl Child",
        "tag_lpg": "LPG",
        "tag_bpl": "BPL",
        "tag_empowerment": "Empowerment",
        "tag_savings": "Savings",
        "tag_business": "Business",
        "tag_pension": "Pension",
        "tag_senior": "Senior",
        "tag_social_security": "Social Security",
        "tag_aid": "Aid",
        "tag_innovation": "Innovation",
        "tag_msme": "MSME",
        "tag_sc_st": "SC/ST",
        "tag_employment": "Employment",
        "tag_manufacturing": "Manufacturing",

        // Scheme 101: PM Scholarship Scheme
        "sch_pmss_elig_1": "Wards of Ex-servicemen / Ex-coast guard personnel",
        "sch_pmss_elig_2": "Wards of Police personnel / CAPF / AR personnel",
        "sch_pmss_elig_3": "Must have passed 12th/Diploma/Graduation with min 60% marks",
        "sch_pmss_elig_4": "Admission in professional degree courses (BE, B.Tech, MBBS, etc.)",
        "sch_pmss_ben_1": "₹3000/month for Girls",
        "sch_pmss_ben_2": "₹2500/month for Boys",
        "sch_pmss_ben_3": "Duration: 1 to 5 years depending on the course",

        // Scheme 102: NMMS
        "sch_nmms_elig_1": "Students studying in Class VIII",
        "sch_nmms_elig_2": "Parental income not more than ₹3.50 Lakh per annum",
        "sch_nmms_elig_3": "Minimum 55% marks in Class VII (5% relaxation for SC/ST)",
        "sch_nmms_ben_1": "₹12,000 per annum per student",
        "sch_nmms_ben_2": "Payable for Class IX to XII",

        // Scheme 103: Post Matric
        "sch_postmatric_elig_1": "Student belonging to SC/ST/OBC category",
        "sch_postmatric_elig_2": "Studying in post-matriculation courses",
        "sch_postmatric_elig_3": "Family income limits apply (differs by state and category)",
        "sch_postmatric_ben_1": "Maintenance allowance",
        "sch_postmatric_ben_2": "Reimbursement of compulsory non-refundable fees",
        "sch_postmatric_ben_3": "Study tour charges",
        "sch_postmatric_ben_4": "Thesis typing/printing charges",

        // Scheme 104: Pragati
        "sch_pragati_elig_1": "Two Girl Children per family",
        "sch_pragati_elig_2": "Admitted to First year of Diploma/Degree in AICTE approved institution",
        "sch_pragati_elig_3": "Family income not more than ₹8 Lakh per annum",
        "sch_pragati_ben_1": "₹50,000 per annum for every year of study",
        "sch_pragati_ben_2": "Amount goes towards college fees, books, equipment, etc.",

        // Scheme 105: Vidya Lakshmi
        "sch_vidya_elig_1": "Indian National",
        "sch_vidya_elig_2": "Secured admission to higher education course",
        "sch_vidya_elig_3": "Seeking education loan from banks",
        "sch_vidya_ben_1": "Single application form for multiple banks",
        "sch_vidya_ben_2": "Track loan application status",
        "sch_vidya_ben_3": "Access to National Scholarship Portal",

        // Scheme 201: PM-KISAN
        "sch_pmkisan_elig_1": "Landholding farmer families with cultivable landholding",
        "sch_pmkisan_elig_2": "Must have a valid bank account and Aadhaar",
        "sch_pmkisan_elig_3": "Excludes institutional landholders and high income earners",
        "sch_pmkisan_ben_1": "₹6000 per year in three equal installments",
        "sch_pmkisan_ben_2": "Direct Benefit Transfer (DBT) to bank account",

        // Scheme 202: PMFBY
        "sch_pmfby_elig_1": "Farmers growing notified crops in notified areas",
        "sch_pmfby_elig_2": "Sharecroppers and tenant farmers are also eligible",
        "sch_pmfby_ben_1": "Insurance cover against crop loss due to natural calamities",
        "sch_pmfby_ben_2": "Stabilizes income of farmers",

        // Scheme 203: Soil Health Card
        "sch_soil_elig_1": "All farmers with cultivable land",
        "sch_soil_ben_1": "Soil health report card every 3 years",
        "sch_soil_ben_2": "Expert recommendations on fertilizer usage",
        "sch_soil_ben_3": "Improves crop productivity",

        // Scheme 204: PMKSY
        "sch_pmksy_elig_1": "Farmers with cultivable land",
        "sch_pmksy_elig_2": "Self Help Groups, Joint Liability Groups, Cooperative Societies",
        "sch_pmksy_ben_1": "Subsidy on micro-irrigation systems (Drip/Sprinkler)",
        "sch_pmksy_ben_2": "Assured irrigation source",

        // Scheme 205: KCC
        "sch_kcc_elig_1": "All Farmers - Individuals/Joint borrowers",
        "sch_kcc_elig_2": "Tenant Farmers, Oral Lessees & Share Croppers",
        "sch_kcc_elig_3": "SHGs or Joint Liability Groups of farmers",
        "sch_kcc_ben_1": "Credit for cultivation, post-harvest expenses",
        "sch_kcc_ben_2": "Investment credit for agriculture assets",
        "sch_kcc_ben_3": "Atm enabled RuPay Debit Card",

        // Scheme 301: BBBP
        "sch_bbbp_elig_1": "Families with a girl child",
        "sch_bbbp_elig_2": "Parents of girl children",
        "sch_bbbp_elig_3": "General public (for awareness campaigns)",
        "sch_bbbp_ben_1": "Improved Child Sex Ratio",
        "sch_bbbp_ben_2": "Ensures education and participation of the girl child",
        "sch_bbbp_ben_3": "Prevents gender-biased sex selective elimination",

        // Scheme 302: Ujjwala
        "sch_ujjwala_elig_1": "Adult woman belonging to a BPL household",
        "sch_ujjwala_elig_2": "No LPG connection should exist in the same household",
        "sch_ujjwala_elig_3": "Beneficiary must be listed in SECC 2011 list or other specified categories",
        "sch_ujjwala_ben_1": "Cash assistance for new LPG connection",
        "sch_ujjwala_ben_2": "First refill and Hotplate (Stove) is free",
        "sch_ujjwala_ben_3": "Smoke-free cooking environment",

        // Scheme 303: Mahila Shakti Kendra
        "sch_msk_elig_1": "Rural women",
        "sch_msk_elig_2": "Student volunteers",
        "sch_msk_elig_3": "Community groups",
        "sch_msk_ben_1": "One-stop convergence support services for empowering rural women",
        "sch_msk_ben_2": "Skill development and employment opportunities",
        "sch_msk_ben_3": "Digital literacy",

        // Scheme 304: Sukanya Samriddhi
        "sch_ssy_elig_1": "Girl child below the age of 10 years",
        "sch_ssy_elig_2": "Account can be opened by natural or legal guardian",
        "sch_ssy_elig_3": "Maximum two accounts per family (for two different girl children)",
        "sch_ssy_ben_1": "High interest rate (currently 8.2% p.a.)",
        "sch_ssy_ben_2": "Tax benefits under section 80C",
        "sch_ssy_ben_3": "Maturity amount payable at age 21 of the girl child",

        // Scheme 305: Stand-Up India (Women)
        "sch_standup_w_elig_1": "SC/ST and/or Women entrepreneurs",
        "sch_standup_w_elig_2": "Above 18 years of age",
        "sch_standup_w_elig_3": "Greenfield project (first time venture)",
        "sch_standup_w_ben_1": "Composite loan between ₹10 Lakh and ₹1 Crore",
        "sch_standup_w_ben_2": "Repayable in 7 years",
        "sch_standup_w_ben_3": "Support for setting up business",

        // Scheme 401: PMVVY
        "sch_pmvvy_elig_1": "Senior Citizen (60 years and above)",
        "sch_pmvvy_elig_2": "Policy term: 10 years",
        "sch_pmvvy_elig_3": "Minimum Purchase Price: ₹1,56,658",
        "sch_pmvvy_ben_1": "Assured return of 7.4% p.a. payable monthly",
        "sch_pmvvy_ben_2": "Pension amount: Min ₹1000/month, Max ₹9250/month",
        "sch_pmvvy_ben_3": "Loan facility available after 3 years",

        // Scheme 402: SCSS
        "sch_scss_elig_1": "Individual aged 60 years or more",
        "sch_scss_elig_2": "Retired Civilian Employees above 55 years & below 60 years",
        "sch_scss_elig_3": "Retired Defence Employees above 50 years & below 60 years",
        "sch_scss_ben_1": "High interest rate (currently 8.2% p.a.)",
        "sch_scss_ben_2": "Tax deduction under 80C up to ₹1.5 Lakh",
        "sch_scss_ben_3": "Quarterly interest payment",

        // Scheme 403: APY
        "sch_apy_elig_1": "Indian Citizen aged 18-40 years",
        "sch_apy_elig_2": "Must have a savings bank account",
        "sch_apy_elig_3": "Should not be an income tax payer",
        "sch_apy_ben_1": "Guaranteed pension of ₹1000 to ₹5000 per month after age 60",
        "sch_apy_ben_2": "Government co-contribution for eligible subscribers",
        "sch_apy_ben_3": "Return of corpus to nominees after death",

        // Scheme 404: RVY
        "sch_rvy_elig_1": "Senior Citizen (60+ years)",
        "sch_rvy_elig_2": "Belonging to BPL category",
        "sch_rvy_elig_3": "Suffering from age-related disability/infirmity",
        "sch_rvy_ben_1": "Free distribution of physical aids (Walking sticks, Wheelchairs, Hearing aids, etc.)",
        "sch_rvy_ben_2": "Improves quality of life and independence",

        // Scheme 405: NSAP
        "sch_nsap_elig_1": "Below Poverty Line (BPL) families",
        "sch_nsap_elig_2": "Age 60+ (for Old Age Pension)",
        "sch_nsap_elig_3": "Widows (40-79 years)",
        "sch_nsap_ben_1": "Monthly pension ranging from ₹200 to ₹500 (plus state contribution)",
        "sch_nsap_ben_2": "Financial security associated with old age",
        "sch_nsap_ben_3": "Family benefit on death of primary breadwinner",

        // Scheme 501: Startup India
        "sch_startup_elig_1": "Company age: Less than 10 years",
        "sch_startup_elig_2": "Turnover: Less than ₹100 Crores",
        "sch_startup_elig_3": "Innovative and Scalable business model",
        "sch_startup_ben_1": "Tax exemption for 3 consecutive years",
        "sch_startup_ben_2": "Self-certification compliance under labor/environmental laws",
        "sch_startup_ben_3": "Easy winding up of company",

        // Scheme 502: Mudra
        "sch_mudra_elig_1": "Any Indian Citizen",
        "sch_mudra_elig_2": "Non-Farm income generating activity",
        "sch_mudra_elig_3": "Manufacturing, Processing, Trading or Service sector",
        "sch_mudra_ben_1": "Shishu: Loans up to ₹50,000",
        "sch_mudra_ben_2": "Kishore: Loans ₹50,000 to ₹5 Lakh",
        "sch_mudra_ben_3": "Tarun: Loans ₹5 Lakh to ₹10 Lakh",

        // Scheme 503: Stand-Up India (SC/ST)
        "sch_standup_elig_1": "SC/ST and/or Women entrepreneurs",
        "sch_standup_elig_2": "Above 18 years of age",
        "sch_standup_elig_3": "Greenfield project (First time venture)",
        "sch_standup_ben_1": "Loan from ₹10 Lakh to ₹1 Crore",
        "sch_standup_ben_2": "Repayable in 7 years with moratorium period",
        "sch_standup_ben_3": "Covers 75% of project cost",

        // Scheme 504: PMEGP
        "sch_pmegp_elig_1": "Any individual above 18 years",
        "sch_pmegp_elig_2": "Class VIII pass for projects above ₹10L (Mfg) / ₹5L (Service)",
        "sch_pmegp_elig_3": "Self Help Groups, Societies, Co-ops",
        "sch_pmegp_ben_1": "Subsidy: 15-35% of project cost depending on category/location",
        "sch_pmegp_ben_2": "Max Project Cost: ₹50 Lakh (Mfg) / ₹20 Lakh (Service)",
        "sch_pmegp_ben_3": "Bank Loan for remaining amount",

        // Scheme 505: Make in India
        "sch_makein_elig_1": "Global and Domestic companies",
        "sch_makein_elig_2": "Investors focusing on 27 identified sectors",
        "sch_makein_elig_3": "Startups and MSMEs",
        "sch_makein_ben_1": "Production Linked Incentive (PLI)",
        "sch_makein_ben_2": "Investment facilitation",
        "sch_makein_ben_3": "Ease of doing business reforms",

        // Missing Scheme 5 & 6
        "scheme_5_name": "Pradhan Mantri Awas Yojana",
        "scheme_5_desc": "Aiming to provide affordable housing to the urban and rural poor.",
        "scheme_6_name": "Ayushman Bharat Yojana",
        "scheme_6_desc": "Health insurance cover of INR 5 Lakhs per family per year.",

        // Notices
        "notice_1": "📢 PM Kisan 18th Installment dates announced!",
        "notice_2": "📢 New scholarship scheme for STEM students launched.",
        "notice_3": "📢 Last date for 'Learner\\'s License' application extended till 31st March.",

        // Tags
        "tag_housing": "Housing",
        "tag_urban_rural": "Urban/Rural",
        "tag_health": "Health",
        "tag_insurance": "Insurance",
        "tag_banking": "Banking",
        "tag_general": "General",
        "tag_employment": "Employment",
        "tag_rural": "Rural",
        "tag_women": "Women",
        "tag_education": "Education",
        "tag_farmers": "Farmers",
        "tag_financial": "Financial"
    },
    'hi': {
        "nav_home": "होम",
        "nav_schemes": "योजनाएं",
        "nav_categories": "श्रेणियाँ",
        "nav_about": "हमारे बारे में",
        "nav_how_it_works": "यह कैसे काम करता है",
        "nav_contact": "संपर्क",
        "nav_help": "सहायता और समर्थन",
        "nav_login": "लॉगिन",
        "nav_digilocker": "🔐 डिजिलॉकर",

        // Missing Scheme 5 & 6 (Home Page) - Hindi
        "scheme_5_name": "प्रधानमंत्री आवास योजना",
        "scheme_5_desc": "शहरी और ग्रामीण गरीबों को किफायती आवास प्रदान करना।",
        "scheme_6_name": "आयुष्मान भारत योजना",
        "scheme_6_desc": "प्रति परिवार प्रति वर्ष ₹5 लाख का स्वास्थ्य बीमा कवर।",

        // Notices - Hindi
        "notice_1": "📢 पीएम किसान 18वीं किस्त की तारीखों की घोषणा!",
        "notice_2": "📢 एसटीईएम छात्रों के लिए नई छात्रवृत्ति योजना शुरू।",
        "notice_3": "📢 'लर्नर लाइसेंस' आवेदन की अंतिम तिथि 31 मार्च तक बढ़ाई गई।",

        // Tags (Home Page) - Hindi
        "tag_housing": "आवास",
        "tag_urban_rural": "शहरी/ग्रामीण",
        "tag_health": "स्वास्थ्य",
        "tag_insurance": "बीमा",
        "tag_banking": "बैंकिंग",
        "tag_general": "सामान्य",
        "tag_employment": "रोजगार",
        "tag_rural": "ग्रामीण",
        "tag_women": "महिलाएं",
        "tag_education": "शिक्षा",
        "tag_farmers": "किसान",
        "tag_financial": "वित्तीय",

        // Placeholders for Hindi (using English/Partial Hindi where known)
        "footer_desc": "नागरिकों को सरकारी योजनाओं को आसानी से समझने में मदद करने के लिए एक छात्र-नेतृत्व वाला मंच।",
        "footer_quick_links": "त्वरित लिंक",
        "footer_imp_links": "महत्वपूर्ण लिंक",
        "footer_privacy": "गोपनीयता नीति",
        "footer_disclaimer": "अस्वीकरण",
        "footer_terms": "नियम और शर्तें",
        "footer_official": "आधिकारिक सरकारी स्रोत",
        "footer_contact": "संपर्क और सहायता",
        "footer_email": "ईमेल:",
        "footer_help_btn": "सहायता केंद्र पर जाएं",
        "footer_disclaimer_text": "अस्वीकरण: यह आधिकारिक सरकारी वेबसाइट नहीं है। जानकारी केवल मार्गदर्शन के लिए है।",
        "footer_copyright": "SchemeSathi. पारुल विश्वविद्यालय के छात्रों द्वारा विकसित।",

        "about_intro_desc": "स्कीमसाथी एक समर्पित मंच है जिसे भारतीय नागरिकों को सरकारी योजनाओं को आसानी से खोजने और समझने में मदद करने के लिए डिज़ाइन किया गया है। हम छात्रों, किसानों, महिलाओं, वरिष्ठ नागरिकों और उद्यमियों के लिए प्रासंगिक वित्तीय सहायता और कल्याण कार्यक्रमों को खोजने के लिए एक वन-स्टॉप समाधान के रूप में सेवा प्रदान करते हैं।",
        "feat_category_title": "श्रेणी-आधारित सूची",
        "feat_category_desc": "किसानों, छात्रों और अन्य जैसे विशिष्ट समूहों के लिए तैयार की गई योजनाओं को आसानी से ब्राउज़ करें।",
        "feat_search_title": "स्मार्ट खोज और फ़िल्टर",
        "feat_search_desc": "हमारे उन्नत फ़िल्टरिंग और वास्तविक समय की खोज के साथ वही खोजें जिसकी आपको आवश्यकता है।",
        "feat_link_title": "सीधी पहुंच",
        "feat_link_desc": "हम आधिकारिक सरकारी आवेदन पोर्टलों के लिए सीधे लिंक प्रदान करते हैं।",
        "disclaimer_title": "⚠️ अस्वीकरण",
        "disclaimer_desc": "यह वेबसाइट केवल एक सूचना मंच है। यह व्यक्तिगत डेटा एकत्र नहीं करता है या किसी भी सरकारी प्राधिकरण का प्रतिनिधित्व नहीं करता है। सभी योजना जानकारी सार्वजनिक सरकारी डोमेन से ली गई है।",

        // About Us
        "about_title": "हमारे बारे में",
        "about_intro_title": "हम कौन हैं",
        "about_p1": "हम पारुल विश्वविद्यालय के छात्रों का एक समूह हैं।",
        "about_p2": "हमारा उद्देश्य सरकारी योजनाओं और नागरिकों के बीच की खाई को पाटना है।",
        "about_p3": "कृपया ध्यान दें कि हम किसी भी सरकारी प्राधिकरण से संबद्ध नहीं हैं।",
        "about_tagline": "छात्रों द्वारा निर्मित, नागरिकों के लिए।",
        "team_title": "हमारी टीम से मिलें",
        "team_subtitle": "टीम वर्क और सहयोग के साथ विकसित किया गया छात्र-नेतृत्व वाला प्रोजेक्ट।",
        "team_role_leader": "टीम लीडर और विचार",
        "team_role_dev": "डेवलपर",
        "team_role_res": "शोधकर्ता",
        "team_role_tester": "टेस्टर",

        // Login
        "login_title": "उपयोगकर्ता लॉगिन",
        "lbl_username": "उपयोगकर्ता नाम / ईमेल / मोबाइल",
        "lbl_password": "पासवर्ड",
        "ph_username": "अपनी आईडी दर्ज करें",
        "ph_password": "अपना पासवर्ड दर्ज करें",
        "lbl_remember": "मुझे याद रखें",
        "link_forgot_pw": "पासवर्ड भूल गए?",
        "btn_login": "लॉगिन",
        "txt_no_account": "खाता नहीं है?",
        "link_register": "यहाँ रजिस्टर करें",
        "login_forgot": "पासवर्ड भूल गए?",
        "login_no_account": "खाता नहीं है?",
        "login_signup": "यहाँ रजिस्टर करें",

        "about_intro_p1": "हम पारुल विश्वविद्यालय के छात्रों का एक समूह हैं।",
        "about_intro_p2": "हमारा उद्देश्य सरकारी योजनाओं और नागरिकों के बीच की खाई को पाटना है।",
        "about_intro_note": "कृपया ध्यान दें कि हम किसी भी सरकारी प्राधिकरण से संबद्ध नहीं हैं।",
        "about_intro_tagline": "छात्रों द्वारा निर्मित, नागरिकों के लिए।",
        "help_title": "सहायता और समर्थन",
        "help_subtitle": "हमारी टीम से सहायता प्राप्त करने के लिए निम्नलिखित विकल्प चुनें।",
        "help_phone": "फोन सहायता",
        "help_email": "ईमेल सहायता",
        "help_faq": "अक्सर पूछे जाने वाले प्रश्न",
        "help_faq_desc": "आम सवालों के जवाब पाएं",
        "help_feedback": "प्रतिक्रिया भेजें",
        "help_feedback_desc": "अपने सुझाव साझा करें",
        "help_chat": "लाइव चैट",
        "help_chat_desc": "हमारे समर्थन कार्यकारी के साथ चैट करें",

        // Categories
        "cat_title": "श्रेणी के अनुसार खोजें",
        "cat_student": "छात्र योजनाएं",
        "cat_farmer": "किसान योजनाएं",
        "cat_women": "महिला कल्याण",
        "cat_senior": "वरिष्ठ नागरिक",
        "cat_startup": "स्टार्टअप और व्यवसाय",

        // Schemes Page
        "all_schemes_title": "सभी सरकारी योजनाएं",
        "filter_title": "योजनाएं फ़िल्टर करें",
        "lbl_category": "श्रेणी",
        "lbl_benefit": "लाभ प्रकार",
        "lbl_gender": "लिंग",
        "lbl_age_group": "आयु समूह",
        "opt_all_cat": "सभी श्रेणियां",
        "opt_all_ben": "सभी लाभ",
        "opt_all_gen": "सभी",
        "opt_all_age": "सभी आयु",
        "btn_search": "खोजें",
        "btn_clear_filters": "फ़िल्टर साफ़ करें",
        "ph_search_schemes": "योजनाएं खोजें...",

        // Titles
        "title_farmer_schemes": "🌾 किसान सरकारी योजनाएं",
        "title_student_schemes": "🎓 छात्र सरकारी योजनाएं",
        "title_women_schemes": "👩 महिला कल्याण सरकारी योजनाएं",
        "title_senior_schemes": "👴 वरिष्ठ नागरिक सरकारी योजनाएं",
        "title_startup_schemes": "🚀 स्टार्टअप और व्यवसाय सरकारी योजनाएं",

        // Breadcrumbs
        "bc_farmer": "किसान योजनाएं",
        "bc_student": "छात्र योजनाएं",
        "bc_women": "महिला कल्याण योजनाएं",
        "bc_senior": "वरिष्ठ नागरिक योजनाएं",
        "bc_startup": "स्टार्टअप और व्यवसाय योजनाएं",
        "schemes_title": "लोकप्रिय योजनाएं",
        "schemes_by_category_title": "योजनाएं -",
        "scheme_1_name": "प्रधानमंत्री जन धन योजना",
        "scheme_1_desc": "सभी भारतीय नागरिकों को बैंकिंग सेवाएं प्रदान करने वाला एक वित्तीय समावेशन कार्यक्रम।",
        "scheme_2_name": "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम",
        "scheme_2_desc": "ग्रामीण परिवारों को 100 दिनों का गारंटीकृत मजदूरी रोजगार प्रदान करता है।",
        "scheme_3_name": "बेटी बचाओ बेटी पढ़ाओ",
        "scheme_3_desc": "गिरते बाल लिंगानुपात को संबोधित करने और लड़कियों की शिक्षा को बढ़ावा देने के लिए एक अभियान।",
        "scheme_4_name": "पीएम-किसान सम्मान निधि",
        "scheme_4_desc": "किसान परिवारों को वित्तीय सहायता।",
        "btn_view": "सरल विवरण देखें",
        "btn_view_details": "विवरण देखें",
        "btn_apply": "आधिकारिक वेबसाइट पर आवेदन करें",
        "ai_title": "AI-आधारित सरल विवरण",
        "ai_bullet_1": "इस योजना का उद्देश्य उन नागरिकों को वित्तीय सेवाएं प्रदान करना है जिनके पास बैंक खाता नहीं है।",
        "ai_bullet_2": "पात्रता में वे भारतीय निवासी शामिल हैं जिनके पास बैंक खाता नहीं है।",
        "ai_bullet_3": "लाभों में शून्य-शेष बचत खाता, रुपे डेबिट कार्ड और दुर्घटना बीमा शामिल हैं।",
        "ai_bullet_4": "आवेदन किसी भी बैंक शाखा में या ऑनलाइन पोर्टल के माध्यम से किया जा सकता है।",
        "disclaimer": "यह विवरण केवल मार्गदर्शन के लिए है। अंतिम पात्रता आधिकारिक सरकारी सत्यापन पर निर्भर करती है।",
        "how_title": "यह कैसे काम करता है",
        "step_1_title": "योजना खोजें या चुनें",
        "step_1_desc": "प्रासंगिक योजनाएं खोजने के लिए खोज पट्टी या श्रेणियों का उपयोग करें।",
        "step_2_title": "दस्तावेज़ तैयार करें",
        "step_2_desc": "आवश्यक दस्तावेज़ जैसे आधार, आय प्रमाण पत्र आदि एकत्र करें।",
        "step_3_title": "आधिकारिक पोर्टल पर जाएं",
        "step_3_desc": "सत्यापित सरकारी वेबसाइटों पर सीधे आवेदन करें।",
        "btn_view_more": "सभी योजनाएं देखें",
        "msg_login_success": "लॉगिन सफल! पुनर्निर्देशित किया जा रहा है...",

        // Dynamic Scheme Details (Tags, Eligibility, Benefits) - Hindi
        "tag_scholarship": "छात्रवृत्ति",
        "tag_merit": "मेरिट",
        "tag_sc_st_obc": "SC/ST/OBC",
        "tag_technical": "तकनीकी",
        "tag_loan": "ऋण",
        "tag_credit": "क्रेडिट",
        "tag_girl_child": "बालिका",
        "tag_lpg": "रसोई गैस",
        "tag_bpl": "BPL",
        "tag_empowerment": "सशक्तिकरण",
        "tag_savings": "बचत",
        "tag_pension": "पेंशन",
        "tag_senior": "वरिष्ठ",
        "tag_social_security": "सामाजिक सुरक्षा",
        "tag_aid": "सहायता",
        "tag_innovation": "नवाचार",
        "tag_msme": "MSME",
        "tag_sc_st": "SC/ST",
        "tag_manufacturing": "विनिर्माण"
    }
};

function loadTranslations(lang) {
    if (translations[lang]) return translations[lang]; // Return cached if available
    return translations['en']; // Fallback
}

function changeLanguage(lang) {
    if (!supportedLanguages.includes(lang)) return;

    const data = loadTranslations(lang);
    if (!data) return;

    currentLanguage = lang;
    localStorage.setItem("selectedLanguage", lang);

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Update Text Content
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (data[key]) {
            // Handle input placeholders
            if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                element.placeholder = data[key];
            } else {
                element.innerText = data[key];
            }
        }
    });

    // Update Placeholder attributes explicitly labeled with data-i18n-placeholder
    const placeholderElements = document.querySelectorAll("[data-i18n-placeholder]");
    placeholderElements.forEach(element => {
        const key = element.getAttribute("data-i18n-placeholder");
        if (data[key]) {
            element.placeholder = data[key];
        }
    });

    // Update Tags (New Logic)
    const tagElements = document.querySelectorAll("[data-i18n-tags]");
    tagElements.forEach(element => {
        const keys = element.getAttribute("data-i18n-tags").split(',');
        const translatedTags = keys.map(key => {
            const text = data[key] ? data[key] : key; // Fallback to key if not found
            // Clean key if it was a fallback (remove 'tag_' prefix just in case for cleaner display)
            // But here we rely on the translations object having the full text
            return `<span class="tag">${text}</span>`;
        }).join(' ');
        element.innerHTML = translatedTags;
    });

    // Update Selector Value (if exists)
    const selector = document.getElementById("language-selector");
    if (selector) selector.value = lang;

    // Dispatch event for other components if needed
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
}

function detectLanguage() {
    const savedLang = localStorage.getItem("selectedLanguage");
    if (savedLang && supportedLanguages.includes(savedLang)) {
        return savedLang;
    }

    const browserLang = navigator.language.split('-')[0];
    if (supportedLanguages.includes(browserLang)) {
        return browserLang;
    }

    return 'en'; // Default fallback
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    // Init Carousel
    initCarousel();

    // Init Language
    const initialLang = detectLanguage();
    changeLanguage(initialLang);


    // Active Link Highlighting
    const currentPage = window.location.pathname.split("/").pop() || "govt_scheme.html";
    const navLinks = document.querySelectorAll('.nav-links li a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Initialize Schemes Grid if on schemes page
    if (document.getElementById('schemeGrid')) {

        // Special Logic for dedicated "Student Schemes" page
        if (window.location.pathname.includes('student_schemes.html')) {
            const studentSchemes = schemesData.filter(s => s.category.some(c => c === 'student' || c === 'education'));
            renderSchemes(studentSchemes);
        }
        // Special Logic for dedicated "Farmer Schemes" page 
        else if (window.location.pathname.includes('farmer_schemes.html')) {
            const farmerSchemes = schemesData.filter(s => s.category.some(c => c === 'farmer' || c === 'agriculture'));
            renderSchemes(farmerSchemes);
        }
        // Special Logic for dedicated "Women Welfare Schemes" page
        else if (window.location.pathname.includes('women_schemes.html')) {
            const womenSchemes = schemesData.filter(s => s.category.some(c => c === 'women' || c === 'welfare'));
            renderSchemes(womenSchemes);
        }
        // Special Logic for dedicated "Senior Citizen Schemes" page
        else if (window.location.pathname.includes('senior_schemes.html')) {
            const seniorSchemes = schemesData.filter(s => s.category.some(c => c === 'senior' || c === 'pension' || c === 'welfare'));
            renderSchemes(seniorSchemes);
        }
        // Special Logic for dedicated "Startup/Business Schemes" page
        else if (window.location.pathname.includes('startup_schemes.html')) {
            const startupSchemes = schemesData.filter(s => s.category.some(c => c === 'startup' || c === 'business' || c === 'finance'));
            renderSchemes(startupSchemes);
        }
        // Logic for general Search/Filter page
        else {
            renderSchemes(schemesData);

            // Add event listeners to filters
            ['filterGender', 'filterAge', 'filterCategory', 'filterMarital'].forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.addEventListener('change', filterSchemes);
                    el.addEventListener('keyup', filterSchemes); // For age input
                }
            });

            // Check for URL parameters (category)
            const urlParams = new URLSearchParams(window.location.search);
            const categoryParam = urlParams.get('category');
            if (categoryParam) {
                const catSelect = document.getElementById('filterCategory');
                let matched = false;

                if (catSelect) {
                    // Try to match with Social Category Dropdown
                    for (let option of catSelect.options) {
                        if (option.value.toLowerCase() === categoryParam.toLowerCase()) {
                            catSelect.value = option.value;
                            matched = true;
                            break;
                        }
                    }
                }

                // If not a Social Category (e.g., 'student', 'farmer'), set it as a Search filter
                if (!matched && document.getElementById('schemeSearch')) {
                    document.getElementById('schemeSearch').value = categoryParam;
                }

                filterSchemes(); // Apply filter
            }
        }
    }
});



// --- Scheme Data & Filtering Logic ---
const schemesData = [
    // --- Students ---
    {
        id: 101,
        name: "PM Scholarship Scheme",
        desc: "Financial help for higher studies for wards of ex-servicemen/police.",
        tags: ["Scholarship", "Student"],
        category: ["student", "education"],
        gender: "All",
        ageMin: 17,
        ageMax: 27,
        maritalStatus: "Single",
        link: "https://www.desw.gov.in/scholarship",
        i18n_name: "sch_pmss_name",
        i18n_desc: "sch_pmss_desc",
        i18n_tags: ["tag_scholarship", "tag_student"],
        eligibility: [
            "Wards of Ex-servicemen / Ex-coast guard personnel",
            "Wards of Police personnel / CAPF / AR personnel",
            "Must have passed 12th/Diploma/Graduation with min 60% marks",
            "Admission in professional degree courses (BE, B.Tech, MBBS, etc.)"
        ],
        i18n_eligibility: [
            "sch_pmss_elig_1",
            "sch_pmss_elig_2",
            "sch_pmss_elig_3",
            "sch_pmss_elig_4"
        ],
        benefits: [
            "₹3000/month for Girls",
            "₹2500/month for Boys",
            "Duration: 1 to 5 years depending on the course"
        ],
        i18n_benefits: [
            "sch_pmss_ben_1",
            "sch_pmss_ben_2",
            "sch_pmss_ben_3"
        ]
    },
    {
        id: 102,
        name: "National Means-cum-Merit Scholarship (NMMS)",
        desc: "Scholarship for meritorious students of economically weaker sections to arrest dropout at class VIII.",
        tags: ["Scholarship", "Student", "Merit"],
        category: ["student", "education"],
        gender: "All",
        ageMin: 12,
        ageMax: 16,
        maritalStatus: "Single",
        link: "https://scholarships.gov.in/",
        i18n_name: "sch_nmms_name",
        i18n_desc: "sch_nmms_desc",
        i18n_tags: ["tag_scholarship", "tag_student", "tag_merit"],
        eligibility: [
            "Students studying in Class VIII",
            "Parental income not more than ₹3.50 Lakh per annum",
            "Minimum 55% marks in Class VII (5% relaxation for SC/ST)"
        ],
        i18n_eligibility: [
            "sch_nmms_elig_1",
            "sch_nmms_elig_2",
            "sch_nmms_elig_3"
        ],
        benefits: [
            "₹12,000 per annum per student",
            "Payable for Class IX to XII"
        ],
        i18n_benefits: [
            "sch_nmms_ben_1",
            "sch_nmms_ben_2"
        ]
    },
    {
        id: 103,
        name: "Post Matric Scholarship",
        desc: "Financial assistance for SC/ST/OBC students studying at post-matriculation or post-secondary stage.",
        tags: ["Scholarship", "SC/ST/OBC"],
        category: ["student", "education", "sc", "st", "obc"],
        gender: "All",
        ageMin: 16,
        ageMax: 35,
        maritalStatus: "All",
        link: "https://scholarships.gov.in/",
        i18n_name: "sch_postmatric_name",
        i18n_desc: "sch_postmatric_desc",
        i18n_tags: ["tag_scholarship", "tag_sc_st_obc"],
        eligibility: [
            "Student belonging to SC/ST/OBC category",
            "Studying in post-matriculation courses",
            "Family income limits apply (differs by state and category)"
        ],
        i18n_eligibility: [
            "sch_postmatric_elig_1",
            "sch_postmatric_elig_2",
            "sch_postmatric_elig_3"
        ],
        benefits: [
            "Maintenance allowance",
            "Reimbursement of compulsory non-refundable fees",
            "Study tour charges",
            "Thesis typing/printing charges"
        ],
        i18n_benefits: [
            "sch_postmatric_ben_1",
            "sch_postmatric_ben_2",
            "sch_postmatric_ben_3",
            "sch_postmatric_ben_4"
        ]
    },
    {
        id: 104,
        name: "AICTE Pragati Scholarship",
        desc: "Scholarship scheme for girl students pursuing technical education.",
        tags: ["Scholarship", "Women", "Technical"],
        category: ["student", "education", "women"],
        gender: "Female",
        ageMin: 17,
        ageMax: 25,
        maritalStatus: "All",
        link: "https://www.aicte-india.org/schemes/students-development-schemes/Pragati",
        i18n_name: "sch_pragati_name",
        i18n_desc: "sch_pragati_desc",
        i18n_tags: ["tag_scholarship", "tag_women", "tag_technical"],
        eligibility: [
            "Two Girl Children per family",
            "Admitted to First year of Diploma/Degree in AICTE approved institution",
            "Family income not more than ₹8 Lakh per annum"
        ],
        i18n_eligibility: [
            "sch_pragati_elig_1",
            "sch_pragati_elig_2",
            "sch_pragati_elig_3"
        ],
        benefits: [
            "₹50,000 per annum for every year of study",
            "Amount goes towards college fees, books, equipment, etc."
        ],
        i18n_benefits: [
            "sch_pragati_ben_1",
            "sch_pragati_ben_2"
        ]
    },
    {
        id: 105,
        name: "Vidya Lakshmi Portal",
        desc: "A single window for students to access information and apply for educational loans.",
        tags: ["Loan", "Student"],
        category: ["student", "education"],
        gender: "All",
        ageMin: 16,
        ageMax: 40,
        maritalStatus: "All",
        link: "https://www.vidyalakshmi.co.in/",
        i18n_name: "sch_vidya_name",
        i18n_desc: "sch_vidya_desc",
        i18n_tags: ["tag_loan", "tag_student"],
        eligibility: [
            "Indian National",
            "Secured admission to higher education course",
            "Seeking education loan from banks"
        ],
        i18n_eligibility: [
            "sch_vidya_elig_1",
            "sch_vidya_elig_2",
            "sch_vidya_elig_3"
        ],
        benefits: [
            "Single application form for multiple banks",
            "Track loan application status",
            "Access to National Scholarship Portal"
        ],
        i18n_benefits: [
            "sch_vidya_ben_1",
            "sch_vidya_ben_2",
            "sch_vidya_ben_3"
        ]
    },

    // --- Farmers ---
    {
        id: 201,
        name: "PM-KISAN Yojana",
        desc: "Income support of ₹6000 per year for all landholding farmer families.",
        tags: ["Financial", "Farmer", "Welfare"],
        category: ["farmer", "agriculture", "welfare"],
        gender: "All",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://pmkisan.gov.in/",
        i18n_name: "sch_pmkisan_name",
        i18n_desc: "sch_pmkisan_desc",
        i18n_tags: ["tag_financial", "tag_farmer", "tag_welfare"],
        eligibility: [
            "Landholding farmer families with cultivable landholding",
            "Must have a valid bank account and Aadhaar",
            "Excludes institutional landholders and high income earners"
        ],
        i18n_eligibility: [
            "sch_pmkisan_elig_1",
            "sch_pmkisan_elig_2",
            "sch_pmkisan_elig_3"
        ],
        benefits: [
            "₹6000 per year in three equal installments",
            "Direct Benefit Transfer (DBT) to bank account"
        ],
        i18n_benefits: [
            "sch_pmkisan_ben_1",
            "sch_pmkisan_ben_2"
        ]
    },
    {
        id: 202,
        name: "Pradhan Mantri Fasal Bima Yojana",
        desc: "Crop insurance scheme providing financial support to farmers suffering crop loss/damage.",
        tags: ["Insurance", "Farmer"],
        category: ["farmer", "agriculture", "insurance"],
        gender: "All",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://pmfby.gov.in/",
        i18n_name: "sch_pmfby_name",
        i18n_desc: "sch_pmfby_desc",
        i18n_tags: ["tag_insurance", "tag_farmer"],
        eligibility: [
            "Farmers growing notified crops in notified areas",
            "Sharecroppers and tenant farmers are also eligible"
        ],
        i18n_eligibility: [
            "sch_pmfby_elig_1",
            "sch_pmfby_elig_2"
        ],
        benefits: [
            "Insurance cover against crop loss due to natural calamities",
            "Stabilizes income of farmers"
        ],
        i18n_benefits: [
            "sch_pmfby_ben_1",
            "sch_pmfby_ben_2"
        ]
    },
    {
        id: 203,
        name: "Soil Health Card Scheme",
        desc: "Scheme to issue soil health cards to farmers carrying crop-wise recommendations of nutrients.",
        tags: ["Agriculture", "Soil"],
        category: ["farmer", "agriculture"],
        gender: "All",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://soilhealth.dac.gov.in/",
        i18n_name: "sch_soil_name",
        i18n_desc: "sch_soil_desc",
        i18n_tags: ["tag_agriculture", "tag_soil"],
        eligibility: [
            "All farmers with cultivable land"
        ],
        i18n_eligibility: [
            "sch_soil_elig_1"
        ],
        benefits: [
            "Soil health report card every 3 years",
            "Expert recommendations on fertilizer usage",
            "Improves crop productivity"
        ],
        i18n_benefits: [
            "sch_soil_ben_1",
            "sch_soil_ben_2",
            "sch_soil_ben_3"
        ]
    },
    {
        id: 204,
        name: "PM Krishi Sinchai Yojana",
        desc: "Scheme to extend the coverage of irrigation and improve water use efficiency (More crop per drop).",
        tags: ["Irrigation", "Farmer", "Infrastructure"],
        category: ["farmer", "agriculture"],
        gender: "All",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://pmksy.gov.in/",
        i18n_name: "sch_pmksy_name",
        i18n_desc: "sch_pmksy_desc",
        i18n_tags: ["tag_irrigation", "tag_farmer", "tag_infrastructure"],
        eligibility: [
            "Farmers with cultivable land",
            "Self Help Groups, Joint Liability Groups, Cooperative Societies"
        ],
        i18n_eligibility: [
            "sch_pmksy_elig_1",
            "sch_pmksy_elig_2"
        ],
        benefits: [
            "Subsidy on micro-irrigation systems (Drip/Sprinkler)",
            "Assured irrigation source"
        ],
        i18n_benefits: [
            "sch_pmksy_ben_1",
            "sch_pmksy_ben_2"
        ]
    },
    {
        id: 205,
        name: "Kisan Credit Card (KCC)",
        desc: "Provides adequate and timely credit support to farmers for their cultivation and other needs.",
        tags: ["Loan", "Credit", "Farmer"],
        category: ["farmer", "agriculture"],
        gender: "All",
        ageMin: 18,
        ageMax: 70, // Typically max 70 for loans
        maritalStatus: "All",
        link: "https://www.myscheme.gov.in/schemes/kcc",
        i18n_name: "sch_kcc_name",
        i18n_desc: "sch_kcc_desc",
        i18n_tags: ["tag_loan", "tag_credit", "tag_farmer"],
        eligibility: [
            "All Farmers - Individuals/Joint borrowers",
            "Tenant Farmers, Oral Lessees & Share Croppers",
            "SHGs or Joint Liability Groups of farmers"
        ],
        i18n_eligibility: [
            "sch_kcc_elig_1",
            "sch_kcc_elig_2",
            "sch_kcc_elig_3"
        ],
        benefits: [
            "Credit for cultivation, post-harvest expenses",
            "Investment credit for agriculture assets",
            "Atm enabled RuPay Debit Card"
        ],
        i18n_benefits: [
            "sch_kcc_ben_1",
            "sch_kcc_ben_2",
            "sch_kcc_ben_3"
        ]
    },

    // --- Women ---
    {
        id: 301,
        name: "Beti Bachao Beti Padhao",
        desc: "Campaign to generate awareness and improve the efficiency of welfare services intended for girls.",
        tags: ["Women", "Girl Child"],
        category: ["women", "welfare", "student"],
        gender: "Female",
        ageMin: 0,
        ageMax: 100,
        maritalStatus: "Single",
        link: "https://wcd.nic.in/bbbp-schemes",
        i18n_name: "sch_bbbp_name",
        i18n_desc: "sch_bbbp_desc",
        i18n_tags: ["tag_women", "tag_girl_child"],
        eligibility: [
            "Families with a girl child",
            "Parents of girl children",
            "General public (for awareness campaigns)"
        ],
        i18n_eligibility: [
            "sch_bbbp_elig_1",
            "sch_bbbp_elig_2",
            "sch_bbbp_elig_3"
        ],
        benefits: [
            "Improved Child Sex Ratio",
            "Ensures education and participation of the girl child",
            "Prevents gender-biased sex selective elimination"
        ],
        i18n_benefits: [
            "sch_bbbp_ben_1",
            "sch_bbbp_ben_2",
            "sch_bbbp_ben_3"
        ]
    },
    {
        id: 302,
        name: "Pradhan Mantri Ujjwala Yojana",
        desc: "Scheme for providing free LPG connections to women from BPL households.",
        tags: ["LPG", "Women", "BPL"],
        category: ["women", "welfare"],
        gender: "Female",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://www.pmuy.gov.in/",
        i18n_name: "sch_ujjwala_name",
        i18n_desc: "sch_ujjwala_desc",
        i18n_tags: ["tag_lpg", "tag_women", "tag_bpl"],
        eligibility: [
            "Adult woman belonging to a BPL household",
            "No LPG connection should exist in the same household",
            "Beneficiary must be listed in SECC 2011 list or other specified categories"
        ],
        i18n_eligibility: [
            "sch_ujjwala_elig_1",
            "sch_ujjwala_elig_2",
            "sch_ujjwala_elig_3"
        ],
        benefits: [
            "Cash assistance for new LPG connection",
            "First refill and Hotplate (Stove) is free",
            "Smoke-free cooking environment"
        ],
        i18n_benefits: [
            "sch_ujjwala_ben_1",
            "sch_ujjwala_ben_2",
            "sch_ujjwala_ben_3"
        ]
    },
    {
        id: 303,
        name: "Mahila Shakti Kendra",
        desc: "Empowering rural women through community participation and providing opportunities for development.",
        tags: ["Women", "Empowerment"],
        category: ["women", "welfare"],
        gender: "Female",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://wcd.nic.in/schemes/mahila-shakti-kendra-msk",
        i18n_name: "sch_msk_name",
        i18n_desc: "sch_msk_desc",
        i18n_tags: ["tag_women", "tag_empowerment"],
        eligibility: [
            "Rural women",
            "Student volunteers",
            "Community groups"
        ],
        i18n_eligibility: [
            "sch_msk_elig_1",
            "sch_msk_elig_2",
            "sch_msk_elig_3"
        ],
        benefits: [
            "One-stop convergence support services for empowering rural women",
            "Skill development and employment opportunities",
            "Digital literacy"
        ],
        i18n_benefits: [
            "sch_msk_ben_1",
            "sch_msk_ben_2",
            "sch_msk_ben_3"
        ]
    },
    {
        id: 304,
        name: "Sukanya Samriddhi Yojana",
        desc: "A small deposit scheme for the girl child launched as a part of the 'Beti Bachao Beti Padhao' campaign.",
        tags: ["Savings", "Girl Child"],
        category: ["women", "financial", "savings"],
        gender: "Female",
        ageMin: 0,
        ageMax: 10, // Account opening limit
        maritalStatus: "Single",
        link: "https://www.nsiindia.gov.in/",
        i18n_name: "sch_ssy_name",
        i18n_desc: "sch_ssy_desc",
        i18n_tags: ["tag_savings", "tag_girl_child"],
        eligibility: [
            "Girl child below the age of 10 years",
            "Account can be opened by natural or legal guardian",
            "Maximum two accounts per family (for two different girl children)"
        ],
        i18n_eligibility: [
            "sch_ssy_elig_1",
            "sch_ssy_elig_2",
            "sch_ssy_elig_3"
        ],
        benefits: [
            "High interest rate (currently 8.2% p.a.)",
            "Tax benefits under section 80C",
            "Maturity amount payable at age 21 of the girl child"
        ],
        i18n_benefits: [
            "sch_ssy_ben_1",
            "sch_ssy_ben_2",
            "sch_ssy_ben_3"
        ]
    },
    {
        id: 305,
        name: "Stand-Up India (Women)",
        desc: "Bank loans between 10 lakh and 1 Crore for at least one SC/ST or woman borrower per bank branch.",
        tags: ["Business", "Loan", "Women"],
        category: ["women", "business", "startup"],
        gender: "Female",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://www.standupmitra.in/",
        i18n_name: "sch_standup_w_name",
        i18n_desc: "sch_standup_w_desc",
        i18n_tags: ["tag_business", "tag_loan", "tag_women"],
        eligibility: [
            "SC/ST and/or Women entrepreneurs",
            "Above 18 years of age",
            "Greenfield project (first time venture)"
        ],
        i18n_eligibility: [
            "sch_standup_w_elig_1",
            "sch_standup_w_elig_2",
            "sch_standup_w_elig_3"
        ],
        benefits: [
            "Composite loan between ₹10 Lakh and ₹1 Crore",
            "Repayable in 7 years",
            "Support for setting up business"
        ],
        i18n_benefits: [
            "sch_standup_w_ben_1",
            "sch_standup_w_ben_2",
            "sch_standup_w_ben_3"
        ]
    },

    // --- Senior Citizens ---
    {
        id: 401,
        name: "Pradhan Mantri Vaya Vandana Yojana (PMVVY)",
        desc: "Pension Scheme exclusively for senior citizens aged 60 years and above.",
        tags: ["Pension", "Senior", "Insurance"],
        category: ["senior", "pension"],
        gender: "All",
        ageMin: 60,
        ageMax: 120,
        maritalStatus: "All",
        link: "https://licindia.in/",
        i18n_name: "sch_pmvvy_name",
        i18n_desc: "sch_pmvvy_desc",
        i18n_tags: ["tag_pension", "tag_senior", "tag_insurance"],
        eligibility: [
            "Senior Citizen (60 years and above)",
            "Policy term: 10 years",
            "Minimum Purchase Price: ₹1,56,658"
        ],
        i18n_eligibility: [
            "sch_pmvvy_elig_1",
            "sch_pmvvy_elig_2",
            "sch_pmvvy_elig_3"
        ],
        benefits: [
            "Assured return of 7.4% p.a. payable monthly",
            "Pension amount: Min ₹1000/month, Max ₹9250/month",
            "Loan facility available after 3 years"
        ],
        i18n_benefits: [
            "sch_pmvvy_ben_1",
            "sch_pmvvy_ben_2",
            "sch_pmvvy_ben_3"
        ]
    },
    {
        id: 402,
        name: "Senior Citizen Savings Scheme (SCSS)",
        desc: "Govt-backed savings scheme with high-interest rate for seniors aged 60+.",
        tags: ["Savings", "Senior"],
        category: ["senior", "financial"],
        gender: "All",
        ageMin: 60,
        ageMax: 120,
        maritalStatus: "All",
        link: "https://www.nsiindia.gov.in/",
        i18n_name: "sch_scss_name",
        i18n_desc: "sch_scss_desc",
        i18n_tags: ["tag_savings", "tag_senior"],
        eligibility: [
            "Individual aged 60 years or more",
            "Retired Civilian Employees above 55 years & below 60 years",
            "Retired Defence Employees above 50 years & below 60 years"
        ],
        i18n_eligibility: [
            "sch_scss_elig_1",
            "sch_scss_elig_2",
            "sch_scss_elig_3"
        ],
        benefits: [
            "High interest rate (currently 8.2% p.a.)",
            "Tax deduction under 80C up to ₹1.5 Lakh",
            "Quarterly interest payment"
        ],
        i18n_benefits: [
            "sch_scss_ben_1",
            "sch_scss_ben_2",
            "sch_scss_ben_3"
        ]
    },
    {
        id: 403,
        name: "Atal Pension Yojana",
        desc: "A pension scheme for citizens of India, focused on the unorganized sector workers.",
        tags: ["Pension", "Social Security"],
        category: ["senior", "pension", "general"],
        gender: "All",
        ageMin: 18,
        ageMax: 40, // Entry age
        maritalStatus: "All",
        link: "https://npscra.nsdl.co.in/scheme-details.php",
        i18n_name: "sch_apy_name",
        i18n_desc: "sch_apy_desc",
        i18n_tags: ["tag_pension", "tag_social_security"],
        eligibility: [
            "Indian Citizen aged 18-40 years",
            "Must have a savings bank account",
            "Should not be an income tax payer"
        ],
        i18n_eligibility: [
            "sch_apy_elig_1",
            "sch_apy_elig_2",
            "sch_apy_elig_3"
        ],
        benefits: [
            "Guaranteed pension of ₹1000 to ₹5000 per month after age 60",
            "Government co-contribution for eligible subscribers",
            "Return of corpus to nominees after death"
        ],
        i18n_benefits: [
            "sch_apy_ben_1",
            "sch_apy_ben_2",
            "sch_apy_ben_3"
        ]
    },
    {
        id: 404,
        name: "Rashtriya Vayoshri Yojana",
        desc: "Scheme for providing physical aids and assisted-living devices for Senior Citizens belonging to BPL category.",
        tags: ["Aid", "Senior", "BPL"],
        category: ["senior", "welfare", "bpl"],
        gender: "All",
        ageMin: 60,
        ageMax: 120,
        maritalStatus: "All",
        link: "https://socialjustice.gov.in/schemes/28",
        i18n_name: "sch_rvy_name",
        i18n_desc: "sch_rvy_desc",
        i18n_tags: ["tag_aid", "tag_senior", "tag_bpl"],
        eligibility: [
            "Senior Citizen (60+ years)",
            "Belonging to BPL category",
            "Suffering from age-related disability/infirmity"
        ],
        i18n_eligibility: [
            "sch_rvy_elig_1",
            "sch_rvy_elig_2",
            "sch_rvy_elig_3"
        ],
        benefits: [
            "Free distribution of physical aids (Walking sticks, Wheelchairs, Hearing aids, etc.)",
            "Improves quality of life and independence"
        ],
        i18n_benefits: [
            "sch_rvy_ben_1",
            "sch_rvy_ben_2"
        ]
    },
    {
        id: 405,
        name: "National Social Assistance Programme (NSAP)",
        desc: "Welfare programme comprising of many pension schemes for the elderly, widows and disabled.",
        tags: ["Pension", "Welfare"],
        category: ["senior", "pension"],
        gender: "All",
        ageMin: 60,
        ageMax: 120,
        maritalStatus: "All",
        link: "https://nsap.nic.in/",
        i18n_name: "sch_nsap_name",
        i18n_desc: "sch_nsap_desc",
        i18n_tags: ["tag_pension", "tag_welfare"],
        eligibility: [
            "Below Poverty Line (BPL) families",
            "Age 60+ (for Old Age Pension)",
            "Widows (40-79 years)"
        ],
        i18n_eligibility: [
            "sch_nsap_elig_1",
            "sch_nsap_elig_2",
            "sch_nsap_elig_3"
        ],
        benefits: [
            "Monthly pension ranging from ₹200 to ₹500 (plus state contribution)",
            "Financial security associated with old age",
            "Family benefit on death of primary breadwinner"
        ],
        i18n_benefits: [
            "sch_nsap_ben_1",
            "sch_nsap_ben_2",
            "sch_nsap_ben_3"
        ]
    },

    // --- Startups/Business ---
    {
        id: 501,
        name: "Startup India Scheme",
        desc: "Initiative to build a strong ecosystem for nurturing innovation and startups.",
        tags: ["Startup", "Innovation"],
        category: ["startup", "business"],
        gender: "All",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://www.startupindia.gov.in/",
        i18n_name: "sch_startup_name",
        i18n_desc: "sch_startup_desc",
        i18n_tags: ["tag_startup", "tag_innovation"],
        eligibility: [
            "Company age: Less than 10 years",
            "Turnover: Less than ₹100 Crores",
            "Innovative and Scalable business model"
        ],
        i18n_eligibility: [
            "sch_startup_elig_1",
            "sch_startup_elig_2",
            "sch_startup_elig_3"
        ],
        benefits: [
            "Tax exemption for 3 consecutive years",
            "Self-certification compliance under labor/environmental laws",
            "Easy winding up of company"
        ],
        i18n_benefits: [
            "sch_startup_ben_1",
            "sch_startup_ben_2",
            "sch_startup_ben_3"
        ]
    },
    {
        id: 502,
        name: "Pradhan Mantri Mudra Yojana",
        desc: "Scheme to provide loans up to 10 lakh to the non-corporate, non-farm small/micro enterprises.",
        tags: ["Business", "Loan", "MSME"],
        category: ["business", "finance"],
        gender: "All",
        ageMin: 18,
        ageMax: 65,
        maritalStatus: "All",
        link: "https://www.mudra.org.in/",
        i18n_name: "sch_mudra_name",
        i18n_desc: "sch_mudra_desc",
        i18n_tags: ["tag_business", "tag_loan", "tag_msme"],
        eligibility: [
            "Any Indian Citizen",
            "Non-Farm income generating activity",
            "Manufacturing, Processing, Trading or Service sector"
        ],
        i18n_eligibility: [
            "sch_mudra_elig_1",
            "sch_mudra_elig_2",
            "sch_mudra_elig_3"
        ],
        benefits: [
            "Shishu: Loans up to ₹50,000",
            "Kishore: Loans ₹50,000 to ₹5 Lakh",
            "Tarun: Loans ₹5 Lakh to ₹10 Lakh"
        ],
        i18n_benefits: [
            "sch_mudra_ben_1",
            "sch_mudra_ben_2",
            "sch_mudra_ben_3"
        ]
    },
    {
        id: 503,
        name: "Stand-Up India (SC/ST/Women)",
        desc: "Facilitates bank loans for setting up a greenfield enterprise.",
        tags: ["Business", "Loan", "SC/ST"],
        category: ["business", "startup", "sc", "st", "women"],
        gender: "All",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://www.standupmitra.in/",
        i18n_name: "sch_standup_name",
        i18n_desc: "sch_standup_desc",
        i18n_tags: ["tag_business", "tag_loan", "tag_sc_st"],
        eligibility: [
            "SC/ST and/or Women entrepreneurs",
            "Above 18 years of age",
            "Greenfield project (First time venture)"
        ],
        i18n_eligibility: [
            "sch_standup_elig_1",
            "sch_standup_elig_2",
            "sch_standup_elig_3"
        ],
        benefits: [
            "Loan from ₹10 Lakh to ₹1 Crore",
            "Repayable in 7 years with moratorium period",
            "Covers 75% of project cost"
        ],
        i18n_benefits: [
            "sch_standup_ben_1",
            "sch_standup_ben_2",
            "sch_standup_ben_3"
        ]
    },
    {
        id: 504,
        name: "PMEGP",
        desc: "Prime Minister's Employment Generation Programme to generate employment opportunities.",
        tags: ["Employment", "Business", "Loan"],
        category: ["business", "employment"],
        gender: "All",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp",
        i18n_name: "sch_pmegp_name",
        i18n_desc: "sch_pmegp_desc",
        i18n_tags: ["tag_employment", "tag_business", "tag_loan"],
        eligibility: [
            "Any individual above 18 years",
            "Class VIII pass for projects above ₹10L (Mfg) / ₹5L (Service)",
            "Self Help Groups, Societies, Co-ops"
        ],
        i18n_eligibility: [
            "sch_pmegp_elig_1",
            "sch_pmegp_elig_2",
            "sch_pmegp_elig_3"
        ],
        benefits: [
            "Subsidy: 15-35% of project cost depending on category/location",
            "Max Project Cost: ₹50 Lakh (Mfg) / ₹20 Lakh (Service)",
            "Bank Loan for remaining amount"
        ],
        i18n_benefits: [
            "sch_pmegp_ben_1",
            "sch_pmegp_ben_2",
            "sch_pmegp_ben_3"
        ]
    },
    {
        id: 505,
        name: "Make in India",
        desc: "Initiative to encourage companies to manufacture in India and incentivize dedicated investments.",
        tags: ["Manufacturing", "Business"],
        category: ["business", "startup"],
        gender: "All",
        ageMin: 18,
        ageMax: 100,
        maritalStatus: "All",
        link: "https://www.makeinindia.com/",
        i18n_name: "sch_makein_name",
        i18n_desc: "sch_makein_desc",
        i18n_tags: ["tag_manufacturing", "tag_business"],
        eligibility: [
            "Global and Domestic companies",
            "Investors focusing on 27 identified sectors",
            "Startups and MSMEs"
        ],
        i18n_eligibility: [
            "sch_makein_elig_1",
            "sch_makein_elig_2",
            "sch_makein_elig_3"
        ],
        benefits: [
            "Production Linked Incentive (PLI)",
            "Investment facilitation",
            "Ease of doing business reforms"
        ],
        i18n_benefits: [
            "sch_makein_ben_1",
            "sch_makein_ben_2",
            "sch_makein_ben_3"
        ]
    }
];

function renderSchemes(schemes) {
    const grid = document.getElementById('schemeGrid');
    if (!grid) return;

    grid.innerHTML = "";

    if (schemes.length === 0) {
        grid.innerHTML = "<p data-i18n='msg_no_schemes'>No schemes found matching your criteria.</p>";
        // Re-apply translations for the message
        const savedLang = localStorage.getItem("selectedLanguage") || "en";
        changeLanguage(savedLang);
        return;
    }

    schemes.forEach(scheme => {
        const card = document.createElement('div');
        card.className = "scheme-card";

        // Create Tags HTML
        let tagsHtml = "";
        if (scheme.i18n_tags && scheme.i18n_tags.length === scheme.tags.length) {
            tagsHtml = scheme.i18n_tags.map((key, index) =>
                `<span class="tag" data-i18n="${key}">${scheme.tags[index]}</span>`
            ).join('');
        } else {
            tagsHtml = scheme.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
        }

        // Create Details HTML (if available)
        let detailsHtml = "";
        if (scheme.eligibility && scheme.benefits) {
            let eligList = "";
            if (scheme.i18n_eligibility && scheme.i18n_eligibility.length === scheme.eligibility.length) {
                eligList = scheme.i18n_eligibility.map((key, index) =>
                    `<li data-i18n="${key}">${scheme.eligibility[index]}</li>`
                ).join('');
            } else {
                eligList = scheme.eligibility.map(item => `<li>${item}</li>`).join('');
            }

            let benList = "";
            if (scheme.i18n_benefits && scheme.i18n_benefits.length === scheme.benefits.length) {
                benList = scheme.i18n_benefits.map((key, index) =>
                    `<li data-i18n="${key}">${scheme.benefits[index]}</li>`
                ).join('');
            } else {
                benList = scheme.benefits.map(item => `<li>${item}</li>`).join('');
            }

            detailsHtml = `
                <div class="scheme-details-section">
                    <div class="detail-block">
                        <strong data-i18n="lbl_eligibility">Eligibility:</strong>
                        <ul>${eligList}</ul>
                    </div>
                    <div class="detail-block">
                        <strong data-i18n="lbl_benefits">Benefits:</strong>
                        <ul>${benList}</ul>
                    </div>
                </div>
             `;
        }

        card.innerHTML = `
            <h3 class="scheme-name" data-i18n="${scheme.i18n_name}">${scheme.name}</h3>
            <p class="scheme-desc" data-i18n="${scheme.i18n_desc}">${scheme.desc}</p>
            ${detailsHtml}
            <div class="scheme-tags">${tagsHtml}</div>
            <div class="scheme-buttons">
                <button class="btn btn-primary" onclick="showSchemeDetails(this)" data-i18n="btn_view_details">View Details</button>
                <div class="scheme-details-hidden" style="display: none;">
                    <p>${scheme.desc}</p>
                    ${detailsHtml}
                    <div style="margin-top: 1rem;">
                        <button class="btn btn-secondary" onclick="window.open('${scheme.link}', '_blank')" data-i18n="btn_apply">Apply Now</button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    // Re-apply translations for newly created elements
    const savedLang = localStorage.getItem("selectedLanguage") || "en";
    changeLanguage(savedLang);
}

function filterSchemes() {
    // 1. Determine Base Data based on Page Context
    let baseData = schemesData;
    if (window.location.pathname.includes('student_schemes.html')) {
        baseData = schemesData.filter(s => s.category.some(c => c === 'student' || c === 'education'));
    } else if (window.location.pathname.includes('farmer_schemes.html')) {
        baseData = schemesData.filter(s => s.category.some(c => c === 'farmer' || c === 'agriculture'));
    } else if (window.location.pathname.includes('women_schemes.html')) {
        baseData = schemesData.filter(s => s.category.some(c => c === 'women' || c === 'welfare'));
    } else if (window.location.pathname.includes('senior_schemes.html')) {
        baseData = schemesData.filter(s => s.category.some(c => c === 'senior' || c === 'pension' || c === 'welfare'));
    } else if (window.location.pathname.includes('startup_schemes.html')) {
        baseData = schemesData.filter(s => s.category.some(c => c === 'startup' || c === 'business' || c === 'finance'));
    }

    // 2. Get Filter Values (Safely)
    const genderEl = document.getElementById('filterGender');
    const gender = genderEl ? genderEl.value : "all";

    // Age Group Filter (Replaces numeric Age filter on Schemes page)
    const ageGroupEl = document.getElementById('filterAgeGroup');
    const ageGroup = ageGroupEl ? ageGroupEl.value : "all";

    // Standard Age Filter (for dedicated pages if they still use it)
    const ageEl = document.getElementById('filterAge');
    const age = ageEl && ageEl.value ? parseInt(ageEl.value) : NaN;

    const categoryEl = document.getElementById('filterCategory');
    const category = categoryEl ? categoryEl.value.toLowerCase() : "all";

    const benefitEl = document.getElementById('filterBenefit');
    const benefit = benefitEl ? benefitEl.value.toLowerCase() : "all";

    const maritalEl = document.getElementById('filterMarital');
    const marital = maritalEl ? maritalEl.value : "all";

    const searchEl = document.getElementById('schemeSearch');
    const search = searchEl ? searchEl.value.toLowerCase() : "";

    const filtered = baseData.filter(scheme => {
        // Gender Filter
        const genderMatch = (gender === "all") || (scheme.gender === "All") || (scheme.gender.toLowerCase() === gender.toLowerCase());

        // Age Group Filter
        let ageGroupMatch = true;
        if (ageGroup === 'student') {
            ageGroupMatch = scheme.ageMax <= 25 || scheme.category.some(c => c === 'student'); // Match students or young age
        } else if (ageGroup === 'adult') {
            ageGroupMatch = scheme.ageMin >= 18 && scheme.ageMin < 60; // Working age
        } else if (ageGroup === 'senior') {
            ageGroupMatch = scheme.ageMin >= 60 || scheme.category.some(c => c === 'senior'); // Match seniors
        }

        // Standard Age Filter (Fallback)
        let ageMatch = true;
        if (!isNaN(age)) {
            ageMatch = (age >= scheme.ageMin && age <= scheme.ageMax);
        }

        // Category Filter
        const categoryMatch = (category === "all") || scheme.category.some(cat => cat.includes(category));

        // Benefit Type Filter
        const benefitMatch = (benefit === "all") ||
            scheme.tags.some(t => t.toLowerCase().includes(benefit)) ||
            scheme.category.some(c => c.toLowerCase().includes(benefit));

        // Marital Status Filter
        const maritalMatch = (marital === "all") || (scheme.maritalStatus === "All") || (scheme.maritalStatus.toLowerCase() === marital.toLowerCase());

        // Search Filter
        const searchMatch = (search === "") ||
            scheme.name.toLowerCase().includes(search) ||
            scheme.desc.toLowerCase().includes(search) ||
            scheme.category.some(c => c.toLowerCase().includes(search)) ||
            scheme.tags.some(t => t.toLowerCase().includes(search));

        return genderMatch && ageGroupMatch && ageMatch && categoryMatch && benefitMatch && maritalMatch && searchMatch;
    });

    renderSchemes(filtered);
}

function resetFilters() {
    if (document.getElementById('filterGender')) document.getElementById('filterGender').value = "all";
    if (document.getElementById('filterAge')) document.getElementById('filterAge').value = "";
    if (document.getElementById('filterAgeGroup')) document.getElementById('filterAgeGroup').value = "all";
    if (document.getElementById('filterCategory')) document.getElementById('filterCategory').value = "all";
    if (document.getElementById('filterBenefit')) document.getElementById('filterBenefit').value = "all";
    if (document.getElementById('filterMarital')) document.getElementById('filterMarital').value = "all";
    if (document.getElementById('schemeSearch')) document.getElementById('schemeSearch').value = "";

    renderSchemes(schemesData);
}

// --- Network Status Logic ---
function updateNetworkStatus() {
    const statusIcon = document.getElementById('networkStatus');
    const signalIcon = document.getElementById('signalIcon');
    const wifiIcon = document.getElementById('wifiIcon');
    const statusText = document.getElementById('networkText');

    if (!statusIcon || !statusText) return;

    const isOnline = navigator.onLine;
    /* const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection; */
    /* navigatory.connection is not supported in all browsers, so we handle it gracefully */
    const connection = navigator.connection;
    const effectiveType = connection ? connection.effectiveType : '4g'; // Default to 4g if API not supported
    const downlink = connection ? connection.downlink : 10;

    // Reset Classes
    statusIcon.className = 'status-icon';

    if (!isOnline) {
        // Offline State
        statusIcon.classList.add('status-offline');
        statusIcon.title = 'No Internet Connection';
        statusText.innerText = 'Offline';
        if (signalIcon) signalIcon.style.display = 'block';
        if (wifiIcon) wifiIcon.style.display = 'none';
    } else {
        // Online State
        statusIcon.title = 'You are online';

        if (effectiveType === '4g' && downlink > 1) {
            // Strong Signal
            statusIcon.classList.add('status-online-fast');
            statusText.innerText = 'Online (4G)';
            if (signalIcon) signalIcon.style.display = 'block';
            if (wifiIcon) wifiIcon.style.display = 'none';
        } else {
            // Weak Signal (3G/2G or Slow)
            statusIcon.classList.add('status-online-slow');
            statusText.innerText = 'Slow Network';
            if (signalIcon) signalIcon.style.display = 'block';
            if (wifiIcon) wifiIcon.style.display = 'none';
        }
    }
}


// --- Dynamic Year Logic ---
document.addEventListener("DOMContentLoaded", () => {
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// Initial Check
window.addEventListener('load', updateNetworkStatus);

// Event Listeners for Online/Offline
window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);

// Event Listener for Connection Changes (if supported)
if (navigator.connection) {
    navigator.connection.addEventListener('change', updateNetworkStatus);
}

// Helper to toggle scheme details
function showSchemeDetails(btn) {
    const detailsDiv = btn.nextElementSibling;
    if (detailsDiv.style.display === "none") {
        detailsDiv.style.display = "block";
        btn.textContent = "Hide Details";
    } else {
        detailsDiv.style.display = "none";
        btn.textContent = "View Details";
        // Note: For full I18n support, we might need a more robust way to toggle text, 
        // but this works for the immediate requirement.
    }
}

// --- Login Logic (Simulated) ---
// --- Login Logic & Auth Guard ---
// --- Login Logic & Auth Guard ---
document.addEventListener("DOMContentLoaded", () => {
    console.log("Auth Script Loaded");

    // 1. Dynamic Year
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Auth Guard: Redirect to login if not authenticated
    const currentPage = window.location.pathname.split("/").pop() || "govt_scheme.html"; // Handle root path
    const protectedPages = ['govt_scheme.html', 'schemes.html', 'categories.html', 'about_us.html', 'help-support.html'];
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    console.log("Current Page:", currentPage);
    console.log("Is Logged In:", isLoggedIn);

    if (!isLoggedIn && protectedPages.includes(currentPage)) {
        console.log("Redirecting to login...");
        window.location.href = 'login.html';
        return; // Stop further execution
    }

    // 3. Redirect to Home if already logged in and visiting login.html
    if (isLoggedIn === 'true' && (currentPage === 'login.html' || currentPage === '')) {
        console.log("Already logged in, redirecting to home...");
        window.location.href = 'govt_scheme.html';
        return;
    }

    // 4. Navbar Login/Logout Button Logic
    const loginBtn = document.querySelector('.btn-nav-login');
    if (isLoggedIn === 'true' && loginBtn) {
        loginBtn.textContent = 'Logout';
        loginBtn.href = '#';
        loginBtn.onclick = (e) => {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            window.location.href = 'login.html';
        };
    }

    // 5. Login Form Submission Logic
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        console.log("Login Form Found");
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log("Login Submit Triggered");

            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');

            const username = usernameInput ? usernameInput.value.trim() : "";
            const password = passwordInput ? passwordInput.value.trim() : "";

            console.log("Attempting login with:", username);

            // Specific Demo Credentials Check
            if (username === 'abc@gmail.com' && password === 'abc123') {
                const btn = loginForm.querySelector('button[type="submit"]');
                if (btn) {
                    btn.innerText = 'Logging in...';
                    btn.disabled = true;
                }

                setTimeout(() => {
                    localStorage.setItem('isLoggedIn', 'true');
                    alert('Login Successful!');
                    window.location.href = 'govt_scheme.html';
                }, 1000);
            } else {
                alert('Invalid Credentials! Please use the demo account:\nEmail: abc@gmail.com\nPassword: abc123');
            }
        });
    } else {
        // Only log warning if we are actually on the login page
        if (currentPage === 'login.html') {
            console.error("Login Form NOT found on login page!");
        }
    }
});

// --- UI Enhancements (Navbar, Scroll-to-Top, Toast) ---
document.addEventListener("DOMContentLoaded", () => {
    // 1. Glassmorphism Navbar Scroll Effect
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // 2. Dynamic Scroll-to-Top Button
    const scrollBtn = document.createElement('button');
    scrollBtn.id = 'scrollTopBtn';
    scrollBtn.innerHTML = '&#8679;'; // Up arrow
    scrollBtn.title = "Go to top";
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 3. Toast Notification System
    const toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);

    function showToast(message) {
        toast.textContent = message;
        toast.className = "show";
        setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 3000);
    }

    // 4. Handle "Coming Soon" Links
    document.body.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (link) {
            const href = link.getAttribute('href');
            // Check for empty links or placeholder links
            if (href === '#' || href === '' || href === 'javascript:void(0)') {
                e.preventDefault();
                showToast("🚧 Feature coming soon! Stay tuned.");
            }
        }
    });
});
