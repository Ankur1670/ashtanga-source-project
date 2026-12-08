/* ==========================================================
   AYURVEDA COURSE: all the page text, word for word from the content.
   Edit the words here. The designs are in AyurvedaSections.jsx.
   Typos from the content are kept as written.
   Lines like "Vata: air and ether" are kept as "label" + "text", with the
   colon kept at the end of the label.
========================================================== */

/* ---------- h1 paragraph (enquiry section, left side) ---------- */
export const introAy = {
  h1: "Ayurveda Course in Rishikesh",
  text: "Our Ayurveda course in Rishikesh teaches you the basics of Ayurveda and the hands-on therapies of Panchakarma. You can choose a 7, 10 or 15 day course. It is open to beginners and professionals, and you get a certificate from our school at the end of it. The course follows the original ayurvedic methods and syllabus at our school in Rishikesh. Since 2017, we have been teaching in Rishikesh and our teachers have both practical and theoretical experience of the practices.",
};

/* ---------- 1. Ayurveda Courses in Rishikesh: Learn Ayurveda and Panchakarma (h2) ----------
   "packages" are the three dynamic cards under this h2 (7, 10 and 15 days).
   The card facts (level, daily training, fees) are the ones on the card
   example in the content. The one line in "summary" is from the FAQ. */
export const courses = {
  h2: "Ayurveda Courses in Rishikesh: Learn Ayurveda and Panchakarma",
  texts: [
    "Ayurveda is a thousand-year-old Indian science of health. It examines the person and focus on prevention and natural care in addition to a balanced lifestyle. Ayurveda courses in Rishikesh attract students from around the world because the town is known as the yoga capital, with the Ganga, the Himalayan foothills, temples and ashrams all around. Here it's a quiet place to learn.",
    "In our course, you learn Ayurveda and Panchakarma together. You learn the concepts and then apply them with your hands.",
  ],
  packages: [
    {
      days: "7",
      image: "/images/certified-course-1.webp",
      title: "7 Days Ayurveda Course",
      price: "364",
      level: "Beginner to Advance",
      duration: "7 Days",
      durationNote: "(2 \u2013 2.5 Hours a day including practical training)",
      daily: "2 \u2013 2.5 Hours Practical Daily",
      fees: "USD $364 /student",
      certification: "By Ashtanga Yoga In Rishikesh School",
      summary: "Basis, assessment of the dosha, Abhyanga are taught during the 7 days course.",
    },
    {
      days: "10",
      image: "/images/certified-course-3.webp",
      title: "10 Days Ayurveda Course",
      price: "520",
      level: "Beginner to Advance",
      duration: "10 Days",
      durationNote: "(2 \u2013 2.5 Hours a day including practical training)",
      daily: "2 \u2013 2.5 Hours Practical Daily",
      fees: "USD $520 /student",
      certification: "By Ashtanga Yoga In Rishikesh School",
      summary: "The10 day course adds Shirodhara, head and face massage, herbal oils and Marmapoints.",
    },
    {
      days: "15",
      image: "/images/certified-course-2.webp",
      title: "15 Days Ayurveda Course",
      price: "780",
      level: "Beginner to Advance",
      duration: "15 Days",
      durationNote: "(2 \u2013 2.5 Hours a day including practical training)",
      daily: "2 \u2013 2.5 Hours Practical Daily",
      fees: "USD $780 /student",
      certification: "By Ashtanga Yoga In Rishikesh School",
      summary: "The 15 day course is the complete therapist course.",
    },
  ],
  study: {
    h3: "Ayurveda Study Course for Beginners and Professionals",
    image: "/images/about-new-1.webp",
    imageAlt: "Student practising yoga at Ashtanga Yoga In Rishikesh",
    intro: "Our Ayurveda Study Course is for:",
    items: [
      { icon: "seed", text: "Complete beginners" },
      { icon: "lotus", text: "Yoga teachers (RYT 200 or RYT 500)" },
      { icon: "leaf", text: "Wellness practitioners" },
      { icon: "hands", text: "Massage therapists" },
    ],
    text: "No medical or Ayurveda background is required. We start with the fundamentals - the three doshas and the 5 elements and then progress with hands on therapies.",
  },
};

/* ---------- 2. What is Panchakarma in Ayurveda? (h2) ---------- */
export const panchakarma = {
  h2: "What is Panchakarma in Ayurveda?",
  texts: [
    "Panchakarma is a Sanskrit term which signifies five actions. It is a collection of cleansing treatments which cleanses toxins from the body and restore balance and energy.",
    "To understand it, you need to know a few simple ideas. According to ayurveda everything consists of five elements- air, water, fire, earth and ether. These combine to make three energies that are known as doshas or dosha combinations:",
  ],
  image: "/images/gallary-yoga-retreat-9.webp",
  imageAlt: "Student meditating in a quiet cave near Rishikesh",
  // the five elements named in the paragraph above (air, water, fire, earth and ether)
  elements: [
    { icon: "wind", label: "air" },
    { icon: "drop", label: "water" },
    { icon: "fire", label: "fire" },
    { icon: "mountain", label: "earth" },
    { icon: "sparkle", label: "ether" },
  ],
  doshas: [
    { icon: "wind", label: "Vata:", text: "air and ether" },
    { icon: "fire", label: "Pitta:", text: "fire and water" },
    { icon: "mountain", label: "Kapha:", text: "water and earth" },
  ],
  balance:
    "When the three doshas are in balance, you feel healthy in body, mind and spirit. Panchakarma helps to restore their balance.",
  how: {
    image: "/images/gallary-yoga-retreat-5.webp",
    h3: "Panchkarma in Ayurveda - How it cleanses the Body.",
    text: "Panchkarma in Ayurveda works step by step. The massages with the warm herbal oils, gentle touch and special treatments allow the body to release built up and harmful toxins. This provides deep cleaning and rejuvenation which will make you lighter, calmer and more energetic. Ayurveda and Panchakarma are used both to keep healthy people well and to support those who feel unwell.",
  },
  benefits: {
    image: "/images/about-new-2.webp",
    h3: "Ayurveda Panchakarma: Benefits",
    intro: "Ayurveda Panchakarma may help you with:",
    items: [
      "Deep cleansing of the body",
      "Balance of Vata, Pitta and Kapha",
      "Stress relief and better sleep",
      "Relaxed muscles and easier joint movement",
      "New energy and calm rest of mind",
    ],
    note: "The concepts of Ayurveda promote well-being but cannot substitute for medical care.",
  },
};

/* ---------- 3. Ayurveda Therapy Course: What You Will Learn (h2) ---------- */
export const therapy = {
  h2: "Ayurveda Therapy Course: What You Will Learn",
  text: "In our Ayurveda therapy program, the principles, as well as the hands-on aspects of each therapy are learned. You learn the oils and herbs used, the steps to follow and who each therapy suits.",
  lead: "You will learn:",
  items: [
    {
      icon: "massage",
      label: "Abhyanga (Oil Massage):",
      text: "A warm oil massage to relax body and mind. Promotes circulation and stress.",
    },
    {
      icon: "drop",
      label: "Shirodhara:",
      text: "A continuous stream of warm herbal oil falling on the forehead. Helps to calm down the mind and helps with sleep.",
    },
    {
      icon: "sparkle",
      label: "Marma massage:",
      text: "Gentle work on the body's vital energy points to improve body funcitioning.",
    },
    {
      icon: "fire",
      label: "Pinda Swedana:",
      text: "Warm herbal poultice massage is used to balance the doshas and loosen stiff joints and muscles. You will discover how to make poultices.",
    },
    {
      icon: "plant",
      label: "Patra Swedana:",
      text: "Massage using leaves in poult bags, normally applied for stiffness, joint pains. You learn the leaf recipe and its uses.",
    },
    {
      icon: "seed",
      label: "Kati Basti:",
      text: "An oil therapy for the lower back. You get to learn the technique & know the conditionsof using it.",
    },
    {
      icon: "wind",
      label: "Nasyam and Sarvangdhara:",
      text: "More therapies that are part of the course.",
    },
  ],
  theory: {
    h3: "Theory and Practical Training",
    intro: "Every day includes 2 to 2.5 hours of practical training. You also learn:",
    items: [
      {
        icon: "scales",
        label: "Dosha assessment:",
        text: "How to read a person's body type (Prakriti) and current balance (Vikriti)",
      },
      {
        icon: "pulse",
        label: "Pulse consultation:",
        text: "The traditional way to check health",
      },
      {
        icon: "plant",
        label: "Herbs and remedies:",
        text: "Simple herbs and oils and their uses",
      },
      {
        icon: "hands",
        label: "Full Ayurveda massage:",
        text: "Head, shoulders, back, feet, hands and face; pressure adjusted based on doshas (light for Vata, medium for Pitta and firm for Kapha).",
      },
      {
        label: "",
        text: "Printed manuals and charts to keep and study",
      },
    ],
  },
};

/* ---------- 4. Ayurveda Certification (h2) ---------- */
export const certification = {
  h2: "Ayurveda Certification",
  image: "/images/index-page-about-1.webp",
  imageAlt: "Students and teachers together at Ashtanga Yoga In Rishikesh",
  texts: [
    "After completing the course, you will get an Ayurveda Certification from our school. Once attained, this can be passed at the completion of the practice sessions and the theory sessions. The certificate shows that you completed hands-on training in Ayurveda therapies, Abhyanga massage and Panchakarma basics. Your certificate is based on the course you pick: 7 days, 10 days or 15 days. It shows the course name and length, so it matches the training you completed. The 15 day course gives the most complete certificate, as it covers all the main therapies.",
    "It can help you offer treatments in wellness centres, spas and yoga studios, or in your own private practice. A statement from our school in this instance and not a Government license.",
  ],
};

/* ---------- 5. Best Ayurveda Center in Rishikesh: Why Students Choose Us (h2) ---------- */
export const why = {
  h2: "Best Ayurveda Center in Rishikesh: Why Students Choose Us",
  text: "Rishikesh is a great place to find a best Ayurveda center.",
  lead: "Here is what we offer you:",
  items: [
    {
      icon: "book",
      label: "Real Ayurveda training:",
      text: "Classical knowledge taught in a clear, step-by-step way",
    },
    {
      icon: "hands",
      label: "Practical learning:",
      text: "Hands-on practice in every course, from the shortest to the longest",
    },
    {
      icon: "mentor",
      label: "Skilled mentors:",
      text: "Teachers who are experienced Ayurveda therapists",
    },
    {
      icon: "certificate",
      label: "A certificate from our school:",
      text: "Proof of your hands-on training",
    },
    {
      icon: "home",
      label: "A comfortable centre:",
      text: "Clean rooms, good food and a calm setting",
    },
    {
      icon: "lotus",
      label: "Yoga and Ayurveda together:",
      text: "Attend our morning practices of yoga, pranayama and meditation",
    },
  ],
  teachers: {
    h3: "Meet Your Teachers",
    text: "Our courses are guided by qualified BAMS doctors and experienced traditional vaidyas and therapists. The training is based on the classics of Ayurveda such as Charaka Samhita and Sushruta Samhita and the learning process is safe and authentic. Our school started teaching in 2017 in Rishikesh.",
  },
};

/* ---------- 6. Ayurvedic Panchakarma Centre in Rishikesh: Treatments and Consultation (h2) ---------- */
export const centre = {
  h2: "Ayurvedic Panchakarma Centre in Rishikesh: Treatments and Consultation",
  text: "Our Ayurvedic Panchakarma centre also offers treatments for guests, with or without the course. Treatments include:",
  treatments: [
    "Abhyanga (full body oil massage)",
    "Shirodhara",
    "Herbal poultice massage (Kizhi or Patra Pinda Sweda)",
    "Kati, Janu and Greeva Vasti",
    "Nasya and Mukhalepam",
    "Marma therapy",
    "Doctor pulse consultation",
    "Panchakarma detox day",
    "Thai yoga bodywork",
  ],
  // one icon for each treatment above, in the same order
  treatmentIcons: ["massage", "drop", "plant", "seed", "wind", "sparkle", "pulse", "leaf", "lotus"],
  pricesLead: "Single treatment prices:",
  head: ["Treatment", "Price"],
  prices: [
    ["Doctor Nadi Consultation", "\u20B9750"],
    ["Full Body Ayurveda Massage", "\u20B92,000"],
    ["Marma Therapy Session", "\u20B92,200"],
    ["Shirodhara", "\u20B92,500"],
    ["Hot Herbal Bolus (Potli)", "\u20B92,200"],
    ["Basti (Kati, Janu, Greeva)", "\u20B91,500 - \u20B91,800"],
    ["Panchakarma Detox Day", "\u20B92,500 - \u20B94,500"],
    ["Thai Yoga Bodywork", "\u20B92,200"],
  ],
};

/* ---------- CTA band just before the FAQs ----------
   The content has no heading or text for it, so only a hidden label is set. */
export const readyAy = {
  label: "Book your Ayurveda course in Rishikesh",
};

/* ---------- 7. Explore Our Other Courses and Retreats (h2) ----------
   Names and links are the ones in the header menu. */
export const otherAy = {
  h3: "Explore Our Other Courses and Retreats",
  titleTag: "h2",
  subTag: "h3",
  h4: "Yoga Teacher Training",
  text: "Love your Ayurveda course? You can continue with our 100, 200 and 300 hour yoga teacher training in Rishikesh.",
  items: [
    {
      n: "100",
      unit: "Hours",
      h4: "100 Hour Yoga TTC",
      href: "/100-hour-yoga-teacher-training-in-rishikesh",
      image: "/images/gallary-100-hour-1.webp",
      alt: "Students during the 100 hour yoga teacher training in Rishikesh",
    },
    {
      n: "200",
      unit: "Hours",
      h4: "200 Hour Yoga TTC",
      href: "/200-hour-yoga-teacher-training-in-rishikesh",
      image: "/images/gallary-200-hour-1.webp",
      alt: "Students during the 200 hour yoga teacher training in Rishikesh",
    },
    {
      n: "300",
      unit: "Hours",
      h4: "300 Hour Yoga TTC",
      href: "/300-hour-yoga-teacher-training-in-rishikesh",
      image: "/images/gallary-300-hour-1.webp",
      alt: "Students during the 300 hour yoga teacher training in Rishikesh",
    },
  ],
  second: {
    h3: "Yoga Retreats",
    text: "Want a shorter break? Our 3, 5, 7, 10 and 14 day yoga retreats follow the same calm style.",
    items: [
      {
        n: "3",
        h4: "3 Days Yoga Retreat",
        href: "/3-days-yoga-retreat-in-rishikesh",
        image: "/images/gallary-yoga-retreat-1.webp",
        alt: "Yoga practice during the 3 days yoga retreat in Rishikesh",
      },
      {
        n: "5",
        h4: "5 Days Yoga Retreat",
        href: "/5-days-yoga-retreat-in-rishikesh",
        image: "/images/gallary-yoga-retreat-3.webp",
        alt: "Yoga practice during the 5 days yoga retreat in Rishikesh",
      },
      {
        n: "7",
        h4: "7 Days Yoga Retreat",
        href: "/7-days-yoga-retreat-in-rishikesh",
        image: "/images/gallary-yoga-retreat-7.webp",
        alt: "Yoga practice during the 7 days yoga retreat in Rishikesh",
      },
      {
        n: "10",
        h4: "10 Days Yoga Retreat",
        href: "/10-days-yoga-retreat-in-rishikesh",
        image: "/images/gallary-yoga-retreat-2.webp",
        alt: "Yoga practice during the 10 days yoga retreat in Rishikesh",
      },
      {
        n: "14",
        h4: "14 Days Yoga Retreat",
        href: "/14-days-yoga-retreat-in-rishikesh",
        image: "/images/gallary-yoga-retreat-8.webp",
        alt: "Yoga practice during the 14 days yoga retreat in Rishikesh",
      },
    ],
  },
};
