import {
  Plane,
  BusFront,
  TrainFront,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import "./TravelAssistance.scss";

const travelOptions = [
  {
    id: "01",
    title: "By Airways",
    icon: Plane,
    description:
      "Rishikesh is well-connected to all the cities, making air travel convenient. Reach Delhi International Airport and take a domestic flight to Jolly Grant Airport, Dehradun. From there, taxis and transfers are easily available to our yoga school.",
  },
  {
    id: "02",
    title: "By Roadways",
    icon: BusFront,
    description:
      "Enjoy a scenic road journey from Delhi to Rishikesh through mountains, rivers, and nature-filled highways. Private taxis, buses, and cab services are available throughout the day for a comfortable trip.",
  },
  {
    id: "03",
    title: "By Railway",
    icon: TrainFront,
    description:
      "Haridwar Railway Station is the nearest major rail connection located around 25 km from Rishikesh. From there you can easily hire a taxi or local transport to reach our yoga school.",
  },
];

export default function TravelAssistance() {
  return (
    <section
      className="travel-assistance"
      aria-labelledby="travel-assistance-title"
    >
      <div className="travel-assistance__container container-fluid">
        <div className="row g-0 align-items-stretch">
          {/* LEFT: Travel information */}
          <div className="col-lg-6">
            <div className="travel-assistance__content">
              <span
                className="travel-assistance__decoration travel-assistance__decoration--one"
                aria-hidden="true"
              />
              <span
                className="travel-assistance__decoration travel-assistance__decoration--two"
                aria-hidden="true"
              />

              <div className="travel-assistance__heading">
                <span className="travel-assistance__eyebrow">
                  <span className="travel-assistance__eyebrow-dot" />
                  Travel Assistance
                </span>

                <h2 id="travel-assistance-title">
                  How to <span>Reach</span> Us?
                </h2>

                <p>
                  Plan your journey to Rishikesh with ease. Explore the
                  available travel options below and find your way to
                  our yoga school.
                </p>
              </div>

              <div className="travel-assistance__table">
                <div className="travel-assistance__table-heading">
                  <span>Travel Mode</span>
                  <span>Travel Information</span>
                </div>

                <div className="travel-assistance__options">
                  {travelOptions.map((option) => {
                    const Icon = option.icon;

                    return (
                      <article
                        className="travel-assistance__option"
                        key={option.id}
                      >
                        <div className="travel-assistance__icon">
                          <Icon size={23} strokeWidth={1.7} />
                        </div>

                        <div className="travel-assistance__details">
                          <div className="travel-assistance__option-top">
                            <h3>{option.title}</h3>
                            <span className="travel-assistance__number">
                              {option.id}
                            </span>
                          </div>

                          <p>{option.description}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              <div className="travel-assistance__note">
                <span className="travel-assistance__note-icon">
                  <MapPin size={18} />
                </span>

                <p>
                  Need help planning your arrival? Our team can help
                  you with travel advice and transfers.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Google Maps */}
          <div className="col-lg-6">
            <div className="travel-assistance__map-panel">
              <div className="travel-assistance__map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3451.120595260194!2d78.3184472!3d30.1193625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39091765073af617%3A0x22865758041d32ca!2sAshtanga%20Yoga%20in%20Rishikesh%20-%20Yoga%20with%20Yogi%20Neeraj%20Rayal!5e0!3m2!1sen!2sin!4v1756847623655!5m2!1sen!2sin"
                  title="Google Maps Location of Ashtanga Yoga Rishikesh"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="travel-assistance__map-card">
                <span className="travel-assistance__map-pin">
                  <MapPin size={23} strokeWidth={2} />
                </span>

                <div className="travel-assistance__map-info">
                  <span className="travel-assistance__map-label">
                    FIND YOUR WAY
                  </span>

                  <h3>Ashtanga Yoga In Rishikesh</h3>

                  <p>
                    Ram Jhula, Rishikesh, Uttarakhand
                  </p>
                </div>

                <a
                  className="travel-assistance__map-link"
                  href="https://www.google.com/maps/search/?api=1&query=Ashtanga+Yoga+in+Rishikesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Ashtanga Yoga In Rishikesh in Google Maps"
                >
                  <ArrowUpRight size={20} />
                </a>
              </div>

              <span
                className="travel-assistance__map-caption"
                aria-hidden="true"
              >
                YOUR YOGA JOURNEY STARTS HERE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}