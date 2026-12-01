const achievements = [
  {
    number: "15+",
    title: "Years of Dance",
    description:
      "Dedicated to the practice and promotion of Indian classical dance.",
  },
  {
    number: "15+",
    title: "Dance Dramas",
    description:
      "Performed lead roles in numerous dance dramas and productions.",
  },
  {
    number: "50+",
    title: "Students Taught",
    description:
      "Sharing the beauty of classical dance with students of different ages.",
  },
];

const performances = [
  {
    name: "Brihadeeshwara Temple",
    location: "Thanjavur",
  },
  {
    name: "Indian Council for Cultural Relations",
    location: "New Delhi",
  },
  {
    name: "Naadaneeranjana",
    location: "Tirupati",
  },
  {
    name: "Ananthapadmanabha Temple",
    location: "Thiruvananthapuram",
  },
  {
    name: "Shilparamam",
    location: "Hyderabad",
  },
  {
    name: "Cultural Festivals and Performances",
    location:
      "Mysuru, Bengaluru, Chennai, Hampi, Raichur, Guruvayur, Thrissur, Mumbai, Vadodara and Ahmedabad",
  },
];

const recognitions = [
  {
    title: "Natya Pushpa Award",
    description:
      "Recipient of the Natya Pushpa Award in recognition of her dedication to classical dance.",
  },
  {
    title: "Doordarshan B-Grade Artist",
    description:
      "Certified B-Grade artist with Doordarshan Kendra, Bengaluru.",
  },
  {
    title: "Vidwath in Bharatanatyam",
    description:
      "Successfully completed Vidwath in Bharatanatyam.",
  },
  {
    title: "Master's in Performing Arts",
    description:
      "Currently pursuing a Master's degree in Performing Arts, specialising in Bharatanatyam.",
  },
];

const galleryImages = [
  "/gallery/dance1.jpg",
  "/gallery/dance2.jpg",
  "/gallery/dance3.jpg",
  "/gallery/dance4.jpg",
  "/gallery/dance5.jpg",
  "/gallery/dance6.jpg",
  "/gallery/dance7.jpg",
  "/gallery/dance8.jpg",
];

export default function Home() {
  return (
    <main className="portfolio">
      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#" className="brand">
          BHOOMIKA GOWDA
          <span>Classical Dance Artist</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#journey">Journey</a>
          <a href="#achievements">Achievements</a>
          <a href="#performances">Performances</a>
          <a href="#teaching">Teaching</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">
            BHARATANATYAM • ODISSI • CLASSICAL ARTS
          </p>

          <h1>
            Natya Pushpa
            <br />
            <span>Kum. Vid. Bhoomika Gowda</span>
          </h1>

          <p className="hero-description">
            An Indian classical dance artist whose journey
            reflects dedication, discipline, and devotion
            to the timeless traditions of Bharatanatyam
            and Odissi.
          </p>

          <div className="hero-buttons">
            <a href="#about" className="button-primary">
              Explore Her Journey
            </a>

            <a href="#contact" className="button-outline">
              Get in Touch
            </a>
          </div>

          <div className="hero-award">
            <span>✦</span>
            Natya Pushpa Award Recipient
          </div>
        </div>

        <div className="hero-image">
          <div className="image-frame">
            <img
              src="gallery/dance1.jpg"
              alt="Vid. Bhoomika Gowda in Bharatanatyam attire"
            />
          </div>

          <div className="image-caption">
            <span>नृत्य</span>
            <p>The language of the soul</p>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}

      <section className="achievements" id="achievements">
        {achievements.map((item) => (
          <div className="achievement-card" key={item.title}>
            <h2>{item.number}</h2>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </section>

      {/* ABOUT SECTION */}

      <section className="about section" id="about">
        <div className="section-heading">
          <p className="eyebrow">ARTIST PROFILE</p>

          <h2>
            A Life Dedicated to <span>Dance</span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-image">
            <img
              src="gallery/dance2.jpg"
              alt="Vid. Bhoomika Gowda performing Indian classical dance"
            />
          </div>

          <div className="about-text">
            <p>
              Natya Pushpa Kum. Vid. Bhoomika Gowda is an
              Indian classical dance artist specialising
              in Bharatanatyam and Odissi. With over
              15 years of experience in the field of dance,
              she has dedicated her artistic journey to
              the practice, preservation, and promotion
              of Indian classical performing arts.
            </p>

            <p>
              Her journey in Bharatanatyam began at the
              age of eight under the guidance of Guru
              Kalayogi Vid. Raghunandan S. at Abhivyakti
              Cultural Trust. Through years of rigorous
              training and dedicated practice, she has
              developed a deep understanding of the
              technique, rhythm, expression, and
              aesthetic principles of Bharatanatyam.
            </p>

            <p>
              An important milestone in her artistic
              journey was her Rangapravesha in 2016,
              marking the culmination of years of
              dedicated training. Since then, she has
              continued to expand her artistic horizons
              through performances, advanced learning,
              and research-oriented dance presentations.
            </p>

            <p>
              Alongside Bharatanatyam, Vid. Bhoomika
              Gowda has pursued Odissi, enriching her
              artistic perspective through another
              classical dance tradition. She completed
              her Kinkini Pooje under Smt. Manasi
              Raghunandan and pursued advanced training
              under Guru Smt. Anushree Padmanabha.
            </p>

            <p>
              Her artistic journey reflects a continuing
              commitment to understanding the diverse
              cultural, expressive, and aesthetic
              dimensions of Indian classical dance.
              Through her engagement with Bharatanatyam
              and Odissi, she continues to explore the
              depth and beauty of classical movement
              and expression.
            </p>

            <p>
              She is a certified B-Grade artist with
              Doordarshan Kendra, Bengaluru, and a
              recipient of the Natya Pushpa Award.
              Her performance experience includes
              lead roles in more than 15 dance dramas,
              along with participation in numerous
              other productions and cultural events.
            </p>

            <p>
              Her performances have taken her to
              renowned cultural and spiritual
              destinations across India, including
              Natyanjali Festival, Brihadeeshwara Temple, Thanjavur;
              ICCR, New Delhi; Naadaneeranjana,
              Tirupati; Ananthapadmanabha Temple,
              Thiruvananthapuram; and Shilparamam,
              Hyderabad.
            </p>

            <p>
              She has also performed in several
              cities across India, including Mysuru,
              Bengaluru, Chennai, Hampi, Raichur,
              Guruvayur, Thrissur, Mumbai, Vadodara,
              and Ahmedabad.
            </p>

            <p>
              Beyond her artistic pursuits, Vid.
              Bhoomika Gowda holds a Bachelor of
              Engineering degree in Electronics and
              Communication Engineering and has
              professional experience in the
              engineering field.
            </p>

            <p>
              She has completed her Vidwath in
              Bharatanatyam and is currently pursuing
              a Master's degree in Performing Arts,
              specialising in Bharatanatyam. Her
              academic pursuits complement her
              practical experience and encourage
              a deeper exploration of dance through
              performance, learning, and research.
            </p>

            <p>
              A passionate dance educator, she has
              over three years of teaching experience
              and has trained more than 50 students
              of different age groups, including
              Bachelor of Performing Arts students.
              Her teaching experience reflects her
              commitment to sharing the knowledge
              and traditions of classical dance
              with aspiring dancers.
            </p>

            <p>
              Through her performances, teaching,
              and continued learning, Vid. Bhoomika
              Gowda aspires to contribute to the
              growth of Indian classical dance
              and inspire future generations of
              dancers to appreciate its artistic,
              cultural, and expressive richness.
            </p>

            <div className="guru-note">
              <span>Artistic Guidance</span>

              <h3>
                Guru Kalayogi Vid. Raghunandan S.
              </h3>

              <p>Abhivyakti Cultural Trust</p>
            </div>
          </div>
        </div>
      </section>

      {/* ARTISTIC JOURNEY */}

      <section className="journey section" id="journey">
        <div className="section-heading">
          <p className="eyebrow">
            TRAINING & ARTISTIC DEVELOPMENT
          </p>

          <h2>
            Tradition, Discipline & <span>Sadhana</span>
          </h2>
        </div>

        <div className="recognition-grid">
          <div className="recognition-card">
            <span className="card-icon">✦</span>

            <h3>Bharatanatyam</h3>

            <p>
              Vid. Bhoomika Gowda has dedicated over
              15 years to Bharatanatyam. Her training,
              performance experience, and continued
              academic exploration form the foundation
              of her artistic practice.
            </p>
          </div>

          <div className="recognition-card">
            <span className="card-icon">✦</span>

            <h3>Odissi</h3>

            <p>
              Her engagement with Odissi has enriched
              her understanding of Indian classical
              dance. She completed her Kinkini Pooje
              under Smt. Manasi Raghunandan.
            </p>
          </div>

          <div className="recognition-card">
            <span className="card-icon">✦</span>

            <h3>Rangapravesha</h3>

            <p>
              Her Rangapravesha in 2016 marked an
              important milestone in her artistic
              journey, celebrating years of dedicated
              training and the beginning of a
              continuing performance journey.
            </p>
          </div>

          <div className="recognition-card">
            <span className="card-icon">✦</span>

            <h3>Academic Pursuits</h3>

            <p>
              Having completed Vidwath in
              Bharatanatyam, she is currently
              pursuing a Master's degree in
              Performing Arts, specialising
              in Bharatanatyam.
            </p>
          </div>
        </div>
      </section>

      {/* RECOGNITION */}

      <section className="recognition section">
        <div className="section-heading">
          <p className="eyebrow">RECOGNITION & EDUCATION</p>

          <h2>
            Milestones of Her <span>Journey</span>
          </h2>
        </div>

        <div className="recognition-grid">
          {recognitions.map((item) => (
            <div className="recognition-card" key={item.title}>
              <span className="card-icon">✦</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PERFORMANCES */}

      <section className="performances section" id="performances">
        <div className="section-heading">
          <p className="eyebrow">ON STAGE</p>

          <h2>
            Performances & <span>Festivals</span>
          </h2>

          <p>
            A journey of artistic expression across
            cultural, spiritual, and performing
            arts platforms.
          </p>
        </div>

        <div className="performance-list">
          {performances.map((item, index) => (
            <div className="performance-item" key={item.name}>
              <span>{String(index + 1).padStart(2, "0")}</span>

              <div>
                <p>{item.name}</p>
                <small>{item.location}</small>
              </div>

              <span className="performance-star">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* TEACHING */}

      <section className="teaching section" id="teaching">
        <div className="teaching-content">
          <p className="eyebrow">SHARING THE ART</p>

          <h2>
            Nurturing the Next
            <br />
            <span>Generation of Dancers</span>
          </h2>

          <p>
            With over three years of teaching
            experience, Vid. Bhoomika Gowda is
            passionate about nurturing aspiring
            dancers and sharing the richness of
            Indian classical dance.
          </p>

          <p>
            Having trained more than 50 students
            across different age groups, including
            Bachelor of Performing Arts students,
            she believes in developing a strong
            foundation in classical technique,
            rhythm, expression, and artistic
            discipline.
          </p>

          <p>
            Her teaching approach combines
            practical training with an understanding
            of the theoretical and expressive
            aspects of Bharatanatyam. She encourages
            students to develop confidence, creativity,
            and a deeper appreciation of the art form.
          </p>

          <p>
            Through structured learning and individual
            guidance, she aims to make classical dance
            accessible to students while maintaining
            the discipline and traditional values
            that form its foundation.
          </p>

          <a href="#contact" className="button-primary">
            Enquire About Classes
          </a>
        </div>
      </section>

      {/* GALLERY */}

      <section className="gallery section" id="gallery">
        <div className="section-heading">
          <p className="eyebrow">MOMENTS IN DANCE</p>

          <h2>
            Gallery of <span>Performances</span>
          </h2>

          <p>
            A collection of classical dance performances
            and artistic moments.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="gallery-card" key={image}>
              <img
                src={image}
                alt={`Vid. Bhoomika Gowda dance performance ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section className="contact section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">CONNECT</p>

          <h2>
            Connect Through <span>Dance</span>
          </h2>

          <p>
            For performance opportunities, artistic
            collaborations, cultural festivals,
            workshops, and online Bharatanatyam
            classes, connect with Vid. Bhoomika Gowda.
          </p>
        </div>

        <div className="contact-links">
          <a
            href="https://www.instagram.com/vidushi_bhoomikagowda/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://www.youtube.com/@vid.bhoomikananjappagowda"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube
          </a>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <p>Vid. Bhoomika Gowda</p>

        <span>Nritya • Samskruti • Sadhana</span>

        <p>
          © {new Date().getFullYear()} All Rights Reserved
        </p>
      </footer>
    </main>
  );
}