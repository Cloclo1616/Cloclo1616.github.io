import { useState, useEffect } from "react";
import { Mail } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vghcdfjxautvkjwffven.supabase.co";
const supabaseKey = "sb_publishable_5pesOatGms1aJSCedQuuOw_hCzVW3M0";
const supabase = createClient(supabaseUrl, supabaseKey);

export default function CommentForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [comments, setComments] = useState<any[]>([]);
  const getComments = async () => {
    const { data, error } = await supabase.from("contact").select("*");
    if (error) {
      console.error("Erreur lors de la récupération des commentaires :", error);
    } else {
        setComments(data || []);
      console.log("Commentaires récupérés :", data);
    }
  }

  useEffect(() => {
      getComments();
  }, [])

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
          <h2 className="section-title">Laissez moi connaître votre avis</h2>
          <p className="section-intro">
            Laissez-moi un commentaire.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" className="comment-form">UserName</label>
            <input
              id="email"
              type="text"
              placeholder="john doe"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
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
            />
          </div>

          <button type="submit" className="btn-primary" disabled={status === "loading"}>
            {status === "loading" ? "Envoi..." : "Envoyer"}
          </button>

          {status === "success" && <p className="form-status success">Message envoyé !</p>}
          {status === "error" && <p className="form-status error">Erreur, réessayez.</p>}
        </form>
      </div>
      <div>
        {comments.length > 0 && (
          <div className="comments-wrapper">
            <h3 className="comments-title">Commentaires reçus :</h3>
            <div className="comments-section"/>
            {comments.map((comment) => (
              <div key={comment.id} className="comment-item">
                <p><strong>UserName:</strong> {comment.email}</p>
                <p><strong>Commentaire:</strong> {comment.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

