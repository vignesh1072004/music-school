import React, { useState } from "react";
export default function MusicSchoolLanding() {
  const [form, setForm] = useState({ name: "", email: "", course: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!form.email.includes('@') || !form.email.includes('.')) e.email = "Enter a valid email.";
    if (!form.course) e.course = "Please choose a course.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((err) => ({ ...err, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length === 0) {
      setSubmitted(true);
      setTimeout(() => {
        alert(`Thank you ${form.name}! We'll contact you at ${form.email}.`);
        setForm({ name: "", email: "", course: "", message: "" });
        setSubmitted(false);
      }, 300);
    }
  }

  return (
    <div className="app-root">
      <style>{`
        :root { --indigo: #4f46e5; --muted: #6b7280; --card: #ffffff; }
        * { box-sizing: border-box; }
        body, html, .app-root { margin: 0; padding: 0; font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; color: #111827; }
        .container { max-width: 1100px; margin: 0 auto; padding: 24px; }

        /* NAVBAR */
        .nav { display:flex; align-items:center; justify-content:space-between; padding:12px 0; }
        .brand { font-weight:700; font-size:22px; text-decoration:none; color:inherit; }
        .nav-links { display:flex; gap:18px; align-items:center; }
        .nav-links a { text-decoration:none; color:var(--muted); }
        .nav-links a:hover { color: var(--indigo); }
        .cta-enroll { background:var(--indigo); color:white; padding:8px 14px; border-radius:8px; text-decoration:none; }

        /* HERO */
        .hero { display:flex; gap:28px; align-items:center; margin-top:18px; }
        .hero-left { flex:1; }
        .hero h1 { font-size:34px; margin:0 0 12px 0; }
        .hero p.lead { margin:0 0 16px 0; color:var(--muted); }
        .hero-actions { display:flex; gap:12px; margin-top:12px; }
        .btn { padding:10px 16px; border-radius:8px; text-decoration:none; display:inline-block; }
        .btn-outline { border:1px solid #e5e7eb; }

        .hero-right { width:420px; max-width:40%; }
        .hero-image { width:100%; border-radius:14px; display:block; box-shadow: 0 8px 24px rgba(0,0,0,0.08); }

        /* COURSES */
        .courses { margin-top:36px; }
        .courses-grid { display:grid; grid-template-columns:repeat(3, 1fr); gap:16px; margin-top:16px; }
        .card { background:var(--card); padding:18px; border-radius:12px; box-shadow: 0 6px 18px rgba(13,17,23,0.06); }
        .card h4 { margin:0 0 6px 0; }
        .card .meta { color:var(--indigo); font-weight:600; font-size:13px; }
        .card p { color:var(--muted); margin:10px 0 0 0; }
        .card .card-footer { display:flex; justify-content:space-between; align-items:center; margin-top:14px; }

        /* CONTACT */
        .contact { margin-top:36px; display:grid; grid-template-columns:1fr 1fr; gap:20px; align-items:start; }
        .contact-info { color:var(--muted); }
        form { background:var(--card); padding:16px; border-radius:12px; box-shadow: 0 6px 18px rgba(13,17,23,0.06); }
        label { display:block; margin-bottom:10px; font-size:14px; }
        input[type="text"], input[type="email"], select, textarea { width:100%; padding:10px 12px; border-radius:8px; border:1px solid #e6e6e6; font-size:14px; }
        .error { color:#dc2626; font-size:13px; margin-top:6px; }
        .form-row { margin-bottom:12px; }
        .submit-row { display:flex; gap:12px; align-items:center; }

        /* FOOTER */
        footer { border-top:1px solid #eef2ff; margin-top:36px; padding:18px 0; }
        .socials { display:flex; gap:12px; align-items:center; }

        /* Responsive */
        @media (max-width: 900px) {
          .hero { flex-direction:column; }
          .hero-right { max-width:100%; width:100%; }
          .courses-grid { grid-template-columns:repeat(2, 1fr); }
          .contact { grid-template-columns:1fr; }
        }
        @media (max-width: 560px) {
          .courses-grid { grid-template-columns:1fr; }
          .nav-links { display:none; }
        }
      `}</style>

      <div className="container">
        <header className="nav">
          <a href="#home" className="brand">MelodyHouse</a>
          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#courses">Courses</a>
            <a href="#contact">Contact</a>
            <a href="#contact" className="cta-enroll">Enroll Now</a>
          </nav>
        </header>

        <main>
          {/* Hero */}
          <section className="hero" id="home">
            <div className="hero-left">
              <h1>Learn music with expert tutors — for all ages.</h1>
              <p className="lead">Private & group lessons in piano, guitar, voice and production. Flexible timings, performance opportunities and a friendly community.</p>
              <div className="hero-actions">
                <a href="#contact" className="btn" style={{ background: 'var(--indigo)', color: '#fff' }}>Enroll Now</a>
                <a href="#courses" className="btn btn-outline">Explore Courses</a>
              </div>
              <div style={{ marginTop: 14, color: 'var(--muted)', fontSize: 13 }}>Free trial lesson available — limited slots each month.</div>
            </div>

            <div className="hero-right">
              <img className="hero-image" src="https://i.pinimg.com/736x/26/b1/2a/26b12ae88277cdf25ac6fe6ff48be37b.jpg" alt="Students playing instruments" />
            </div>
          </section>

          {/* Featured Courses */}
          <section className="courses" id="courses">
            <h2 style={{ margin: 0, fontSize: 22 }}>Featured Courses</h2>
            <p style={{ color: 'var(--muted)', marginTop:6 }}>Pick a path — our popular courses for beginners to advanced.</p>

            <div className="courses-grid">
              {FeaturedCard('Beginner Guitar', '10 lessons · 1 month', 'Learn chords, strumming patterns and songs.')}
              {FeaturedCard('Piano Foundations', '12 lessons · 1.5 months', 'Sight-reading, technique and theory for pianists.')}
              {FeaturedCard('Vocal Coaching', '8 lessons · 1 month', 'Breath control, pitch work and performance skills.')}
            </div>
          </section>

          {/* Contact */}
          <section className="contact" id="contact">
            <div>
              <h3 style={{ marginTop:0 }}>Get in touch</h3>
              <p className="contact-info">Have questions or want to book a free trial? Send us a message and we’ll get back within 24 hours.</p>
              <ul style={{ color: 'var(--muted)', paddingLeft: 18 }}>
                <li><strong>Location:</strong> MGR Nager Kovilambakkam,Chennai</li>
                <li><strong>Phone:</strong> +91 9940070082</li>
                <li><strong>Email:</strong> vickyvicky2004123@gmail.com</li>
              </ul>
            </div>

            <div>
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <label>Full name</label>
                  <input name="name" value={form.name} onChange={handleChange} type="text" />
                  {errors.name && <div className="error">{errors.name}</div>}
                </div>

                <div className="form-row">
                  <label>Email</label>
                  <input name="email" value={form.email} onChange={handleChange} type="email" />
                  {errors.email && <div className="error">{errors.email}</div>}
                </div>

                <div className="form-row">
                  <label>Course of interest</label>
                  <select name="course" value={form.course} onChange={handleChange}>
                    <option value="">Select a course</option>
                    <option>Beginner Guitar</option>
                    <option>Piano Foundations</option>
                    <option>Vocal Coaching</option>
                    <option>Music Production</option>
                  </select>
                  {errors.course && <div className="error">{errors.course}</div>}
                </div>

                <div className="form-row">
                  <label>Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4} />
                  {errors.message && <div className="error">{errors.message}</div>}
                </div>

                <div className="submit-row">
                  <button type="submit" className="btn" style={{ background: 'var(--indigo)', color: '#fff' }} disabled={submitted}>Send message</button>
                  <div style={{ color: 'var(--muted)', fontSize: 13 }}>Or call us at <strong>+91 9940070082</strong></div>
                </div>
              </form>
            </div>
          </section>
        </main>

        <footer>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>© {new Date().getFullYear()} MelodyHouse. All rights reserved.</div>
            <div className="socials">
              <a href="#" aria-label="facebook">Facebook</a>
              <a href="#" aria-label="instagram">Instagram</a>
              <a href="#" aria-label="youtube">YouTube</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function FeaturedCard(title, meta, desc) {
  return (
    <article className="card" key={title}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ margin: 0 }}>{title}</h4>
        <div className="meta">{meta}</div>
      </div>
      <p>{desc}</p>
      <div className="card-footer">
        <div style={{ color: '#6b7280', fontSize: 13 }}>Level: Beginner</div>
        <a href="#contact">Enroll</a>
      </div>
    </article>
  );
}
