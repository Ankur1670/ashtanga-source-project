import {
  PiMountainsDuotone,
  PiMedalDuotone,
  PiPersonSimpleTaiChiDuotone,
  PiUsersThreeDuotone,
} from "react-icons/pi";

import "./course-base.scss";
import "./WhyChooseSection.scss";
import "./Hour200.scss";
import "./Hour300.scss";

/*
  WHY CHOOSE RISHIKESH FOR 300 HOURS YOGA TRAINING  (300 hour page)
  Same card design as the 100 hour "Why choose" section.
  Edit the words between the tags.
*/

export default function Hour300WhyRishikeshSection() {
  return (
    <section
      id="why-choose-rishikesh-300"
      className="cs-section cs-why-section"
      aria-labelledby="why-rishikesh-300-title"
    >
      <div className="container">
        <header className="cs-why-header">
          <h2 id="why-rishikesh-300-title">
            Why Choose Rishikesh for <em>300 Hours Yoga Training</em>
          </h2>
        </header>

        {/* TWO CARDS SIDE BY SIDE */}
        <div className="cs-why-pair">
          <article className="cs-why-card cs-reveal">
            <span className="cs-why-icon" aria-hidden="true">
              <PiMountainsDuotone />
            </span>

            <h3>Yoga Lineage and Setting on the Ganges</h3>

            <p>Rishikesh has been a home for Yoga and meditation and spiritual study for centuries. The Himalayan foothills and the Ganges create a calm environment that supports long days of practice. Students often say that learning here feels different, because Rishikesh itself invites you to slow down and immerse completely in the practice.</p>
          </article>

          <article className="cs-why-card cs-reveal">
            <span className="cs-why-icon" aria-hidden="true">
              <PiMedalDuotone />
            </span>

            <h3>Why This Is the Best 300 Hour Yoga Teacher Training in India for Students</h3>

            <p>Our school has been teaching since 2017, and our graduates are the strongest proof of our work. Many now teach in studios, schools and retreat centres in different countries. When students search for the best 300 hour yoga teacher training in India, they usually look for three things: experienced teachers, a clear syllabus and real teaching practice. You get all three here, along with daily Ashtanga study that is hard to find in a course.</p>
          </article>
        </div>

        {/* FULL-WIDTH CARD: THE TWO PARTS OF THE BEST 300 HOUR TTC */}
        <article className="cs-why-card cs-why-card--wide cs-reveal">
          <div className="h300-sub-grid">
            <div className="h300-sub">
              <span className="cs-why-icon" aria-hidden="true">
                <PiPersonSimpleTaiChiDuotone />
              </span>

              <div>
                <h4>Mysore-Style and Led Ashtanga Practice</h4>
                <p>There are two different ways to learn the Primary Series. In Mysore style, there will be self-paced practice and personal guidance from the teacher. In led classes you learn the full count and rhythm which is beneficial for teaching in groups.</p>
              </div>
            </div>

            <div className="h300-sub">
              <span className="cs-why-icon" aria-hidden="true">
                <PiUsersThreeDuotone />
              </span>

              <div>
                <h4>Small Group Teaching and Personal Feedback</h4>
                <p>Small batches allows your teacher to focus on each student and provide personlaised guidance, they will know your strengths, limitations and goals. You receive regular corrections in alignment, adjustment and teaching style. This personal attention is one reason students rate our best 300 hour yoga teacher training so highly.</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
