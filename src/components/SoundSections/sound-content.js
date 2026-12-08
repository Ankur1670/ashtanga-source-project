/* ==========================================================
   SOUND HEALING COURSE: all the page text, word for word from the content.
   Edit the words here. The designs are in SoundSections.jsx.
   Lines like "Better sleep: Calm and ..." are kept as a "label" (with the
   colon) and a "text". "icon" and "image" values are not part of the text.
========================================================== */
import { otherAy } from "../AyurvedaSections/ayurveda-content";

/* ---------- h1 paragraph (enquiry section, left side) ---------- */
export const introSh = {
  h1: "Sound Healing Course in Rishikesh",
  text: "The sound healing course in Rishikesh at Ashtanga yoga in Rishikesh provides you with knowledge of how to utilize Tibetan singing bowls, bells, and chanting helps people relax and find the balance in their lives. It can be done by both beginner and yoga/wellness practitioners. You can choose a 1, 3, 5 or 7 day course, and will receive a certificate after the completion of your course.",
};

/* ---------- 1. Sound Healing in Rishikesh: What It Is and How It Helps (h2) ---------- */
export const about = {
  h2: "Sound Healing in Rishikesh: What It Is and How It Helps",
  text: "Sound healing uses calm, steady sounds to help the body and mind relax. Many of us are living a life full of stress and sound healing helps in removing it and restoring the balance to the body. In a sound healing course in Rishikesh, you learn this old practice in a quiet place by the Ganga and the Himalayan foothills.",
  science: {
    h3: "Sound Healing Therapy: The Science in Simple Words",
    texts: [
      "Sound is created by vibration. When you hear a sound, your ears send signals to your brain, and your brain turns them into feelings and body responses. Relaxing, soothing noises like singing bowls, can help calm your mind and slow your breathing.",
      "The study of sound and the brain continues to be a young field of research and scientists have yet to come to a better understanding of how sound functions. During our sound healing therapy lessons you will be introduced to the concepts and understanding of sound and frequency, how sound affects the brain and how the ancient Vedic wisdom understands sound. We keep the lessons clear and simple, so you understand the ideas before you use them.",
    ],
  },
  benefits: {
    h3: "Benefits of Sound Healing",
    intro: "Sound healing may help you with:",
    items: [
      { icon: "sleep", label: "Better sleep:", text: "Calm and relaxed mind finds it easier to sleep." },
      { icon: "focus", label: "Deeper meditation:", text: "Soft sounds can help you stay focused" },
      { icon: "energy", label: "More energy flow:", text: "Sound may leave you feeling light and awake" },
      { icon: "idea", label: "Creativity:", text: "The key is a relaxed mind that is able to think more clearly." },
      { icon: "shield", label: "Immune support:", text: "Deep relaxation is for your overall health." },
      { icon: "chakra", label: "Chakra balance:", text: "Sound is used to work with the body's energy centres" },
    ],
    note: "While the healing from sound transcends the realm of medicine, it is also a means of promoting wellbeing.",
  },
};

/* ---------- 2. Sound Healing Courses in India: Choose Your Course (h2) ----------
   The four dynamic cards come from the table in the content
   (Course, Level, What You Learn, Fee). */
export const courses = {
  h2: "Sound Healing Courses in India: Choose Your Course",
  text: "We offer four sound healing courses in India, from a one day introduction to a full seven day training. Pick the one that fits your time and goals.",
  head: { level: "Level", learn: "What You Learn", fee: "Fee" },
  items: [
    {
      days: "1",
      title: "1 Day",
      level: "Beginner",
      learn: "Sound basics, frequencies and how to play a singing bowl",
      fee: "$120 with private accommodation",
    },
    {
      days: "3",
      title: "3 Days",
      level: "Practitioner",
      learn: "Foundations, singing bowl skills and sound meditation sessions",
      fee: "$295 with private room, $235 without stay",
    },
    {
      days: "5",
      title: "5 Days",
      level: "Energy and emotional healing",
      learn: "Chakra balancing, aura cleansing, private therapy sessions and full moon ritual",
      fee: "$470 with private room, $370 without stay",
    },
    {
      days: "7",
      title: "7 Days",
      level: "Advanced, complete sound therapist",
      learn: "All instruments, sound massage, full sound baths and professional certificate",
      fee: "$649 with private room, $499 without stay",
    },
  ],
  choose: {
    label: "How to choose:",
    text: "if you are new, start with the 1 or 3 day course. If you want to work with energy and emotions, choose 5 days. If you want to work as a sound therapist, choose 7 days.",
  },
};

/* ---------- 3. Sound Healing Course Curriculum (h2) ----------
   Each course has an h3, one line, then groups (h4) of lines.
   "includes: true" marks the "Includes:" group. */
export const curriculum = {
  h2: "Sound Healing Course Curriculum",
  text: "Here is the full sound healing course curriculum, day by day.",
  courses: [
    {
      days: "1",
      h3: "1-Day Sound Healing Course",
      text: "Beginner friendly. An introduction to the world of sound.",
      groups: [
        {
          h4: "What you will learn:",
          items: [
            "What sound is and how sound heals",
            "The importance of sound in science and the Vedas",
            "What frequencies and vibrations are",
            "An introduction to octaves and musical notes",
            "An introduction to Tibetan singing bowls",
            "How to hold, strike and play singing bowls safely",
          ],
        },
        {
          h4: "Includes:",
          includes: true,
          items: [
            "1 vegetarian sattvic meal",
            "An instrument to practise with",
            "A study booklet",
            "YACEP certification",
          ],
        },
      ],
    },
    {
      days: "3",
      h3: "3-Day Sound Healing Course",
      text: "Foundation and practitioner level.",
      groups: [
        {
          h4: "Day 1: Foundations of Sound",
          items: [
            "What sound is and how it heals",
            "Science and Vedic understanding of sound",
            "Frequencies and their effect on the mind",
          ],
        },
        {
          h4: "Day 2: Practical Sound Work",
          items: [
            "Octaves and musical notes",
            "Choosing and forming your own singing bowl set",
            "Correct playing techniques",
            "Conducting a sound meditation",
            "Guided practice sessions",
          ],
        },
        {
          h4: "Day 3: Integration",
          items: ["A complete revision", "Certification ceremony"],
        },
        {
          h4: "Includes:",
          includes: true,
          items: [
            "Stay for 2 nights and 3 days",
            "Daily sattvic meals",
            "Access to bowls",
            "YACEP certification",
          ],
        },
      ],
    },
    {
      days: "5",
      h3: "5-Day Sound Healing Course",
      text: "Therapeutic and energy healing focus. For students who want to work with sound, singing bowls, emotional release, chakra balancing and private healing sessions.",
      groups: [
        {
          h4: "Day 1: Foundations of Sound",
          items: [
            "What sound is and how it heals",
            "Science and Vedic understanding of sound",
            "Frequencies and their effect on the mind",
          ],
        },
        {
          h4: "Day 2: Singing Bowl Mastery",
          items: [
            "Octaves and musical notes",
            "Choosing and forming your own singing bowl set",
            "Correct playing techniques",
            "Conducting a sound meditation",
          ],
        },
        {
          h4: "Day 3: Energy and Emotional Healing",
          items: [
            "Aura cleansing with singing bowls",
            "Clearing stuck energy",
            "Creating your own emotional therapy model",
            "Conducting private therapy sessions",
          ],
        },
        {
          h4: "Day 4: Chakra Sound Healing",
          items: [
            "The science of chakras and sound",
            "Chakra balancing with singing bowls",
            "Practical chakra healing sessions",
            "Full moon sound healing ritual",
            "Aqua sound healing",
          ],
        },
        {
          h4: "Day 5: Integration",
          items: ["A complete revision", "Certification ceremony"],
        },
        {
          h4: "Includes:",
          includes: true,
          items: [
            "Stay for 4 nights and 5 days",
            "2 vegetarian sattvic meals every day",
            "Full-time access to bowls for practice at the school during the course",
            "A manual and a cotton bag",
            "A Ganga Aarti excursion",
            "YACEP certification",
          ],
        },
      ],
    },
    {
      days: "7",
      h3: "7-Day Sound Healing Course",
      text: "Advanced practitioner and sound therapist training.",
      groups: [
        {
          h4: "Day 1: Foundations of Sound",
          items: [
            "What sound is and how it heals",
            "Science and Vedic understanding of sound",
            "Frequencies and their effect on the mind",
          ],
        },
        {
          h4: "Day 2: Introduction to Singing Bowls",
          items: [
            "Octaves and musical notes",
            "Choosing and forming your own singing bowl set",
            "Correct playing techniques",
            "Conducting a sound meditation",
          ],
        },
        {
          h4: "Day 3: Energy and Emotional Healing",
          items: [
            "Aura cleansing with singing bowls",
            "Clearing stuck energy",
            "Creating your own emotional therapy model",
            "Conducting private therapy sessions",
          ],
        },
        {
          h4: "Day 4: Chakra and Physical Healing",
          items: [
            "The science of chakras and sound",
            "Chakra balancing with singing bowls",
            "Working with sound for physical complaints",
            "Full moon sound healing ritual",
            "Aqua sound healing",
          ],
        },
        {
          h4: "Day 5: Sound Massage and Instruments",
          items: [
            "Sound massage techniques",
            "An introduction to the gong, chimes and drums",
            "How to play and combine them",
          ],
        },
        {
          h4: "Day 6: Sound Bath and Deep States",
          items: [
            "Conducting full sound baths",
            "Sound healing with yoga nidra",
            "Supervised practice sessions",
          ],
        },
        {
          h4: "Day 7: Integration",
          items: ["Final revision", "Certification ceremony"],
        },
        {
          h4: "Includes:",
          includes: true,
          items: [
            "Stay for 6 nights and 7 days",
            "Daily sattvic meals",
            "Access to all instruments",
            "A Ganga Aarti and an outdoor session",
            "YACEP 50-hour certification",
          ],
        },
      ],
    },
  ],
};

/* ---------- 4. Sound Healing Instruments You Will Learn (h2) ---------- */
export const instruments = {
  h2: "Sound Healing Instruments You Will Learn",
  text: "During our training courses on Sound Healing in Rishikesh you will be able to play the major instruments of sound healing including:",
  items: [
    { icon: "bowl", label: "Tibetan singing bowls:", text: "Used for sound meditation, chakra work and private sessions" },
    { icon: "gong", label: "Gong:", text: "Used for deep, full sound baths" },
    { icon: "chimes", label: "Chimes:", text: "soft, bright sounds, used to start or end a session." },
    { icon: "drum", label: "Drums:", text: "Steady rhythm used to help people relax or focus" },
  ],
  safe: {
    label: "Basics of playing safely:",
    text: "You learn how to hold a bowl, how to strike it gently, how to move the mallet around its rim and how to keep a safe, steady sound. Your teacher shows you each step, and you practice until you feel comfortable.",
  },
};

/* ---------- 5. Sound Healing Institute in Rishikesh: Why Choose Us (h2) ---------- */
export const why = {
  h2: "Sound Healing Institute in Rishikesh: Why Choose Us",
  h3: "Why our students select our sound healing institute:",
  items: [
    { icon: "team", label: "Expert team:", text: "Sound Healing masters with rich experience in blending of old tradition of the Himalayas and the modern sound healing method." },
    { icon: "mountain", label: "A peaceful Rishikesh setting:", text: "A calm, spiritual place that helps you learn and relax" },
    { icon: "hands", label: "Hands-on practice:", text: "Real practice with singing bowls, gongs and other instruments" },
    { icon: "certificate", label: "A certificate:", text: "Evidence of training, relevant for wellness and sound therapy work" },
    { icon: "growth", label: "Personal growth:", text: "Training that brings calm, balance and fresh energy into your life" },
  ],
};

/* ---------- 6. Sound Healing Rishikesh at Ashtanga Yoga In Rishikesh: How to Reach Us (h2) ---------- */
export const reach = {
  h2: "Sound Healing Rishikesh at Ashtanga Yoga In Rishikesh: How to Reach Us",
  text: "You can reach our school at Jonk village, Near Swargashram, Rishikesh through any means of transport. It is easy to reach from Delhi and other big cities.",
  items: [
    { icon: "air", label: "By Air:", text: "Fly to Jolly Grant Airport in Dehradun, about 25 km away. We offer a free pickup from the airport." },
    { icon: "train", label: "By Train:", text: "The nearest station is Yog Nagri Rishikesh. Take a local taxi or auto to our school at Jonk Village, Near Swargashram." },
    { icon: "taxi", label: "By Taxi:", text: "Book a private taxi from Delhi, Dehradun or Haridwar straight to our yoga school." },
    { icon: "bus", label: "By Bus:", text: "AC buses run from Delhi to Rishikesh bus stand." },
  ],
};

/* ---------- 7. Explore Our Other Courses and Retreats (h2) ----------
   Names, links and photos are the same as on the Ayurveda page. */
export const otherSh = {
  h3: "Explore Our Other Courses and Retreats",
  titleTag: "h2",
  subTag: "h3",
  h4: "Yoga teacher training:",
  text: "our 100, 200 and 300 hour courses.",
  items: otherAy.items,
  second: {
    h3: "Yoga retreats:",
    text: "our 3, 5, 7, 10 and 14 day retreats.",
    items: otherAy.second.items,
  },
};

/* ---------- CTA band just before the FAQs ----------
   The content has no heading or text for it, so only a hidden label is set. */
export const readySh = {
  label: "Book your sound healing course in Rishikesh",
};
