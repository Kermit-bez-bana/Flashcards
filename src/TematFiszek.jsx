
import { BookOpen, Trash2, ArrowUpRight } from "lucide-react";
import "./TematFiszek.css";

export default function Temat({ topic, onOpen, onDelete }) {
  const cards = Object.values(topic.fiszki || {});
  const completed = cards.filter((card) => card.zrobione).length;

  const progress = cards.length
    ? Math.round((completed / cards.length) * 100)
    : 0;

  return (
    <article className="topic-card">
      <div className="topic-card-top">
        <div className="topic-card-icon">
          <BookOpen size={22} />
        </div>

        <button
          className="topic-delete"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          aria-label="Usuń temat"
          title="Usuń temat"
        >
          <Trash2 size={17} />
        </button>
      </div>

      <div className="topic-card-category">
        {topic.kategoria}
      </div>

      <h3>{topic.nazwa}</h3>

      <div className="topic-card-info">
        <span>{cards.length} fiszek</span>
        <span>{progress}%</span>
      </div>

      <div className="topic-progress">
        <div style={{ width: `${progress}%` }} />
      </div>

      <button className="topic-open" onClick={onOpen}>
        Otwórz temat
        <ArrowUpRight size={17} />
      </button>
    </article>
  );
}
