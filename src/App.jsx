
import { useState } from "react";
import {
  utworzTemat,
  usunTemat,
  utworzFiszke,
  usunFiszke,
} from "./backend";
import "./App.css";

function App() {
  const [topics, setTopics] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tematy") || "{}");
    } catch {
      return {};
    }
  });

  const [activeTopic, setActiveTopic] = useState(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [newTopic, setNewTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  function refresh() {
    setTopics(
      JSON.parse(localStorage.getItem("tematy") || "{}")
    );
  }

  function addTopic(e) {
    e.preventDefault();
    if (!newTopic.trim()) return;

    utworzTemat(newTopic.trim(), "Inne");
    setNewTopic("");
    refresh();
  }

  function deleteTopic(id) {
    if (!confirm("Usunąć temat?")) return;

    usunTemat(id);

    if (activeTopic === id) {
      setActiveTopic(null);
    }

    refresh();
  }

  function addCard(e) {
    e.preventDefault();

    if (!question.trim() || !answer.trim()) return;

    utworzFiszke(activeTopic, question.trim(), answer.trim());

    setQuestion("");
    setAnswer("");
    refresh();
  }

  function deleteCard(id) {
    if (!confirm("Usunąć fiszkę?")) return;

    usunFiszke(activeTopic, id);
    setIndex(0);
    setFlipped(false);
    refresh();
  }

  const topic = activeTopic ? topics[activeTopic] : null;

  const cards = topic
    ? Object.values(topic.fiszki || {})
    : [];

  const currentCard = cards[index];

  function nextCard() {
    if (index < cards.length - 1) {
      setIndex(index + 1);
      setFlipped(false);
    }
  }

  function previousCard() {
    if (index > 0) {
      setIndex(index - 1);
      setFlipped(false);
    }
  }

  return (
    <main className="app">
      <header className="header">
        <h1>Fiszki - Łukasz Hebel, Kacper Kolator 5fT</h1>
        {activeTopic && (
          <button onClick={() => setActiveTopic(null)}>
            ← Tematy
          </button>
        )}
      </header>

      {!activeTopic ? (
        <section>
          <h2>Twoje tematy</h2>

          <form onSubmit={addTopic} className="form">
            <input
              placeholder="Nazwa nowego tematu..."
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
            />
            <button type="submit">Dodaj</button>
          </form>

          <div className="topics">
            {Object.values(topics).map((item) => (
              <div className="topic" key={item.id}>
                <button
                  className="topic-name"
                  onClick={() => {
                    setActiveTopic(item.id);
                    setIndex(0);
                    setFlipped(false);
                  }}
                >
                  {item.nazwa}
                  <span>
                    {Object.keys(item.fiszki || {}).length} fiszek
                  </span>
                </button>

                <button
                  className="delete"
                  onClick={() => deleteTopic(item.id)}
                  aria-label="Usuń temat"
                >
                  x
                </button>
              </div>
            ))}

            {Object.keys(topics).length === 0 && (
              <p className="empty">
                Nie masz jeszcze żadnych tematów.
              </p>
            )}
          </div>
        </section>
      ) : (
        <section>
          <h2>{topic.nazwa}</h2>

          <form onSubmit={addCard} className="form card-form">
            <input
              placeholder="Pytanie..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />

            <input
              placeholder="Odpowiedź..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />

            <button type="submit">Dodaj fiszkę</button>
          </form>

          {currentCard ? (
            <>
              <div
                className="flashcard"
                onClick={() => setFlipped(!flipped)}
              >
                <span>{flipped ? "ODPOWIEDŹ" : "PYTANIE"}</span>

                <h2>
                  {flipped
                    ? currentCard.odpowiedz
                    : currentCard.pytanie}
                </h2>

                <small>Kliknij, aby odwrócić</small>
              </div>

              <div className="controls">
                <button
                  onClick={previousCard}
                  disabled={index === 0}
                >
                  ← Poprzednia
                </button>

                <span>
                  {index + 1} / {cards.length}
                </span>

                <button
                  onClick={nextCard}
                  disabled={index === cards.length - 1}
                >
                  Następna →
                </button>
              </div>

              <button
                className="delete-card"
                onClick={() => deleteCard(currentCard.id)}
              >
                Usuń fiszkę
              </button>
            </>
          ) : (
            <p className="empty">
              Brak fiszek. Dodaj pierwszą powyżej.
            </p>
          )}
        </section>
      )}
    </main>
  );
}

export default App;
