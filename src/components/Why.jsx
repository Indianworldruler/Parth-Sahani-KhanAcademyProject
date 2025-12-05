import why1 from "../assets/why1.png";
import why2 from "../assets/why2.png";
import why3 from "../assets/why3.png";

export default function Why() {
  return (
    <section className="ka-why">
      <h2 className="ka-why-title">Why Khan Academy works</h2>

      <div className="ka-why-grid">
        <div className="ka-why-item">
          <img src={why1} alt="" className="ka-why-icon" />
          <h3 className="ka-why-heading">Personalized learning</h3>
          <p className="ka-why-text">
            Students practice at their own pace, first filling in gaps in their
            understanding and then accelerating their learning.
          </p>
        </div>

        <div className="ka-why-item">
          <img src={why2} alt="" className="ka-why-icon" />
          <h3 className="ka-why-heading">Trusted content</h3>
          <p className="ka-why-text">
            Created by experts, Khan Academy’s library of trusted,
            standards-aligned practice and lessons covers math K-12 through early
            college, grammar, science, history, SAT®, and more.
          </p>
        </div>

        <div className="ka-why-item">
          <img src={why3} alt="" className="ka-why-icon" />
          <h3 className="ka-why-heading">Tools to empower teachers</h3>
          <p className="ka-why-text">
            With Khan Academy, teachers can identify gaps in their students’
            understanding, tailor instruction, and meet the needs of every
            student.
          </p>
        </div>
      </div>
    </section>
  );
}
