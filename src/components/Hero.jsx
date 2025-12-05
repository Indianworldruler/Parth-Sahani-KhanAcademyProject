import heroImg from "../assets/hero_student_collage.png";

export default function Hero() {
  return (
    <section className="ka-hero">
      <div className="ka-hero-left">
        <img src={heroImg} className="ka-hero-img" />
      </div>

      <div className="ka-hero-right">
        <h1 className="ka-hero-title">
          For every student, <br />
          every classroom. <br />
          Real results.
        </h1>

        <p className="ka-hero-desc">
          We’re a nonprofit with the mission to provide a free, world-class
          education for anyone, anywhere.
        </p>

        <div className="ka-hero-buttons">
          <button className="ka-hero-btn">Learners</button>
          <button className="ka-hero-btn">Teachers</button>
          <button className="ka-hero-btn">Parents</button>
        </div>
      </div>
    </section>
  );
}
