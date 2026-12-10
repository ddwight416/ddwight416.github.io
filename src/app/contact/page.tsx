"use client";

import type { Resume } from "@/types/resume";
import resumeData from "../resume.json"; // one more ../ than your home page uses
import Header from "../components/Header";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

const resume = resumeData as Resume;

export default function ContactPage() {
  const { name, tagline, headshot, contact } = resume;
  const { phone, email, linkedin, github } = contact;

  return (
    <div className="layout">
      <aside className="sidebar">
        <Header name={name} headshot={headshot} tagline={tagline} {...contact} />
        <Nav context="contact" />
      </aside>

      <main className="content">
        <section id="contact">
          <h2>Contact</h2>
          <h3 className="page-title">Let's talk</h3>
          <p className="about">
            Have a question or an opportunity to share? Send a message below, or reach me directly.
          </p>

          <dl className="contact-info">
            <div><dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={`tel:${phone.replace(/[^0-9+]/g, "")}`}>{phone}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href={linkedin} target="_blank" rel="noopener noreferrer">{linkedin.replace(/^https?:\/\/(www\.)?/, "")}</a></dd></div>
            <div><dt>GitHub</dt><dd><a href={github} target="_blank" rel="noopener noreferrer">{github.replace(/^https?:\/\//, "")}</a></dd></div>
          </dl>

          <form className="contact-form" method="POST" action={`https://formsubmit.co/${email}`}>
            <label>
              Name
              <input type="text" name="name" autoComplete="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" autoComplete="email" required />
            </label>
            <label>
              Message
              <textarea name="message" required />
            </label>
            <button type="submit">Send message</button>
          </form>
        </section>

        <Footer name={name} linkedin={linkedin} github={github} />
      </main>
    </div>
  );
}
