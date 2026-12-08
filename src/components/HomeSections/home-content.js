/* ==========================================================
   HOME PAGE TEXT
   The words below are the client's text, word for word (spelling and
   punctuation as given). Change the text here, not in the components.
   Notes written for the writer in the source (like "dynamic cards") are
   not part of the page.
========================================================== */

/* ---------- Top: Best Yoga Teacher Training in Rishikesh, India (h1) ---------- */
export const introHome = {
  h1: "Best Yoga Teacher Training",
  h1Em: "in Rishikesh, India",
  paragraphs: [
    "Welcome to our Yoga School in Rishikesk which is located on the bank of the holy river Ganga on the foothills of Himalayan Mountains. Since 2017 we have been teaching yoga here in Rishikesh. Our teachers have. Over the years, students from many countries have come to learn with us. Some came to rest and try yoga for the first time while others came to be a professional yoga teacher. Whatever your goal, we help you learn it step by step, in simple and clear words.",
    "We are a Yoga Alliance certified school, and we teach every style of yoga according to your course and requirements. You will learn Hatha yoga, Ashtanga yoga and Vinyasa yoga, pranayama, meditation and sound healing. You can choose from our 100, 200 and 300 hour yoga teacher training courses. You can also join a short course in sound healing or Ayurveda. If you want a gentler start, you can pick a yoga retreat of 3, 5, 7, 10 or 14 days.",
    "At our school, you live, practise and learn in a calm place. You eat fresh satvik meals. You practise with caring teachers in small, friendly groups. During this you can also witness the culture of Rishikesh - the Aarti in the Ganga, the sunrise in the temples etc. Discover Yoga in a traditional manner and take home the knowledge, confidence and tranquility.",
  ],
};

/* ---------- Why Choose Our Yoga School in Rishikesh (h2) ---------- */
export const whyHome = {
  h2: "Why Choose Our Yoga School in Rishikesh",
  h2Em: "Our Yoga School in Rishikesh",
  text: "There are numerous schools in Rishikesh. Here goes the unique part about us.",
  story: {
    h3: "Our Story Since 2017",
    image: "/images/certified-course-4.webp",
    alt: "Students and teachers of Ashtanga Yoga In Rishikesh together",
    texts: [
      "We opened our school in 2017 with a simple goal. We wanted to teach real yoga in an honest and clean manner. Since then we have welcomed many students from different countries in our yoga school in Rishikesh. Others came for a brief stay. Some join for a short retreat while some enroll for a full teacher training course. Most of the students return for advance courses.",
      "Our teachers have lots of experience. Since 2010 they have been professionally teaching Yoga. They have the experience to teach both the beginners and experienced students. They also know that every student learns in a different way. So we keep classes friendly, focused and personalised with proper guidance.",
    ],
  },
  styles: {
    h3: "One School, Every Style of Yoga",
    image: "/images/gallary-yoga-retreat-3.webp",
    alt: "Students practising yoga poses together by the Ganga",
    texts: [
      "Our school name mentions Ashtanga, but we do not teach only one style. We teach Hatha, Ashtanga and Vinyasa yoga. We also run classes on pranayama, meditation, sound healing and Ayurveda. Our teaching will provide you an all-round knowledge of yoga. You learn what each style does, and you can choose what suits you best.",
    ],
  },
};

/* ---------- Courses: three groups, same card design ----------
   "price" is the first $ amount. For retreats there are two prices.
   "short" is used in the card button ("Explore ..."). */
export const courseGroups = [
  {
    id: "teacher-training",
    h2: "Yoga Teacher Training Courses offered by us",
    h2Em: "offered by us",
    text: "Yoga Teacher Training takes you from your first step in yoga to advanced teacher skills. Choose the course that fits with your goals and needs.",
    h3: "Yoga Teacher Trainings for All Yoga Levels",
    h3Text:
      "Beginners and experienced students both are welcome to join our yoga teacher training programs. You will be living at our school, practice every day and learn from your teachers step by step. Each course have different curriculum and syllabus along with these common practices  like asana practice, pranayama, meditation, yoga philosophy, anatomy and teaching skills.",
    tone: "white",
    cards: [
      {
        id: "100-hour",
        type: "training",
        title: "100 Hour Yoga Teacher Training in Rishikesh",
        short: "100 Hour Yoga TTC",
        href: "/100-hour-yoga-teacher-training-in-rishikesh",
        image: "/images/certified-course-1.webp",
        alt: "Students practising yoga during the 100 hour yoga teacher training in Rishikesh",
        level: "Beginner",
        duration: "15 days",
        prices: ["$549"],
        points: [
          "A solid foundation in yoga postures, breathing and meditation",
          "Simple lessons on philosophy and the body",
          "A good first step prior to a longer course",
        ],
      },
      {
        id: "200-hour",
        type: "training",
        title: "200 Hour Yoga Teacher Training in Rishikesh",
        short: "200 Hour Yoga TTC",
        href: "/200-hour-yoga-teacher-training-in-rishikesh",
        image: "/images/certified-course-2.webp",
        alt: "Students practising yoga during the 200 hour yoga teacher training in Rishikesh",
        level: "Beginner to Intermediate",
        duration: "24 days",
        prices: ["$949"],
        points: [
          "Full training to start your journey as a yoga teacher",
          "Daily yoga classes on all Hatha, Ashtanga and Vinyasa styles.",
          "Feedback from teaching using real data",
        ],
      },
      {
        id: "300-hour",
        type: "training",
        title: "300 Hour Yoga Teacher Training in Rishikesh",
        short: "300 Hour Yoga TTC",
        href: "/300-hour-yoga-teacher-training-in-rishikesh",
        image: "/images/certified-course-3.webp",
        alt: "Students practising yoga during the 300 hour yoga teacher training in Rishikesh",
        level: "Advanced",
        duration: "28 days",
        prices: ["$1249"],
        points: [
          "Deeper practice and advanced teaching skills",
          "Philosophy, anatomy and sequencing detailed study.",
          "Designed to help teachers develop further.",
        ],
      },
    ],
  },
  {
    id: "short-courses",
    h2: "Short Courses We Provide",
    h2Em: "We Provide",
    text: "Not ready for Teacher Training? Our short courses let you learn something new in a few days or weeks.",
    h3: "Yoga Courses Beyond Teacher Training",
    h3Text:
      "These yoga course programs can be undertaken by everyone. No teacher qualification is required to join.",
    tone: "grad",
    cards: [
      {
        id: "sound-healing",
        type: "short",
        title: "Sound Healing Course",
        short: "Sound Healing Course",
        href: "/sound-healing-course-in-rishikesh",
        image: "/images/gallary-yoga-retreat-5.webp",
        alt: "Student in a quiet moment during the sound healing course",
        level: "All levels",
        duration: "1,3,5,7 Days",
        prices: ["$120"],
        points: [
          "Learn to use singing bowls and sound for deep relaxation",
          "Simple, hands-on lessons",
          "Great for personal use or to share with people.",
        ],
      },
      {
        id: "ayurveda",
        type: "short",
        title: "Ayurveda Course",
        short: "Ayurveda Course",
        href: "/ayurveda-course-in-rishikesh",
        image: "/images/gallary-yoga-retreat-9.webp",
        alt: "Student meditating during the Ayurveda course in Rishikesh",
        level: "All levels",
        duration: "7,10,15 Days",
        prices: ["$364"],
        points: [
          "Learn the basics of Ayurveda, India's traditional system of care",
          "Understand body types, food and daily routine",
          "Easy ideas you can use at home",
        ],
      },
    ],
  },
  {
    id: "retreats",
    h2: "Yoga Retreats We Organise",
    h2Em: "We Organise",
    text: "A yoga retreat is a peaceful way to learn yoga and rest. No previous experience is required to join our retreat Just come with an open and curious mind.",
    h3: "Choose a Retreat by Number of Days",
    h3Text:
      "Whether you have a few days or two weeks, there is a retreat for you. Daily yoga (Yogi), formal gathering by the Ganga, satvik meal and meditation are part of all retreats.",
    tone: "white",
    cards: [
      {
        id: "3-days",
        type: "retreat",
        title: "3 Days Yoga Retreat",
        short: "3 Days Yoga Retreat",
        href: "/3-days-yoga-retreat-in-rishikesh",
        image: "/images/gallary-yoga-retreat-1.webp",
        alt: "Students stretching by the river during the 3 days yoga retreat",
        duration: "3 days / 2 nights",
        prices: ["$199 (sharing room)", "$249 (private room)"],
        points: ["Very short break to relax and do yoga"],
      },
      {
        id: "5-days",
        type: "retreat",
        title: "5 Days Yoga Retreat",
        short: "5 Days Yoga Retreat",
        href: "/5-days-yoga-retreat-in-rishikesh",
        image: "/images/certified-course-4.webp",
        alt: "Students together during the 5 days yoga retreat in Rishikesh",
        duration: "5 days",
        prices: ["$299 (sharing room)", "$349 (private room)"],
        points: [
          "Daily yoga, pranayama and meditation",
          "Ganga Aarti, sunrise trek and meditation cave visit",
          "Soothing reset for active lifestyles",
        ],
      },
      {
        id: "7-days",
        type: "retreat",
        title: "7 Days Yoga Retreat",
        short: "7 Days Yoga Retreat",
        href: "/7-days-yoga-retreat-in-rishikesh",
        image: "/images/certified-course-5.webp",
        alt: "Students together during the 7 days yoga retreat in Rishikesh",
        duration: "7 days",
        prices: ["$399 (sharing room)", "$449 (private room)"],
        points: [
          "Full week of time off to practice:",
          "Give one Ayurvedic body massage free of cost.",
          "It's time to develop good habits.",
        ],
      },
      {
        id: "10-days",
        type: "retreat",
        title: "10 Days Yoga Retreat",
        short: "10 Days Yoga Retreat",
        href: "/10-days-yoga-retreat-in-rishikesh",
        image: "/images/certified-course-6.webp",
        alt: "Students together during the 10 days yoga retreat in Rishikesh",
        duration: "10 days / 9 nights",
        prices: ["$599 (sharing room)", "$649 (private room)"],
        points: [
          "Hatha, Ashtanga and Vinyasa along with sound healing and Ayurvedic treatment.",
          "Temple visits, outdoor yoga and classical music concerts, etc",
        ],
      },
      {
        id: "14-days",
        type: "retreat",
        title: "14 Days Yoga Retreat",
        short: "14 Days Yoga Retreat",
        href: "/14-days-yoga-retreat-in-rishikesh",
        image: "/images/gallary-yoga-retreat-7.webp",
        alt: "Students practising on the river bank during the 14 days yoga retreat",
        duration: "14 days / 13 nights",
        prices: ["$749 (sharing room)", "$849 (private room)"],
        points: [
          "Daily yoga, pranayama and meditation practice.",
          "Time to develop a real strength, flexibility and a routine.",
          "Our longest retreat for a complete reset",
        ],
      },
    ],
  },
];

/* ---------- Yoga Alliance Certified Yoga Teacher Training India (h2) ---------- */
export const certifiedHome = {
  h2: "Yoga Alliance Certified Yoga Teacher Training India",
  h2Em: "Yoga Alliance Certified",
  text: "Our school is a Yoga Alliance certified school. This means that our yoga teacher training courses are based on a classroom recognized standard of training in yoga internationally in India. Our teachers are trained, experienced and certified RYT, they teach with care and proper guidance. You are taught in a school which provides quality teaching in all the courses and retreats. You can also register with Yoga Alliance once you finish an eligible course from our school.",
};

/* ---------- Different yoga styles you will learn in our yoga courses (h2) ---------- */
export const stylesHome = {
  h2: "Different yoga styles you will learn in our yoga courses",
  h2Em: "you will learn in our yoga courses",
  text: "Yoga is more than one style. In our courses you experiment with various methods and find out what they achieve.",
  items: [
    {
      h3: "Hatha and Ashtanga Yoga",
      image: "/images/gallary-yoga-retreat-2.webp",
      alt: "Student in a Hatha and Ashtanga yoga pose by the river in Rishikesh",
      text: "Hatha yoga is slow and relaxing. You hold poses and focus on breath and alignment. It builds a strong base. Ashtanga yoga is more active than other yoga styles. It connects movement with breathing in a fixed pattern, resulting in strength, discipline and focus. Together they give you a solid practice.",
    },
    {
      h3: "Vinyasa Flow",
      image: "/images/gallary-200-hour-4.webp",
      alt: "Student moving through a Vinyasa flow on the mat in class",
      text: "Vinyasa is characterized by flowing movements between poses in sync with your breath. It is creative and fun. You learn how to build a flowing class, which helps if you want to teach.",
    },
    {
      h3: "Pranayama, Meditation and Sound Healing",
      image: "/images/gallary-yoga-retreat-4.webp",
      alt: "Student sitting in quiet meditation in a cave in Rishikesh",
      text: "Pranayama is the practice of breathing. It calms your mind and creates energy. Meditation helps you sit quietly and remain at the present moment. Singing bowls are a way to rest more deeply, using sound waves. These practices complement the physical aspect of yoga.",
    },
  ],
};

/* ---------- How to Become a Yoga Instructor (h2) ---------- */
export const instructorHome = {
  h2: "How to Become a Yoga Instructor",
  h2Em: "Yoga Instructor",
  text: "Becoming a yoga instructor is a journey. You do not need to rush. Each step builds on the one before it.",
  choose: {
    h3: "Choosing a Yoga Teacher Training Course",
    text: "The first step is to know your goal. Do you want to learn yoga for yourself? Then a retreat or the 100 hour course is a good fit. Do you want to teach? Then the 200 hour course is the right base. Do you already teach and want to grow? Choose the 300 hour course. If you are not sure, write to us. We will help you choose a yoga teacher training course that suits you.",
  },
  path: {
    h3: "Yoga Instructor Course: Your Step-by-Step Path",
    steps: [
      { label: "Step 1:", text: "Do a yoga retreat experience and experience the yoga." },
      { label: "Step 2:", text: "Begin learning the fundamentals of a skill with the 100 hour course." },
      { label: "Stage 3:", text: "Train to educate using the 200 hour course." },
      { label: "Step 4:", text: "Go deeper with the 300 hour course." },
    ],
    note: "You can start at any step. You do not need to follow them all. Every course is available for both beginners as well as experience practitioners, except 300 hour yoga ttc as it is only eligible for 200 hour ttc graduates.",
  },
};

/* ---------- Life at Our Yoga School in Rishikesh (h2) ---------- */
export const lifeHome = {
  h2: "Life at Our Yoga School in Rishikesh",
  h2Em: "Our Yoga School in Rishikesh",
  text: "You will live and learn at our school. Here is what your days look like.",
};
