import { useState, useEffect } from "react";
import { Mail } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vghcdfjxautvkjwffven.supabase.co";
const supabaseKey = "sb_publishable_5pesOatGms1aJSCedQuuOw_hCzVW3M0";
const supabase = createClient(supabaseUrl, supabaseKey);

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const { error } = await supabase.from("contact").insert([
        { email, message }
      ]);

      if (error) throw error;
      setStatus("success");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header-center">
          <Mail className="section-icon-mega dark" />
          <h2 className="section-title">Prenez directement contact avec moi </h2>
          <p className="section-intro">
            Laissez-moi un message ou votre email, je vous répondrai rapidement.
          </p>
        </div>

        <form className="contact-form" method="POST" action="https://formspree.io/f/meeeqvvy">
          <div className="form-group">
            <label htmlFor="email" className="comment-form">Email</label>
            <input
              id="email"
              type="email"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              name="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message" className="comment-form">Message</label>
            <textarea
              id="message"
              placeholder="Votre message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              name="message"
            />
          </div>

          <button type="submit" className="btn-primary" disabled={status === "loading"}>
            {status === "loading" ? "Envoi..." : "Envoyer"}
          </button>

          {status === "success" && <p className="form-status success">Message envoyé !</p>}
          {status === "error" && <p className="form-status error">Erreur, réessayez.</p>}
        </form>
        
      </div>
    
    </section>
  );
}

