import {
  PiCalendarCheckDuotone,
  PiBedDuotone,
  PiUsersDuotone,
  PiArrowRightBold,
} from "react-icons/pi";

import "./course-base.scss";
import "./PriceTableSection.scss";

/*
  PRICE TABLE
  -----------
  To change a price, edit the two numbers below.
  To change the dates, edit the list "dates" (one line per course).
  The 100 hour course runs from the 3rd to the 18th and from the 15th
  to the 30th of every month.
*/

const PRIVATE_PRICE = "649";
const SHARED_PRICE = "549";

const DATES = [
  "15th Nov - 30th Nov 2026",
  "3rd Dec - 18th Dec 2026",
  "15th Dec - 30th Dec 2026",
  "3rd Jan - 18th Jan 2027",
  "15th Jan - 30th Jan 2027",
  "3rd Feb - 18th Feb 2027",
  "15th Feb - 2nd Mar 2027",
  "3rd Mar - 18th Mar 2027",
];

export default function PriceTableSection({
  hours = "100",
  privatePrice = PRIVATE_PRICE,
  sharedPrice = SHARED_PRICE,
  dates = DATES,
}) {
  return (
    <section
      id="dates-and-fees"
      className="cs-section cs-price-section"
      aria-labelledby="price-title"
    >
      <div className="container">
        {/* HEADER (full width, centred) */}
        <header className="cs-price-header">
          
          <h2 id="price-title">
            {hours} Hour Yoga TTC in Rishikesh: <em>Dates and Fees</em>
          </h2>

          <p>Fees are per person and include accommodation.</p>
        </header>

        {/* TABLE */}
        <table className="cs-price-table cs-reveal">
          <caption className="cs-price-sr">
            {hours} hour yoga teacher training dates and fees
          </caption>

          <thead>
            <tr>
              <th scope="col">Course Date</th>
              <th scope="col">
                <span className="cs-price-th">
                  <PiBedDuotone aria-hidden="true" />
                  Private Room
                </span>
              </th>
              <th scope="col">
                <span className="cs-price-th">
                  <PiUsersDuotone aria-hidden="true" />
                  Double Sharing Room
                </span>
              </th>
              <th scope="col">Booking</th>
            </tr>
          </thead>

          <tbody>
            {dates.map((date) => (
              <tr key={date}>
                <td className="cs-price-date" data-label="Course Date">
                  <span className="cs-price-date__icon" aria-hidden="true">
                    <PiCalendarCheckDuotone />
                  </span>
                  <span>{date}</span>
                </td>

                <td data-label="Private Room">
                  <span className="cs-price-tag cs-price-tag--private">
                    ${privatePrice}
                  </span>
                </td>

                <td data-label="Double Sharing Room">
                  <span className="cs-price-tag cs-price-tag--shared">
                    ${sharedPrice}
                  </span>
                </td>

                <td className="cs-price-book">
                  <a href={`/enroll-now/?type=ttc&program=${hours}`} className="btn-vt">
                    Apply Now
                    <PiArrowRightBold aria-hidden="true" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
