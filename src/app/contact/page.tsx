"use client";

import type { Resume } from "@/types/resume";
import resumeData from "../resume.json"; // one more ../ than your home page uses
import Nav from "../components/Nav";
import Footer from "../components/Footer";


const resume = resumeData as Resume;

export default function ContactPage() {
  const { name, contact } = resume;
  const { address, phone, email, linkedin } = contact;

  return (
    <main>
      <Nav name={name} context="contact" />

      <h1 className="page-title">Contact {name}</h1>
      <div className="contact-info">
        <p>{address}</p>
        <p>{phone}</p>
        <p>{email}</p>
      </div>

      <form className="contact-form" method="POST" action={`https://formsubmit.co/${email}`}>
        <label>
          Name
          <input type="text" name="name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" required />
        </label>
        <label>
          Message
          <textarea name="message" required />
        </label>
        <button type="submit">Send</button>
      </form>

      <Footer name={name} linkedin={linkedin} />
    </main>
  );
}