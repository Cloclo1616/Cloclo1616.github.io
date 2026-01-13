import { useState } from "react";

export default function MailForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/sendMail", {  
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message })
      });

      if (!res.ok) throw new Error("Erreur serveur");

      setStatus("success");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section className="section mail-section">
      <div className="container">
        <h2>Envoyez-moi un mail</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="clovispaulin@live.fr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Votre message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Envoi..." : "Envoyer"}
          </button>
          {status === "success" && <p className="form-status success">Message envoyé !</p>}
          {status === "error" && <p className="form-status error">Erreur, réessayez.</p>}
        </form>
      </div>
    </section>
  );
}
