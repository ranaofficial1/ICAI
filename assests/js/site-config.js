/* =====================================================================
   SITE SETTINGS  /  साइट की सेटिंग्स  ,   सिर्फ़ इसी फ़ाइल में बदलाव करें
   ---------------------------------------------------------------------
   यहाँ जो भी बदलेंगे वो वेबसाइट के सभी पेजों के हेडर / फुटर /
   मोबाइल मेन्यू में अपने-आप बदल जाएगा।

   • REGISTER BUTTON का लिंक बदलना है?  ->  नीचे  registerUrl  बदलें
   • फ़ोन / ईमेल / पता बदलना है?        ->  नीचे  contact  वाला हिस्सा
   • मेन्यू में लिंक जोड़ना/हटाना है?     ->  नीचे  menu  वाला हिस्सा
   • फुटर के लिंक बदलने हैं?             ->  footerQuickLinks / footerMoreLinks
   • लोगो बदलना है?                     ->  assests/img/ में नई इमेज डालें
                                          (वही नाम रखें) या नीचे नाम बदलें
   • रंग (colors) बदलने हैं?             ->  assests/css/theme.css
   ===================================================================== */

window.SITE_CONFIG = {

  /* ---------- 1) REGISTER BUTTON (हेडर, मोबाइल मेन्यू, फुटर, होमपेज) ---------- */
  registerUrl: "https://bangaloreicai.org/home/online_registration",

  /* बटन पर जो लिखा दिखता है */
  registerLabelHeader: "Register",              // हेडर का बटन
  registerLabelMobile: "Register for an event", // मोबाइल मेन्यू का बटन
  registerLabelFooter: "Event registration",    // फुटर "Quick links" में

  /* ---------- 2) नाम, लोगो, संपर्क ---------- */
  brandName: "ICAI Bengaluru Branch (SIRC)",
  orgName: "The Institute of Chartered Accountants of India",   // header: second line under the branch name
  logoHomeLabel: "ICAI Bengaluru Branch (SIRC), home",

  /* इमेज फाइलें  (assests/img/ फोल्डर में) */
  logos: {
    emblem: "img/icai-emblem.png",          // ICAI emblem in the header
    footerIcai: "img/logo-footer-icai.png",
    footerCa: "img/logo-footer-ca.png"
  },

  contact: {
    phoneTel: "+918043944868",              // tel: लिंक के लिए (बिना स्पेस)
    phoneTop: "080 4394 4868",              // ऊपर की पट्टी और मोबाइल मेन्यू में
    phoneFooter: "080 4394 4868 / 876",     // फुटर में
    email: "blritt@icai.org",
    address: "ICAI Bhawan, 16/0 Millers Tank Bed Area, Vasanth Nagar, Bengaluru 560052, Karnataka"
  },

  social: {
    facebook: "https://www.facebook.com/bangaloreicai/",
    youtube: "https://www.youtube.com/channel/UC3P24xZySPcyEz3YJmw3qQQ",
    androidApp: "https://play.google.com/store/apps/details?id=com.bangaloreicai.app"
  },

  copyright: "© 2026 ICAI Bengaluru Branch (SIRC)",

  /* ---------- 3) सबसे ऊपर की पतली पट्टी ---------- */
  topBar: {
    upcomingEventsCount: 12,   // "Upcoming events 12" वाला नंबर
    links: [
      { label: "Live TV",    href: "https://bangaloreicai.org/home/livetv" },
      { label: "Job portal", href: "http://jobportal.bangaloreicai.org/" }
    ],
    loginLabel: "SSP Login",
    loginHref: "https://eservices.icai.org/"
  },

  /* ---------- 4) MAIN MENU (डेस्कटॉप + मोबाइल दोनों के लिए एक ही) ----------
     हर आइटम:  { label: "नाम", href: "लिंक" }
     ड्रॉपडाउन: { label: "नाम", href: "लिंक", children: [ ...आइटम... ] }
     (children के अंदर फिर children डालने पर सब-मेन्यू बनता है)          */
  menu: [
    { label: "Home", href: "/index.html", linkParent: true, children: [
      { label: "About", href: "/about.html" },
      { label: "Managing Committee", href: "/managing_committee.html" },
      { label: "Roll of Honor", href: "/roll_of_honor.html" },
      { label: "Chairman's Desk", href: "/chairman_desk.html" },
      { label: "Media Corner", href: "/media_corner.html" },
      { label: "Gallery", href: "/gallery.html" }
    ]},
    { label: "Members", children: [
      { label: "Members Event", href: "/member_events.html" },
      { label: "All Forms", href: "https://icai.org/new_post.html?post_id=1564&c_id=89" },
      { label: "MDP", href: "/mdp.html", children: [
        { label: "MDP", href: "/mdp.html" },
        { label: "FNFE", href: "/fnfe.html" },
        { label: "Member Courses", href: "/member_courses.html" }
      ]},
      { label: "Know Your CPE", href: "http://cpe.icai.org/" },
      { label: "E-payments terms & Conditions", href: "/epayments.html", children: [
        { label: "E-payments terms & Conditions", href: "/epayments.html" },
        { label: "Privacy-Policy", href: "/privacy_policy.html" },
        { label: "Cancellation-Policy", href: "/cancellation_policy.html" },
        { label: "Refund-Policy", href: "/refund_policy.html" }
      ]}
    ]},
    { label: "Students", children: [
      { label: "E-Book", href: "http://ebook.bangaloreicai.org/" },
      { label: "SICASA", href: "/sicasa_about.html", children: [
        { label: "About", href: "/sicasa_about.html" },
        { label: "Chairman's Message", href: "/sicasa_chairman_message.html" },
        { label: "Newsletter", href: "/newsletters.html" }
      ]},
      { label: "Student's Events", href: "/calender_events.html" },
      { label: "CA Course", href: "https://www.icai.org/post.html?post_id=254&c_id=109" },
      { label: "Information Technology Training", href: "/itt_training.html", children: [
        { label: "Information Technology Training", href: "/itt_training.html" },
        { label: "IIT Registration", href: "/registration.html" },
        { label: "IIT Results", href: "/results.html" },
        { label: "IIT Certificate", href: "/certificate.html" },
        { label: "IIT Module test & Exam", href: "/module-test.html" }
      ]},
      { label: "Advanced Information Technology", href: "/advanced_itt.html", children: [
        { label: "AIT Training", href: "/advanced_itt.html" },
        { label: "AIT Registration", href: "/ait_registration.html" },
        { label: "AIT Re-test", href: "/ait_retest.html" },
        { label: "AIT Certificate", href: "/ait_certificate.html" },
        { label: "Final Exam", href: "#" }
      ]},
      { label: "Orientation Course", href: "/orientation_course.html" },
      { label: "GMCS/GMCS-II", href: "/gmcs.html" },
      { label: "All Forms", href: "https://icai.org/new_post.html?post_id=721&c_id=120" },
      { label: "Online Registration Portal for ICITSS-IT (ITT) / AICITSS-Adv.ITT / ICITSS-OC / AICITSS-MCS (GMCS2)",
        href: "https://www.icaionlineregistration.org/index.html" },
      { label: "Registration letter", href: "http://sircoficai.org/students/index.html" }
    ]},
    { label: "Resources", children: [
      { label: "News Letter", href: "/bengaluru_branch_newsletters.html" },
      { label: "ICAI Tube", href: "/icai_tube.html" },
      { label: "Live Tv", href: "/live_tv.html" },
      { label: "Background Material", href: "/background_materials.html" },
      { label: "Annual Report & Financial Statements", href: "/annual_report_financial_statements.html" },
      { label: "Activity Report", href: "/activity_report.html" }
    ]},
    { label: "Contact", children: [
      { label: "Contact Us", href: "/contact_us.html" },
      { label: "Branch Contacts", href: "/branch_contact.html" }
    ]}
  ],

  /* ---------- 5) फुटर के लिंक ---------- */
  /* "Event registration" लिंक अपने-आप registerUrl से जुड़ता है (नीचे  "@register") */
  footerQuickLinks: [
    { label: "About the branch", href: "/about.html" },
    { label: "Managing Committee", href: "/managing_committee.html" },
    { label: "@register" },
    { label: "Newsletters", href: "/bengaluru_branch_newsletters.html" },
    { label: "Gallery", href: "/gallery.html" },
    { label: "Grievance cell", href: "https://bangaloreicai.org/home/suggestion" }
  ],

  footerMoreLinks: [
    { label: "SSP Login", href: "https://eservices.icai.org/" },
    { label: "Photo gallery", href: "/gallery.html" },
    { label: "Video library", href: "/icai_tube.html" },
    { label: "Background material", href: "/background_materials.html" },
    { label: "Annual reports", href: "/annual_report_financial_statements.html" },
    { label: "SIRC of ICAI", href: "http://sircoficai.org/" }
  ],

  footerPolicyLinks: [
    { label: "Privacy policy", href: "/privacy_policy.html" },
    { label: "Refund policy", href: "/refund_policy.html" },
    { label: "Cancellation policy", href: "/cancellation_policy.html" },
    { label: "E-payment terms", href: "/epayments.html" }
  ],

  newsletterBox: {
    title: "Get the newsletter",
    text: "Monthly branch news and upcoming programmes, by email.",
    placeholder: "Your email address",
    button: "Subscribe"
  }
};
