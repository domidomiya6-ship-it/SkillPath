/* SkillPath – Multilingual Engine (English, Tamil, Sinhala)
   Works in both the browser (window.SkillPathI18n) and Node.js (module.exports) for tests.
   Stores user's language choice under localStorage["skillpath-lang"]. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.SkillPathI18n = api;
    if (typeof document !== "undefined") {
      api.initBrowser();
    }
  }
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  const STORAGE_KEY = "skillpath-lang";
  const LANGUAGES = [
    { code: "en", label: "English", native: "English", sub: "Default language" },
    { code: "ta", label: "Tamil", native: "தமிழ்", sub: "தமிழ் மொழி" },
    { code: "si", label: "Sinhala", native: "සිංහල", sub: "සිංහල භාෂාව" }
  ];
  const VALID_CODES = new Set(LANGUAGES.map(l => l.code));

  /* Exact phrase translations keyed by trimmed English source text: [Tamil, Sinhala] */
  const DICT = {
    /* ---- Common Navigation, Shell & Theme ---- */
    "Skip to main content": ["முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்", "ප්‍රධාන අන්තර්ගතයට යන්න"],
    "Home": ["முகப்பு", "මුල් පිටුව"],
    "About": ["எங்களைப் பற்றி", "අප ගැන"],
    "Career Paths": ["தொழில் வழிகள்", "වෘත්තීය මාර්ග"],
    "Features": ["சிறப்பம்சங்கள்", "විශේෂාංග"],
    "Login": ["உள்நுழைக", "පිවිසෙන්න"],
    "Log in": ["உள்நுழைக", "පිවිසෙන්න"],
    "Logout": ["வெளியேறுக", "ඉවත් වන්න"],
    "Get Started": ["தொடங்குங்கள்", "ආරම්භ කරන්න"],
    "Pages": ["பக்கங்கள்", "පිටු"],
    "Contact": ["தொடர்புக்கு", "සම්බන්ධ වන්න"],
    "Help": ["உதவி", "උදව්"],
    "Help & Support": ["உதவி & ஆதரவு", "උදව් සහ සහාය"],
    "University of Vavuniya, Sri Lanka": ["வவுனியா பல்கலைக்கழகம், இலங்கை", "වවුනියා විශ්වවිද්‍යාලය, ශ්‍රී ලංකාව"],
    "A personalized skill discovery and career guidance system for IT undergraduates.": [
      "தகவல் தொழில்நுட்ப இளங்கலை மாணவர்களுக்கான தனிப்பயனாக்கப்பட்ட திறன் கண்டறிதல் மற்றும் தொழில் வழிகாட்டல் அமைப்பு.",
      "තොරතුරු තාක්ෂණ උපාධි අපේක්ෂකයින් සඳහා පෞද්ගලිකකරණය කළ කුසලතා හඳුනාගැනීමේ සහ වෘත්තීය මාර්ගෝපදේශන පද්ධතිය."
    ],
    "Switch to dark mode": ["இருண்ட பயன்முறைக்கு மாற்றவும்", "අඳුරු ප්‍රකාරයට මාරු වන්න"],
    "Switch to light mode": ["ஒளி பயன்முறைக்கு மாற்றவும்", "ආලෝක ප්‍රකාරයට මාරු වන්න"],
    "Switch theme": ["தீமை மாற்றவும்", "තේමාව මාරු කරන්න"],
    "Open menu": ["பட்டியலைத் திறக்கவும்", "මෙනුව විවෘත කරන්න"],
    "Close menu": ["பட்டியலை மூடவும்", "මෙනුව වසන්න"],
    "Open sidebar": ["பக்கப் பட்டியைத் திறக்கவும்", "පැති තීරුව විවෘත කරන්න"],
    "Close sidebar": ["பக்கப் பட்டியை மூடவும்", "පැති තීරුව වසන්න"],
    "Back to top": ["மேலே செல்லவும்", "ඉහළට යන්න"],
    "Back to Home": ["முகப்பிற்குத் திரும்புக", "මුල් පිටුවට ආපසු"],
    "← Back to Home": ["← முகப்பிற்குத் திரும்புக", "← මුල් පිටුවට ආපසු"],
    "Language": ["மொழி", "භාෂාව"],
    "Choose language": ["மொழியைத் தேர்ந்தெடுக்கவும்", "භාෂාව තෝරන්න"],

    /* ---- Landing Page (index.html) ---- */
    "Discover Your Skills. Shape Your Career.": [
      "உங்கள் திறன்களைக் கண்டறியுங்கள். உங்கள் தொழிலை வடிவமையுங்கள்.",
      "ඔබේ කුසලතා හඳුනාගන්න. ඔබේ වෘත්තිය හැඩගස්වන්න."
    ],
    "You do not need to know your IT career yet. SkillPath lets you try real activities, understand what you are capable of, explore all eight IT careers and follow a clear roadmap to grow.": [
      "உங்கள் IT தொழிலை இப்போது தெரிந்திருக்க வேண்டியதில்லை. SkillPath மூலம் உண்மையான செயல்பாடுகளை முயற்சித்து, உங்கள் திறன்களைப் புரிந்துகொண்டு, எட்டு IT தொழில்களையும் ஆராய்ந்து, வளரத் தெளிவான வழிகாட்டியைப் பின்பற்றலாம்.",
      "ඔබේ IT වෘත්තිය දැන්ම දැන සිටීම අවශ්‍ය නැත. SkillPath මගින් සැබෑ ක්‍රියාකාරකම් අත්හදා බැලීමටත්, ඔබට කළ හැකි දේ තේරුම් ගැනීමටත්, IT වෘත්තීන් අටම ගවේෂණය කිරීමටත්, දියුණු වීමට පැහැදිලි මාර්ග සිතියමක් අනුගමනය කිරීමටත් හැකිය."
    ],
    "Start discovering": ["கண்டறிதலைத் தொடங்குங்கள்", "හඳුනාගැනීම අරඹන්න"],
    "Explore careers": ["தொழில்களை ஆராயுங்கள்", "වෘත්තීන් ගවේෂණය කරන්න"],
    "Discover": ["கண்டறியுங்கள்", "හඳුනාගන්න"],
    "Explore": ["ஆராயுங்கள்", "ගවේෂණය කරන්න"],
    "Develop": ["வளருங்கள்", "දියුණු වන්න"],
    "Why SkillPath exists": ["SkillPath ஏன் உள்ளது", "SkillPath පවතින්නේ ඇයි"],
    "Choosing an IT degree does not automatically tell a student which IT career to follow. Many students are not sure what they are good at, and some have abilities they have never found because they have never tried different IT activities.": [
      "IT பட்டத்தைத் தேர்ந்தெடுப்பது எந்த IT தொழிலைப் பின்பற்ற வேண்டும் என்பதை தானாகக் கூறுவதில்லை. பல மாணவர்களுக்குத் தாம் எதில் சிறந்தவர்கள் என்று தெரியாது; வெவ்வேறு IT செயல்பாடுகளை முயற்சிக்காததால் சில திறமைகளை அவர்கள் இன்னும் கண்டறியாமலே இருக்கின்றனர்.",
      "IT උපාධියක් තෝරා ගැනීමෙන් කුමන IT වෘත්තිය අනුගමනය කළ යුතුද යන්න ස්වයංක්‍රීයව තීරණය නොවේ. බොහෝ සිසුන් තමන් දක්ෂ කුමකටදැයි නොදන්නා අතර, විවිධ IT ක්‍රියාකාරකම් අත්හදා නොබැලූ නිසා ඇතැම් හැකියාවන් තවමත් හඳුනාගෙන නොමැත."
    ],
    "Students should discover what they are capable of before deciding what they want to become.": [
      "மாணவர்கள் என்னவாக ஆக வேண்டும் என்பதைத் தீர்மானிப்பதற்கு முன்பே, தாம் என்ன செய்ய முடியும் என்பதைக் கண்டறிய வேண்டும்.",
      "සිසුන් තමන් කුමක් විය යුතුදැයි තීරණය කිරීමට පෙර තමන්ට කළ හැකි දේ හඳුනාගත යුතුය."
    ],
    "Read more about SkillPath": ["SkillPath பற்றி மேலும் வாசிக்க", "SkillPath ගැන තවදුරටත් කියවන්න"],
    "How It Works": ["இது எவ்வாறு செயல்படுகிறது", "මෙය ක්‍රියා කරන ආකාරය"],
    "Discover yourself": ["உங்களைக் கண்டறியுங்கள்", "ඔබව හඳුනාගන්න"],
    "Answer a few simple questions and try short, practical activities to see your skills, strengths and interests.": [
      "உங்கள் திறன்கள், பலங்கள் மற்றும் ஆர்வங்களை அறிய சில எளிய கேள்விகளுக்குப் பதிலளித்து குறுகிய நடைமுறைச் செயல்பாடுகளை முயற்சிக்கவும்.",
      "ඔබේ කුසලතා, ශක්තීන් සහ රුචිකත්වයන් දැන ගැනීමට සරල ප්‍රශ්න කිහිපයකට පිළිතුරු දී කෙටි ප්‍රායෝගික ක්‍රියාකාරකම් අත්හදා බලන්න."
    ],
    "Discover careers": ["தொழில்களைக் கண்டறியுங்கள்", "වෘත්තීන් හඳුනාගන්න"],
    "Explore all eight IT careers and see why each one may or may not suit you. A suggestion never limits your choice.": [
      "எட்டு IT தொழில்களையும் ஆராய்ந்து ஒவ்வொன்றும் உங்களுக்கு ஏன் பொருந்தும் அல்லது பொருந்தாது என்பதைப் பாருங்கள். எந்தப் பரிந்துரையும் உங்கள் தேர்வைக் கட்டுப்படுத்தாது.",
      "IT වෘත්තීන් අටම ගවේෂණය කර එක් එක් වෘත්තිය ඔබට ගැලපෙන හෝ නොගැලපෙන හේතු බලන්න. කිසිදු යෝජනාවක් ඔබේ තේරීම සීමා නොකරයි."
    ],
    "Develop yourself": ["உங்களை வளர்த்துக்கொள்ளுங்கள்", "ඔබව දියුණු කරගන්න"],
    "Follow a learning roadmap, complete practice projects and prepare for internships and your future job.": [
      "கற்றல் வழிகாட்டியைப் பின்பற்றி, பயிற்சித் திட்டங்களை முடித்து, உள்ளகப் பயிற்சிகள் மற்றும் எதிர்கால வேலைக்குத் தயாராகுங்கள்.",
      "ඉගෙනුම් මාර්ග සිතියම අනුගමනය කර, පුහුණු ව්‍යාපෘති සම්පූර්ණ කර, සීමාවාසික පුහුණුව සහ අනාගත රැකියාව සඳහා සූදානම් වන්න."
    ],
    "Explore common IT careers you can discover with SkillPath.": [
      "SkillPath மூலம் நீங்கள் கண்டறியக்கூடிய பொதுவான IT தொழில்களை ஆராயுங்கள்.",
      "SkillPath හරහා ඔබට හඳුනාගත හැකි ප්‍රධාන IT වෘත්තීන් ගවේෂණය කරන්න."
    ],

    /* ---- 8 IT Career Titles & Short Descriptions ---- */
    "Software Developer": ["மென்பொருள் உருவாக்குநர்", "මෘදුකාංග සංවර්ධක"],
    "Design and build software applications.": ["மென்பொருள் செயலிகளை வடிவமைத்து உருவாக்குங்கள்.", "මෘදුකාංග යෙදුම් සැලසුම් කර ගොඩනඟන්න."],
    "Full Stack Developer": ["முழு அடுக்கு உருவாக்குநர் (Full Stack)", "ෆුල් ස්ටැක් සංවර්ධක"],
    "Work on both the front end and back end of web apps.": ["இணையச் செயலிகளின் முன் மற்றும் பின் பகுதிகளில் பணியாற்றுங்கள்.", "වෙබ් යෙදුම්වල ඉදිරිපස සහ පසුපස කොටස් දෙකෙහිම කටයුතු කරන්න."],
    "QA / Software Tester": ["QA / மென்பொருள் சோதனையாளர்", "QA / මෘදුකාංග පරීක්ෂක"],
    "Test software to find defects before users do.": ["பயனர்கள் கண்டுபிடிப்பதற்கு முன் குறைகளைக் கண்டறிய மென்பொருளைச் சோதிக்கவும்.", "පරිශීලකයින්ට පෙර දෝෂ හඳුනා ගැනීමට මෘදුකාංග පරීක්ෂා කරන්න."],
    "UI/UX Designer": ["UI/UX வடிவமைப்பாளர்", "UI/UX නිර්මාණකරු"],
    "Design interfaces that are clear and easy to use.": ["தெளிவான மற்றும் எளிதாகப் பயன்படுத்தக்கூடிய இடைமுகங்களை வடிவமைக்கவும்.", "පැහැදිලි සහ භාවිතයට පහසු අතුරුමුහුණත් නිර්මාණය කරන්න."],
    "Data Analyst": ["தரவு பகுப்பாய்வாளர்", "දත්ත විශ්ලේෂක"],
    "Turn data into insights that support decisions.": ["முடிவுகளுக்கு உதவும் நுண்ணறிவுகளாகத் தரவை மாற்றுங்கள்.", "තීරණ ගැනීමට උපකාරී වන අවබෝධයන් බවට දත්ත පත් කරන්න."],
    "Cybersecurity Analyst": ["சைபர் பாதுகாப்பு பகுப்பாய்வாளர்", "සයිබර් ආරක්ෂණ විශ්ලේෂක"],
    "Protect systems and data from threats.": ["அச்சுறுத்தல்களிலிருந்து அமைப்புகள் மற்றும் தரவைப் பாதுகாக்கவும்.", "තර්ජනවලින් පද්ධති සහ දත්ත ආරක්ෂා කරන්න."],
    "Network Engineer": ["வலையமைப்பு பொறியாளர்", "ජාල ඉංජිනේරු"],
    "Plan and maintain computer networks.": ["கணினி வலையமைப்புகளைத் திட்டமிட்டுப் பராமரிக்கவும்.", "පරිගණක ජාල සැලසුම් කර නඩත්තු කරන්න."],
    "DevOps Engineer": ["DevOps பொறியாளர்", "DevOps ඉංජිනේරු"],
    "Connect development and operations with automation.": ["தானியங்கி மூலம் உருவாக்கம் மற்றும் செயல்பாடுகளை இணைக்கவும்.", "ස්වයංක්‍රීයකරණය හරහා සංවර්ධනය සහ මෙහෙයුම් සම්බන්ධ කරන්න."],

    /* ---- Features & CTA ---- */
    "Skill Discovery Activities": ["திறன் கண்டறிதல் செயல்பாடுகள்", "කුසලතා හඳුනාගැනීමේ ක්‍රියාකාරකම්"],
    "Five short activity types for each career. Try as many as you like.": [
      "ஒவ்வொரு தொழிலுக்கும் ஐந்து குறுகிய செயல்பாட்டு வகைகள். விரும்பியவற்றை முயற்சிக்கவும்.",
      "සෑම වෘත්තියක් සඳහාම කෙටි ක්‍රියාකාරකම් වර්ග පහක්. ඔබ කැමති තරම් අත්හදා බලන්න."
    ],
    "IT Knowledge Check": ["IT அறிவுச் சோதனை", "IT දැනුම පරීක්ෂාව"],
    "Explore All Careers": ["அனைத்து தொழில்களையும் ஆராயுங்கள்", "සියලුම වෘත්තීන් ගවේෂණය කරන්න"],
    "See what each of the eight IT careers really involves.": [
      "எட்டு IT தொழில்களும் உண்மையில் என்னென்ன வேலைகளை உள்ளடக்கியுள்ளன என்பதைப் பாருங்கள்.",
      "IT වෘත්තීන් අටෙහිම සැබෑ කාර්යභාරය කුමක්දැයි බලන්න."
    ],
    "Skill Evaluation": ["திறன் மதிப்பீடு", "කුසලතා ඇගයීම"],
    "See what your own work shows so far, and what to try next.": [
      "உங்கள் பணி இதுவரை என்ன காட்டுகிறது மற்றும் அடுத்து என்ன முயற்சிக்க வேண்டும் என்பதைப் பாருங்கள்.",
      "ඔබේ වැඩ කටයුතු මෙතෙක් පෙන්වන දේ සහ ඊළඟට අත්හදා බැලිය යුතු දේ බලන්න."
    ],
    "Roadmap & Practice Projects": ["வழிகாட்டி & பயிற்சித் திட்டங்கள்", "මාර්ග සිතියම සහ පුහුණු ව්‍යාපෘති"],
    "A step-by-step learning plan and practical projects for your chosen career.": [
      "நீங்கள் தேர்ந்தெடுத்த தொழிலுக்கான படிப்படியான கற்றல் திட்டம் மற்றும் நடைமுறைத் திட்டங்கள்.",
      "ඔබ තෝරාගත් වෘත්තිය සඳහා පියවරෙන් පියවර ඉගෙනුම් සැලැස්මක් සහ ප්‍රායෝගික ව්‍යාපෘති."
    ],
    "Discover what you are capable of.": [
      "நீங்கள் என்ன செய்ய முடியும் என்பதைக் கண்டறியுங்கள்.",
      "ඔබට කළ හැකි දේ හඳුනාගන්න."
    ],
    "Start with a few simple questions and try your first activity. No career decision needed.": [
      "சில எளிய கேள்விகளுடன் தொடங்கி உங்கள் முதல் செயல்பாட்டை முயற்சிக்கவும். தொழில் முடிவு தேவையில்லை.",
      "සරල ප්‍රශ්න කිහිපයකින් ආරම්භ කර ඔබේ පළමු ක්‍රියාකාරකම අත්හදා බලන්න. වෘත්තීය තීරණයක් අවශ්‍ය නොවේ."
    ],
    "Questions? Use the contact form in": ["கேள்விகள் உள்ளதா? தொடர்பு படிவத்தைப் பயன்படுத்தவும்:", "ප්‍රශ්න තිබේද? සම්බන්ධතා පෝරමය භාවිත කරන්න:"],

    /* ---- Sidebar Menu & Student Shell ---- */
    "Dashboard": ["கட்டுப்பாட்டு பலகை", "උපකරණ පුවරුව"],
    "Stage 1 · Discover yourself": ["கட்டம் 1 · உங்களைக் கண்டறியுங்கள்", "අදියර 1 · ඔබව හඳුනාගන්න"],
    "Stage 2 · Discover careers": ["கட்டம் 2 · தொழில்களைக் கண்டறியுங்கள்", "අදියර 2 · වෘත්තීන් හඳුනාගන්න"],
    "Stage 3 · Develop yourself": ["கட்டம் 3 · உங்களை வளர்த்துக்கொள்ளுங்கள்", "අදියර 3 · ඔබව දියුණු කරගන්න"],
    "1 · Find My Skills": ["1 · எனது திறன்களைக் கண்டறி", "1 · මගේ කුසලතා සොයන්න"],
    "2 · My Career Matches": ["2 · எனது தொழில் பொருத்தங்கள்", "2 · මගේ වෘත්තීය ගැලපීම්"],
    "Explore All Careers (optional)": ["அனைத்து தொழில்களையும் ஆராய் (விருப்பம்)", "සියලුම වෘත්තීන් ගවේෂණය (විකල්ප)"],
    "3 · Learn Roadmap": ["3 · கற்றல் வழிகாட்டி", "3 · ඉගෙනුම් මාර්ග සිතියම"],
    "4 · Practice Projects": ["4 · பயிற்சித் திட்டங்கள்", "4 · පුහුණු ව්‍යාපෘති"],
    "Find My Skills": ["எனது திறன்களைக் கண்டறி", "මගේ කුසලතා සොයන්න"],
    "My Career Matches": ["எனது தொழில் பொருத்தங்கள்", "මගේ වෘත්තීය ගැලපීම්"],
    "Learn Roadmap": ["கற்றல் வழிகாட்டி", "ඉගෙනුම් මාර්ග සිතියම"],
    "Learning Roadmap": ["கற்றல் வழிகாட்டி", "ඉගෙනුම් මාර්ග සිතියම"],
    "Practice Projects": ["பயிற்சித் திட்டங்கள்", "පුහුණු ව්‍යාපෘති"],
    "Account": ["கணக்கு", "ගිණුම"],
    "My Profile": ["எனது சுயவிவரம்", "මගේ පැතිකඩ"],
    "Settings": ["அமைப்புகள்", "සැකසුම්"],
    "Edit Profile": ["சுயவிவரத்தைத் திருத்து", "පැතිකඩ සංස්කරණය කරන්න"],

    /* ---- 4-Step Flow Strip & What To Do Next ---- */
    "Your route": ["உங்கள் வழி", "ඔබේ මාර්ගය"],
    "Try the 5 activities for a career, then take the IT Knowledge Check.": [
      "ஒரு தொழிலுக்கான 5 செயல்பாடுகளை முயற்சித்து, IT அறிவுச் சோதனையை எடுங்கள்.",
      "එක් වෘත්තියක ක්‍රියාකාරකම් 5 අත්හදා බලා IT දැනුම පරීක්ෂාව කරන්න."
    ],
    "See which careers may suit you, based on your own work.": [
      "உங்கள் பணியின் அடிப்படையில் எந்தத் தொழில்கள் பொருந்தக்கூடும் என்பதைப் பாருங்கள்.",
      "ඔබේම වැඩ කටයුතු මත ඔබට ගැලපිය හැකි වෘත්තීන් බලන්න."
    ],
    "Choose one career and follow its learning stages.": [
      "ஒரு தொழிலைத் தேர்ந்தெடுத்து அதன் கற்றல் கட்டங்களைப் பின்பற்றுங்கள்.",
      "එක් වෘත්තියක් තෝරා එහි ඉගෙනුම් අදියර අනුගමනය කරන්න."
    ],
    "Build mini-projects to practise and prove the skills.": [
      "திறன்களைப் பயிற்சி செய்து நிரூபிக்க சிறிய திட்டங்களை உருவாக்குங்கள்.",
      "කුසලතා පුහුණු කර ඔප්පු කිරීමට කුඩා ව්‍යාපෘති ගොඩනඟන්න."
    ],
    "Where do I go after this page?": ["இந்தப் பக்கத்திற்குப் பிறகு எங்கு செல்வது?", "මෙම පිටුවෙන් පසු මම කොහෙටද යා යුත්තේ?"],
    "You reached the last step": ["நீங்கள் இறுதிக் கட்டத்தை அடைந்துவிட்டீர்கள்", "ඔබ අවසාන පියවරට ළඟා වී ඇත"],
    "Before you move on, check that you have done these:": [
      "முன்னேறுவதற்கு முன், இவற்றைச் செய்தீர்களா எனச் சரிபார்க்கவும்:",
      "ඉදිරියට යාමට පෙර මේවා සම්පූර්ණ කර ඇත්දැයි පරීක්ෂා කරන්න:"
    ],
    "Skip ahead to my career matches →": ["எனது தொழில் பொருத்தங்களுக்குச் செல்லவும் →", "මගේ වෘත්තීය ගැලපීම් වෙත යන්න →"],
    "Step 1 finished. Next: see my career matches →": ["கட்டம் 1 முடிந்தது. அடுத்து: தொழில் பொருத்தங்களைப் பார்க்கவும் →", "පියවර 1 අවසන්. ඊළඟට: මගේ වෘත්තීය ගැලපීම් බලන්න →"],
    "Next: open the Learn Roadmap →": ["அடுத்து: கற்றல் வழிகாட்டியைத் திறக்கவும் →", "ඊළඟට: ඉගෙනුම් මාර්ග සිතියම විවෘත කරන්න →"],
    "Next: do the Practice Projects →": ["அடுத்து: பயிற்சித் திட்டங்களைச் செய்யவும் →", "ඊළඟට: පුහුණු ව්‍යාපෘති කරන්න →"],
    "Back to my Learn Roadmap": ["எனது கற்றல் வழிகாட்டிக்குத் திரும்புக", "මගේ ඉගෙනුම් මාර්ග සිතියමට ආපසු"],

    /* ---- Dashboard (dashboard.html) ---- */
    "YOUR CAREER JOURNEY STARTS HERE": ["உங்கள் தொழில் பயணம் இங்கே தொடங்குகிறது", "ඔබේ වෘත්තීය ගමන මෙතැනින් ඇරඹේ"],
    "Discover what you can do.": ["நீங்கள் என்ன செய்ய முடியும் என்பதைக் கண்டறியுங்கள்.", "ඔබට කළ හැකි දේ හඳුනාගන්න."],
    "Find where you can grow.": ["நீங்கள் எங்கே வளரலாம் என்பதைக் கண்டறியுங்கள்.", "ඔබට දියුණු විය හැකි තැන සොයාගන්න."],
    "You do not need to know your IT career yet. SkillPath helps you understand your current skills, explore suitable career paths and build the abilities you need.": [
      "உங்கள் IT தொழிலை இப்போது தெரிந்திருக்க வேண்டியதில்லை. உங்கள் தற்போதைய திறன்களைப் புரிந்துகொண்டு, பொருத்தமான தொழில் வழிகளை ஆராய்ந்து, தேவையான திறன்களை வளர்க்க SkillPath உதவுகிறது.",
      "ඔබේ IT වෘත්තිය දැන්ම දැන සිටීම අවශ්‍ය නැත. ඔබේ වර්තමාන කුසලතා තේරුම් ගැනීමට, සුදුසු වෘත්තීය මාර්ග ගවේෂණය කිරීමට සහ අවශ්‍ය හැකියාවන් ගොඩනඟා ගැනීමට SkillPath උපකාර කරයි."
    ],
    "Start skill discovery": ["திறன் கண்டறிதலைத் தொடங்கு", "කුසලතා හඳුනාගැනීම අරඹන්න"],
    "Your progress so far": ["இதுவரையிலான உங்கள் முன்னேற்றம்", "මෙතෙක් ඔබේ ප්‍රගතිය"],
    "Saved in this browser. Nothing here is a grade.": ["இந்த உலாவியில் சேமிக்கப்பட்டுள்ளது. இங்கே எதுவும் மதிப்பெண் அல்ல.", "මෙම බ්‍රව්සරයේ සුරකින ලදී. මෙහි කිසිවක් ලකුණක් නොවේ."],
    "You have not started yet. That is fine. Begin with a few simple questions.": [
      "நீங்கள் இன்னும் தொடங்கவில்லை. பரவாயில்லை. சில எளிய கேள்விகளுடன் தொடங்குங்கள்.",
      "ඔබ තවමත් ආරම්භ කර නැත. එය කමක් නැත. සරල ප්‍රශ්න කිහිපයකින් ආරම්භ කරන්න."
    ],
    "Starter questions": ["தொடக்கக் கேள்விகள்", "ආරම්භක ප්‍රශ්න"],
    "Careers explored": ["ஆராய்ந்த தொழில்கள்", "ගවේෂණය කළ වෘත්තීන්"],
    "A career counts once you save a note or tick an activity in it.": [
      "ஒரு குறிப்பைச் சேமித்தாலோ அல்லது ஒரு செயல்பாட்டை முடித்தாலோ அந்தத் தொழில் கணக்கில் சேர்க்கப்படும்.",
      "සටහනක් සුරැකූ විට හෝ ක්‍රියාකාරකමක් සම්පූර්ණ කළ විට එම වෘත්තිය ගණන් ගනු ලැබේ."
    ],
    "Career activities done": ["முடித்த தொழில் செயல்பாடுகள்", "සම්පූර්ණ කළ වෘත්තීය ක්‍රියාකාරකම්"],
    "Ticked as completed, across all 8 careers (5 each).": [
      "அனைத்து 8 தொழில்களிலும் (தலா 5) முடிக்கப்பட்டதாகக் குறிக்கப்பட்டவை.",
      "වෘත්තීන් 8 පුරාම (එකකට 5 බැගින්) සම්පූර්ණ කළ බවට සලකුණු කළ ඒවා."
    ],
    "START HERE": ["இங்கே தொடங்கு", "මෙතැනින් අරඹන්න"],
    "NEXT": ["அடுத்து", "ඊළඟට"],
    "WHEN YOU ARE READY": ["நீங்கள் தயாரானதும்", "ඔබ සූදානම් වූ විට"],
    "Discover Yourself": ["உங்களைக் கண்டறியுங்கள்", "ඔබව හඳුනාගන්න"],
    "Find out what you know, what you can do, what you enjoy and what experience you already have.": [
      "உங்களுக்கு என்ன தெரியும், என்ன செய்ய முடியும், எதை ரசிக்கிறீர்கள் மற்றும் ஏற்கனவே உள்ள அனுபவத்தைக் கண்டறியுங்கள்.",
      "ඔබ දන්නා දේ, කළ හැකි දේ, කැමති දේ සහ දැනටමත් ඇති අත්දැකීම් සොයාගන්න."
    ],
    "Explore skill discovery →": ["திறன் கண்டறிதலை ஆராயுங்கள் →", "කුසලතා හඳුනාගැනීම ගවේෂණය කරන්න →"],
    "Discover Careers": ["தொழில்களைக் கண்டறியுங்கள்", "වෘත්තීන් හඳුනාගන්න"],
    "See why each career may or may not suit you, based on your own work. Every career stays open.": [
      "உங்கள் பணியின் அடிப்படையில் ஒவ்வொரு தொழிலும் ஏன் பொருந்தும் அல்லது பொருந்தாது என்பதைப் பாருங்கள்.",
      "ඔබේම වැඩ කටයුතු මත එක් එක් වෘත්තිය ඔබට ගැලපෙන හෝ නොගැලපෙන හේතු බලන්න."
    ],
    "See which careers may suit you →": ["எந்தத் தொழில்கள் பொருந்தும் எனப் பாருங்கள் →", "ඔබට ගැලපෙන වෘත්තීන් බලන්න →"],
    "Develop Yourself": ["உங்களை வளர்த்துக்கொள்ளுங்கள்", "ඔබව දියුණු කරගන්න"],
    "Explore all eight careers, choose your direction and follow a beginner-friendly learning roadmap.": [
      "எட்டு தொழில்களையும் ஆராய்ந்து, உங்கள் திசையைத் தேர்ந்தெடுத்து, எளிமையான கற்றல் வழிகாட்டியைப் பின்பற்றுங்கள்.",
      "වෘත්තීන් අටම ගවේෂණය කර, ඔබේ දිශාව තෝරා, ආරම්භකයින්ට පහසු ඉගෙනුම් මාර්ග සිතියම අනුගමනය කරන්න."
    ],
    "Explore all eight careers →": ["எட்டு தொழில்களையும் ஆராயுங்கள் →", "වෘත්තීන් අටම ගවේෂණය කරන්න →"],
    "You are not expected to know everything already.": [
      "நீங்கள் ஏற்கனவே அனைத்தையும் தெரிந்திருக்க வேண்டும் என எதிர்பார்க்கப்படவில்லை.",
      "ඔබ දැනටමත් සියල්ල දැන සිටිය යුතු යැයි අපේක්ෂා නොකෙරේ."
    ],
    "SkillPath is here to help you recognise your starting point. Your results are guidance, not limits. You can explore all eight IT careers and choose the direction that feels right for you.": [
      "உங்கள் தொடக்கப் புள்ளியை அடையாளம் காண SkillPath உதவுகிறது. உங்கள் முடிவுகள் வழிகாட்டுதல் மட்டுமே, வரம்புகள் அல்ல.",
      "ඔබේ ආරම්භක ස්ථානය හඳුනා ගැනීමට SkillPath උදව් කරයි. ඔබේ ප්‍රතිඵල මාර්ගෝපදේශ මිස සීමාවන් නොවේ."
    ],

    /* ---- Discover Skills (discover-skills.html) ---- */
    "STAGE 1 · DISCOVER YOURSELF": ["கட்டம் 1 · உங்களைக் கண்டறியுங்கள்", "අදියර 1 · ඔබව හඳුනාගන්න"],
    "Find out what you already know and what you can do.": [
      "உங்களுக்கு ஏற்கனவே தெரிந்ததையும் நீங்கள் செய்யக்கூடியதையும் கண்டறியுங்கள்.",
      "ඔබ දැනටමත් දන්නා දේ සහ කළ හැකි දේ සොයාගන්න."
    ],
    "What you will find on this page": ["இந்தப் பக்கத்தில் நீங்கள் காண்பவை", "මෙම පිටුවෙන් ඔබට හමුවන දේ"],
    "BEST FOR": ["சிறந்தது", "වඩාත් සුදුසු"],
    "WHAT IS INSIDE": ["உள்ளே இருப்பவை", "ඇතුළත ඇති දේ"],
    "HOW LONG": ["எவ்வளவு நேரம்", "කොපමණ වේලාවක්ද"],
    "WHAT YOU GET": ["உங்களுக்கு கிடைப்பது", "ඔබට ලැබෙන දේ"],
    "About 10 minutes for each activity. Try as many as you like.": [
      "ஒவ்வொரு செயல்பாட்டிற்கும் சுமார் 10 நிமிடங்கள். விரும்பியவற்றை முயற்சிக்கவும்.",
      "සෑම ක්‍රියාකාරකමකටම මිනිත්තු 10ක් පමණ. කැමති තරම් අත්හදා බලන්න."
    ],
    "A few simple questions to start": ["தொடங்க சில எளிய கேள்விகள்", "ආරම්භ කිරීමට සරල ප්‍රශ්න කිහිපයක්"],

    /* ---- Roadmap (roadmap.html) ---- */
    "Personalized Learning Roadmap": ["தனிப்பயனாக்கப்பட்ட கற்றல் வழிகாட்டி", "පෞද්ගලිකකරණය කළ ඉගෙනුම් මාර්ග සිතියම"],
    "Target career": ["இலக்குத் தொழில்", "ඉලක්ක වෘත්තිය"],
    "Study time per week": ["வாரத்திற்கு படிப்பு நேரம்", "සතියකට අධ්‍යයන කාලය"],
    "Study plan": ["படிப்புத் திட்டம்", "අධ්‍යයන සැලැස්ම"],

    /* ---- Auth: Login & Register ---- */
    "Welcome Back": ["மீண்டும் வருக", "නැවත සාදරයෙන් පිළිගනිමු"],
    "Start your career journey": ["உங்கள் தொழில் பயணத்தைத் தொடங்குங்கள்", "ඔබේ වෘත්තීය ගමන අරඹන්න"],
    "Create Your Account": ["உங்கள் கணக்கை உருவாக்குங்கள்", "ඔබේ ගිණුම සාදන්න"],
    "Create Account": ["கணக்கை உருவாக்கு", "ගිණුම සාදන්න"],
    "Fill in your details below. All fields are required.": [
      "கீழே உங்கள் விவரங்களைப் பூர்த்தி செய்யவும். அனைத்து புலங்களும் அவசியம்.",
      "පහත ඔබේ විස්තර පුරවන්න. සියලුම ක්ෂේත්‍ර අවශ්‍ය වේ."
    ],
    "Full name": ["முழுப் பெயர்", "සම්පූර්ණ නම"],
    "Student ID": ["மாணவர் அடையாள எண்", "ශිෂ්‍ය හැඳුනුම්පත් අංකය"],
    "University email": ["பல்கலைக்கழக மின்னஞ்சல்", "විශ්වවිද්‍යාල විද්‍යුත් තැපෑල"],
    "Email address": ["மின்னஞ்சல் முகவரி", "විද්‍යුත් තැපැල් ලිපිනය"],
    "University name": ["பல்கலைக்கழகத்தின் பெயர்", "විශ්වවිද්‍යාලයේ නම"],
    "Degree programme": ["பட்டப்படிப்பு", "උපාධි වැඩසටහන"],
    "Select your programme": ["உங்கள் பட்டப்படிப்பைத் தேர்ந்தெடுக்கவும்", "ඔබේ උපාධි වැඩසටහන තෝරන්න"],
    "Academic year": ["கல்வியாண்டு", "අධ්‍යයන වර්ෂය"],
    "Select your year": ["உங்கள் ஆண்டைத் தேர்ந்தெடுக்கவும்", "ඔබේ වර්ෂය තෝරන්න"],
    "Year 1": ["ஆண்டு 1", "1 වන වසර"],
    "Year 2": ["ஆண்டு 2", "2 වන වසර"],
    "Year 3": ["ஆண்டு 3", "3 වන වසර"],
    "Year 4": ["ஆண்டு 4", "4 වන වසර"],
    "Password": ["கடவுச்சொல்", "මුරපදය"],
    "Confirm password": ["கடவுச்சொல்லை உறுதிப்படுத்தவும்", "මුරපදය තහවුරු කරන්න"],
    "Show": ["காட்டு", "පෙන්වන්න"],
    "Hide": ["மறை", "සඟවන්න"],
    "Show password": ["கடவுச்சொல்லைக் காட்டு", "මුරපදය පෙන්වන්න"],
    "Hide password": ["கடவுச்சொல்லை மறை", "මුරපදය සඟවන්න"],
    "Remember me": ["என்னை நினைவில் கொள்", "මාව මතක තබා ගන්න"],
    "Use 8 or more characters with letters, numbers and symbols.": [
      "எழுத்துக்கள், எண்கள் மற்றும் குறியீடுகளுடன் 8 அல்லது அதற்கு மேற்பட்ட எழுத்துக்களைப் பயன்படுத்தவும்.",
      "අකුරු, ඉලක්කම් සහ සංකේත සමඟ අක්ෂර 8ක් හෝ වැඩි ගණනක් භාවිත කරන්න."
    ],
    "Already have an account?": ["ஏற்கனவே கணக்கு உள்ளதா?", "දැනටමත් ගිණුමක් තිබේද?"],
    "Don't have an account?": ["கணக்கு இல்லையா?", "ගිණුමක් නැද්ද?"],
    "Terms and Conditions": ["விதிமுறைகள் மற்றும் நிபந்தனைகள்", "නියමයන් සහ කොන්දේසි"],
    "Privacy Policy": ["தனியுரிமைக் கொள்கை", "රහස්‍යතා ප්‍රතිපත්තිය"],
    "I agree to the": ["நான் ஒப்புக்கொள்கிறேன்:", "මම එකඟ වෙමි:"],
    "Sign in": ["உள்நுழைக", "පිවිසෙන්න"],

    /* ---- Settings & Language Section ---- */
    "Appearance": ["தோற்றம்", "පෙනුම"],
    "Appearance settings": ["தோற்ற அமைப்புகள்", "පෙනුම සැකසුම්"],
    "Language settings": ["மொழி அமைப்புகள்", "භාෂා සැකසුම්"],
    "Choose your preferred language. It applies right away across SkillPath.": [
      "உங்கள் விருப்ப மொழியைத் தேர்ந்தெடுக்கவும். இது SkillPath முழுவதும் உடனடியாகப் பயன்படுத்தப்படும்.",
      "ඔබ කැමති භාෂාව තෝරන්න. එය SkillPath පුරාම වහාම ක්‍රියාත්මක වේ."
    ],
    "Account settings": ["கணக்கு அமைப்புகள்", "ගිණුම් සැකසුම්"],
    "Password settings": ["கடவுச்சொல் அமைப்புகள்", "මුරපද සැකසුම්"],
    "Notification settings": ["அறிவிப்பு அமைப்புகள்", "දැනුම්දීම් සැකසුම්"],
    "Privacy": ["தனியுரிமை", "රහස්‍යතාව"],
    "Account actions": ["கணக்கு நடவடிக்கைகள்", "ගිණුම් ක්‍රියාමාර්ග"],
    "Notifications": ["அறிவிப்புகள்", "දැනුම්දීම්"],
    "Light mode": ["ஒளி பயன்முறை", "ආලෝක ප්‍රකාරය"],
    "Dark mode": ["இருண்ட பயன்முறை", "අඳුරු ප්‍රකාරය"],
    "☀️ Light mode": ["☀️ ஒளி பயன்முறை", "☀️ ආලෝක ප්‍රකාරය"],
    "🌙 Dark mode": ["🌙 இருண்ட பயன்முறை", "🌙 අඳුරු ප්‍රකාරය"],
    "Privacy settings": ["தனியுரிமை அமைப்புகள்", "රහස්‍යතා සැකසුම්"],
    "Save privacy settings": ["தனியுரிமை அமைப்புகளைச் சேமி", "රහස්‍යතා සැකසුම් සුරකින්න"],
    "Delete account": ["கணக்கை நீக்கு", "ගිණුම මකන්න"],
    "Bright and clean": ["பிரகாசமான மற்றும் சுத்தமான", "දීප්තිමත් සහ පැහැදිලි"],
    "Easier on the eyes at night": ["இரவில் கண்களுக்கு இதமானது", "රාත්‍රියේදී ඇස්වලට පහසුයි"],
    "Save preferences": ["விருப்பங்களைச் சேமி", "මනාප සුරකින්න"],
    "Update password": ["கடவுச்சொல்லைப் புதுப்பிக்கவும்", "මුරපදය යාවත්කාලීන කරන්න"],
    "Current password": ["தற்போதைய கடவுச்சொல்", "වත්මන් මුරපදය"],
    "New password": ["புதிய கடவுச்சொல்", "නව මුරපදය"],
    "Confirm new password": ["புதிய கடவுச்சொல்லை உறுதிப்படுத்தவும்", "නව මුරපදය තහවුරු කරන්න"],
    "Daily": ["தினமும்", "දිනපතා"],
    "Weekly": ["வாரந்தோறும்", "සතිපතා"],
    "Monthly": ["மாதந்தோறும்", "මාසිකව"],
    "Every term": ["ஒவ்வொரு பருவமும்", "සෑම වාරයකම"],
    "Email notifications": ["மின்னஞ்சல் அறிவிப்புகள்", "විද්‍යුත් තැපැල් දැනුම්දීම්"],
    "Learning reminders": ["கற்றல் நினைவூட்டல்கள்", "ඉගෙනුම් මතක් කිරීම්"],
    "Skill discovery reminders": ["திறன் கண்டறிதல் நினைவூட்டல்கள்", "කුසලතා හඳුනාගැනීමේ මතක් කිරීම්"],
    "Student": ["மாணவர்", "ශිෂ්‍යයා"]
  };

  /* Dynamic regex patterns for counters and step strings */
  const PATTERNS = [
    {
      re: /^(\d+)\s+of\s+(\d+)$/i,
      ta: (m, a, b) => `${b} இல் ${a}`,
      si: (m, a, b) => `${b} න් ${a}`
    },
    {
      re: /^(\d+)\s+of\s+(\d+)\s+topics learned\s*\((\d+%)\)$/i,
      ta: (m, a, b, p) => `${b} இல் ${a} தலைப்புகள் கற்கப்பட்டன (${p})`,
      si: (m, a, b, p) => `මාතෘකා ${b} න් ${a} ක් ඉගෙන ගෙන ඇත (${p})`
    },
    {
      re: /^\((\d+)\s+of\s+(\d+)\s+done\)$/i,
      ta: (m, a, b) => `(${b} இல் ${a} முடிந்தது)`,
      si: (m, a, b) => `(${b} න් ${a} අවසන්)`
    },
    {
      re: /^\((\d+)\s+of\s+(\d+)\s+answered\)$/i,
      ta: (m, a, b) => `(${b} இல் ${a} பதிலளிக்கப்பட்டது)`,
      si: (m, a, b) => `(${b} න් ${a} පිළිතුරු දී ඇත)`
    },
    {
      re: /^STEP\s+(\d+)\s+OF\s+(\d+)\s*[·\u00b7]\s*WHAT TO DO NEXT$/i,
      ta: (m, a, b) => `கட்டம் ${a} / ${b} · அடுத்து செய்ய வேண்டியது`,
      si: (m, a, b) => `පියවර ${a} / ${b} · ඊළඟට කළ යුතු දේ`
    },
    {
      re: /^Your route\s*[·\u00b7]\s*follow these 4 steps in order\.\s*You are on step (\d+)\.$/i,
      ta: (m, a) => `உங்கள் வழி · இந்த 4 படிகளை வரிசையாகப் பின்பற்றுங்கள். நீங்கள் படி ${a}-இல் உள்ளீர்கள்.`,
      si: (m, a) => `ඔබේ මාර්ගය · මෙම පියවර 4 පිළිවෙළින් අනුගමනය කරන්න. ඔබ පියවර ${a} හි සිටී.`
    },
    {
      re: /^(\d+)\s+hours$/i,
      ta: (m, h) => `${h} மணிநேரம்`,
      si: (m, h) => `පැය ${h}`
    },
    {
      re: /^Your roadmap to becoming a (.+)$/i,
      ta: (m, role) => `${translateText(role, "ta")} ஆவதற்கான உங்கள் வழிகாட்டி`,
      si: (m, role) => `${translateText(role, "si")} කෙනෙකු වීමේ ඔබේ මාර්ග සිතියම`
    },
    {
      re: /^Learn Roadmap for a (.+)$/i,
      ta: (m, role) => `${translateText(role, "ta")} கற்றல் வழிகாட்டி`,
      si: (m, role) => `${translateText(role, "si")} සඳහා ඉගෙනුම් මාර්ග සිතියම`
    }
  ];

  function normalizeLang(lang) {
    const code = String(lang || "").trim().toLowerCase();
    return VALID_CODES.has(code) ? code : "en";
  }

  function translateText(input, lang) {
    const target = normalizeLang(lang);
    const raw = String(input == null ? "" : input);
    if (target === "en") return raw;

    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    const trimmed = raw.trim();
    if (!trimmed) return raw;

    const col = target === "ta" ? 0 : 1;
    if (Object.prototype.hasOwnProperty.call(DICT, trimmed)) {
      return lead + DICT[trimmed][col] + trail;
    }

    for (let i = 0; i < PATTERNS.length; i++) {
      const p = PATTERNS[i];
      if (p.re.test(trimmed)) {
        const fn = target === "ta" ? p.ta : p.si;
        return lead + trimmed.replace(p.re, fn) + trail;
      }
    }

    return raw;
  }

  function getSavedLang() {
    try {
      return normalizeLang(localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return "en";
    }
  }

  function saveLang(lang) {
    const code = normalizeLang(lang);
    try { localStorage.setItem(STORAGE_KEY, code); } catch (e) {}
    return code;
  }

  const CACHE_PREFIX = "skillpath-i18n-cache-";
  const MAX_LOCAL_CACHE = 1500;
  const BATCH_MAX_ITEMS = 35;
  const BATCH_MAX_CHARS = 5500;
  const MAX_CONCURRENT_BATCHES = 2;

  /* Persistent in-memory + localStorage cache per target language */
  const memCache = { ta: {}, si: {} };
  const loadedCache = { ta: false, si: false };
  const failedTexts = { ta: new Set(), si: new Set() };
  const inflightTexts = { ta: new Set(), si: new Set() };
  let activeRequests = 0;
  let langEpoch = 0;

  function loadLocalCache(lang) {
    if (lang !== "ta" && lang !== "si") return {};
    if (loadedCache[lang]) return memCache[lang];
    loadedCache[lang] = true;
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + lang);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          memCache[lang] = parsed;
        }
      }
    } catch (e) {}
    return memCache[lang];
  }

  let cacheSaveTimer = null;
  function scheduleSaveCache(lang) {
    if (lang !== "ta" && lang !== "si") return;
    clearTimeout(cacheSaveTimer);
    cacheSaveTimer = setTimeout(() => {
      try {
        const obj = memCache[lang];
        const keys = Object.keys(obj);
        if (keys.length > MAX_LOCAL_CACHE) {
          const keep = keys.slice(keys.length - MAX_LOCAL_CACHE);
          const trimmed = {};
          keep.forEach(k => { trimmed[k] = obj[k]; });
          memCache[lang] = trimmed;
        }
        localStorage.setItem(CACHE_PREFIX + lang, JSON.stringify(memCache[lang]));
      } catch (e) {}
    }, 300);
  }

  function hasLatinLetters(str) {
    return /[A-Za-z]/.test(str);
  }

  function isNonTranslatableValue(trimmed) {
    if (!trimmed || trimmed.length <= 1) return true;
    if (!hasLatinLetters(trimmed)) return true;
    // Skip brand name, emails, URLs, student IDs, or pure short initial badges (e.g. "KR", "NS")
    if (trimmed === "SkillPath") return true;
    if (/^https?:\/\/\S+$/i.test(trimmed)) return true;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) return true;
    if (/^[0-9]{4}[A-Z]{2,5}[0-9]{2,5}$/i.test(trimmed)) return true;
    if (/^[A-Z]{1,2}$/.test(trimmed)) return true;
    // Already contains Tamil or Sinhala script
    if (/[\u0B80-\u0BFF\u0D80-\u0DFF]/.test(trimmed)) return true;
    return false;
  }

  function lookupTranslation(input, lang) {
    const target = normalizeLang(lang);
    const raw = String(input == null ? "" : input);
    if (target === "en") return { text: raw, matched: true };

    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    const trimmed = raw.trim();
    if (!trimmed) return { text: raw, matched: true };

    // 1. Check built-in exact dictionary & dynamic regex patterns
    const col = target === "ta" ? 0 : 1;
    if (Object.prototype.hasOwnProperty.call(DICT, trimmed)) {
      return { text: lead + DICT[trimmed][col] + trail, matched: true };
    }
    for (let i = 0; i < PATTERNS.length; i++) {
      const p = PATTERNS[i];
      if (p.re.test(trimmed)) {
        const fn = target === "ta" ? p.ta : p.si;
        return { text: lead + trimmed.replace(p.re, fn) + trail, matched: true };
      }
    }

    // 2. Check cached server translations
    const cacheObj = loadLocalCache(target);
    if (Object.prototype.hasOwnProperty.call(cacheObj, trimmed)) {
      return { text: lead + cacheObj[trimmed] + trail, matched: true };
    }

    return { text: raw, matched: false };
  }

  function needsRemoteTranslation(input, lang) {
    const target = normalizeLang(lang);
    if (target === "en") return false;
    const trimmed = String(input == null ? "" : input).trim();
    if (isNonTranslatableValue(trimmed)) return false;
    return !lookupTranslation(trimmed, target).matched;
  }

  function setTranslatingUi(busy) {
    document.querySelectorAll(".lang-switcher").forEach(el => {
      el.classList.toggle("is-translating", Boolean(busy));
      el.setAttribute("aria-busy", busy ? "true" : "false");
    });
  }

  /* ---- Browser DOM Translation Engine ---- */
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "TEXTAREA"]);
  const origTextMap = new WeakMap();
  const origAttrMap = new WeakMap();
  const origTitle = { value: null };
  let currentLang = "en";
  let observer = null;
  let applying = false;
  let applyTimer = null;

  function ensureFonts() {
    if (typeof document === "undefined") return;
    if (document.getElementById("skillpath-i18n-fonts")) return;
    const link = document.createElement("link");
    link.id = "skillpath-i18n-fonts";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Sinhala:wght@400;600;700&family=Noto+Sans+Tamil:wght@400;600;700&display=swap";
    document.head.appendChild(link);
  }

  function isSkippedNode(node) {
    let cur = node.nodeType === 1 ? node : node.parentElement;
    while (cur) {
      const tag = String(cur.tagName || "").toUpperCase();
      if (SKIP_TAGS.has(tag)) return true;
      if (cur.classList && (cur.classList.contains("lang-switcher") || cur.classList.contains("lang-card"))) return true;
      if (cur.getAttribute && (cur.getAttribute("data-no-i18n") === "true" || cur.getAttribute("data-user-content") === "true")) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function isVisibleForBatch(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return false;
    return el.tagName !== "SCRIPT" && el.tagName !== "STYLE";
  }

  function translateElementAttrs(el, lang, missingSet, prevLangOverride) {
    if (!el || el.nodeType !== 1 || isSkippedNode(el)) return;
    const prevLang = prevLangOverride || currentLang;
    const attrs = ["placeholder", "aria-label", "title"];
    let saved = origAttrMap.get(el);
    if (!saved) {
      saved = {};
      origAttrMap.set(el, saved);
    }
    attrs.forEach(attr => {
      if (!el.hasAttribute(attr)) return;
      const cur = el.getAttribute(attr);
      if (saved[attr] === undefined) {
        saved[attr] = cur;
      } else {
        const prevRendered = lookupTranslation(saved[attr], prevLang).text;
        if (cur !== prevRendered && cur !== saved[attr]) {
          saved[attr] = cur;
        }
      }
      const res = lookupTranslation(saved[attr], lang);
      if (cur !== res.text) el.setAttribute(attr, res.text);
      if (missingSet && lang !== "en" && !res.matched && isVisibleForBatch(el)) {
        const t = String(saved[attr] || "").trim();
        if (!isNonTranslatableValue(t) && !failedTexts[lang].has(t) && !inflightTexts[lang].has(t)) {
          missingSet.add(t);
        }
      }
    });
  }

  function buildBatches(items) {
    const batches = [];
    let batch = [];
    let chars = 0;
    for (let i = 0; i < items.length; i++) {
      const s = items[i];
      if (batch.length > 0 && (batch.length >= BATCH_MAX_ITEMS || chars + s.length > BATCH_MAX_CHARS)) {
        batches.push(batch);
        batch = [];
        chars = 0;
      }
      batch.push(s);
      chars += s.length;
    }
    if (batch.length > 0) batches.push(batch);
    return batches;
  }

  async function requestRemoteTranslations(lang, missingList, epoch) {
    if (!missingList.length || lang === "en") return;
    const batches = buildBatches(missingList);
    missingList.forEach(s => inflightTexts[lang].add(s));

    let nextIdx = 0;
    async function worker() {
      while (nextIdx < batches.length) {
        if (epoch !== langEpoch || currentLang !== lang) return;
        const batch = batches[nextIdx++];
        activeRequests++;
        setTranslatingUi(true);
        try {
          const resp = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ targetLang: lang, texts: batch })
          });
          if (!resp.ok) {
            batch.forEach(s => failedTexts[lang].add(s));
            continue;
          }
          const data = await resp.json().catch(() => null);
          if (!data || !Array.isArray(data.translations) || data.translations.length !== batch.length) {
            batch.forEach(s => failedTexts[lang].add(s));
            continue;
          }
          const cacheObj = loadLocalCache(lang);
          for (let i = 0; i < batch.length; i++) {
            const src = batch[i];
            const dst = typeof data.translations[i] === "string" && data.translations[i].trim()
              ? data.translations[i].trim()
              : src;
            cacheObj[src] = dst;
          }
          scheduleSaveCache(lang);
          if (epoch === langEpoch && currentLang === lang) {
            apply(document.body, lang, { skipRemote: true });
          }
        } catch (err) {
          batch.forEach(s => failedTexts[lang].add(s));
        } finally {
          batch.forEach(s => inflightTexts[lang].delete(s));
          activeRequests = Math.max(0, activeRequests - 1);
          setTranslatingUi(activeRequests > 0);
        }
      }
    }

    const workers = [];
    const count = Math.min(MAX_CONCURRENT_BATCHES, batches.length);
    for (let w = 0; w < count; w++) workers.push(worker());
    await Promise.all(workers);
  }

  function apply(rootNode, langOverride, opts) {
    if (typeof document === "undefined") return;
    const lang = normalizeLang(langOverride || currentLang);
    const prevLang = opts && opts.prevLang ? normalizeLang(opts.prevLang) : currentLang;
    const targetRoot = rootNode || document.body;
    if (!targetRoot) return;
    const skipRemote = Boolean(opts && opts.skipRemote);
    const missingSet = !skipRemote && lang !== "en" ? new Set() : null;

    applying = true;
    try {
      if (origTitle.value === null) origTitle.value = document.title;
      const titleRes = lookupTranslation(origTitle.value, lang);
      document.title = titleRes.text;
      if (missingSet && !titleRes.matched) {
        const tt = origTitle.value.trim();
        if (!isNonTranslatableValue(tt) && !failedTexts[lang].has(tt) && !inflightTexts[lang].has(tt)) {
          missingSet.add(tt);
        }
      }

      const walker = document.createTreeWalker(targetRoot, 4 /* NodeFilter.SHOW_TEXT */);
      let node;
      while ((node = walker.nextNode())) {
        if (isSkippedNode(node)) continue;
        const val = node.nodeValue;
        if (!val || !val.trim()) continue;

        // Lock implicit <option> value before translating display text so forms submit canonical English values
        if (node.parentElement && node.parentElement.tagName === "OPTION" && !node.parentElement.hasAttribute("value")) {
          node.parentElement.setAttribute("value", val.trim());
        }

        let baseline = origTextMap.get(node);
        if (baseline === undefined) {
          baseline = val;
          origTextMap.set(node, baseline);
        } else {
          const prevRendered = lookupTranslation(baseline, prevLang).text;
          if (val !== prevRendered && val !== baseline) {
            baseline = val;
            origTextMap.set(node, baseline);
          }
        }

        const res = lookupTranslation(baseline, lang);
        if (val !== res.text) node.nodeValue = res.text;
        if (missingSet && !res.matched && isVisibleForBatch(node)) {
          const t = baseline.trim();
          if (!isNonTranslatableValue(t) && !failedTexts[lang].has(t) && !inflightTexts[lang].has(t)) {
            missingSet.add(t);
          }
        }
      }

      if (targetRoot.querySelectorAll) {
        targetRoot.querySelectorAll("[placeholder], [aria-label], [title]").forEach(el => {
          translateElementAttrs(el, lang, missingSet, prevLang);
        });
      }
    } finally {
      applying = false;
    }

    if (missingSet && missingSet.size > 0) {
      requestRemoteTranslations(lang, Array.from(missingSet), langEpoch);
    }
  }

  function syncSwitcherControls(lang) {
    document.querySelectorAll(".lang-select").forEach(sel => {
      if (sel.value !== lang) sel.value = lang;
    });
    document.querySelectorAll(".lang-card[data-lang-choice]").forEach(btn => {
      const active = btn.getAttribute("data-lang-choice") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function createSwitcherElement() {
    const wrap = document.createElement("div");
    wrap.className = "lang-switcher";
    wrap.setAttribute("data-no-i18n", "true");

    const ico = document.createElement("span");
    ico.className = "lang-ico";
    ico.setAttribute("aria-hidden", "true");
    ico.textContent = "🌐";

    const sel = document.createElement("select");
    sel.className = "lang-select";
    sel.setAttribute("aria-label", "Language");
    LANGUAGES.forEach(item => {
      const opt = document.createElement("option");
      opt.value = item.code;
      opt.textContent = item.native;
      if (item.code === currentLang) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", () => setLang(sel.value));

    wrap.append(ico, sel);
    return wrap;
  }

  function injectSwitchers() {
    if (document.querySelector(".lang-switcher")) return;
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn && themeBtn.parentElement) {
      themeBtn.parentElement.insertBefore(createSwitcherElement(), themeBtn);
      return;
    }
    const navLinks = document.getElementById("navLinks") || document.querySelector(".topbar") || document.querySelector(".ep-top-right");
    if (navLinks) {
      navLinks.appendChild(createSwitcherElement());
    }
  }

  function injectSettingsLanguagePanel() {
    const appearance = document.getElementById("appearance");
    if (!appearance || document.getElementById("language")) return;

    const section = document.createElement("section");
    section.className = "panel";
    section.id = "language";
    section.setAttribute("aria-labelledby", "hLang");

    const heading = document.createElement("h2");
    heading.id = "hLang";
    heading.textContent = "Language settings";

    const hint = document.createElement("p");
    hint.className = "hint";
    hint.textContent = "Choose your preferred language. It applies right away across SkillPath.";

    const grid = document.createElement("div");
    grid.className = "lang-cards";
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Choose language");
    grid.setAttribute("data-no-i18n", "true");

    LANGUAGES.forEach(item => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-card" + (item.code === currentLang ? " active" : "");
      btn.setAttribute("data-lang-choice", item.code);
      btn.setAttribute("aria-pressed", String(item.code === currentLang));
      btn.innerHTML = `<b>${item.native}</b><small>${item.label} · ${item.sub}</small>`;
      btn.addEventListener("click", () => setLang(item.code));
      grid.appendChild(btn);
    });

    section.append(heading, hint, grid);
    appearance.parentElement.insertBefore(section, appearance.nextSibling);
  }

  function setLang(lang) {
    const next = saveLang(lang);
    const prev = currentLang;
    langEpoch++;
    currentLang = next;
    if (next === "ta" || next === "si") failedTexts[next].clear();
    document.documentElement.setAttribute("lang", next);
    document.documentElement.setAttribute("data-lang", next);
    syncSwitcherControls(next);
    if (next !== "en") ensureFonts();
    else setTranslatingUi(false);
    apply(document.body, next, { prevLang: prev });
    if (prev !== next) {
      window.dispatchEvent(new CustomEvent("skillpath:langchange", { detail: { lang: next } }));
    }
    return next;
  }

  function startObserver() {
    if (observer || typeof MutationObserver === "undefined" || !document.body) return;
    observer = new MutationObserver(() => {
      if (applying || currentLang === "en") return;
      clearTimeout(applyTimer);
      applyTimer = setTimeout(() => {
        if (!applying && currentLang !== "en") apply(document.body, currentLang);
      }, 120);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function initBrowser() {
    currentLang = getSavedLang();
    document.documentElement.setAttribute("lang", currentLang);
    document.documentElement.setAttribute("data-lang", currentLang);
    if (currentLang !== "en") ensureFonts();

    const boot = () => {
      injectSwitchers();
      injectSettingsLanguagePanel();
      syncSwitcherControls(currentLang);
      if (currentLang !== "en") apply(document.body, currentLang);
      startObserver();
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
  }

  return {
    STORAGE_KEY,
    CACHE_PREFIX,
    LANGUAGES,
    DICT,
    normalizeLang,
    translateText,
    needsRemoteTranslation,
    buildBatches,
    getLang: () => (typeof window !== "undefined" ? currentLang : "en"),
    setLang,
    apply,
    initBrowser
  };
});
