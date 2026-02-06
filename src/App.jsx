import { useState, useEffect } from "react";

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const proposalId = params.get("id");

  const [screen, setScreen] = useState(
    proposalId ? "view" : "home"
  );
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [proposal, setProposal] = useState(null);
  const [yes, setYes] = useState(false);

  useEffect(() => {
    if (proposalId) {
      const saved = localStorage.getItem(proposalId);
      if (saved) {
        setProposal(JSON.parse(saved));
      }
    }
  }, [proposalId]);

  function generateProposal() {
    if (!name || !message) {
      alert("Please fill everything 💖");
      return;
    }

    const id = Date.now().toString();

    localStorage.setItem(
      id,
      JSON.stringify({ name, message })
    );

    window.location.href = `/?id=${id}`;
  }

  // HOME SCREEN
  if (screen === "home") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-pink-100 text-center px-4">
        <h1 className="text-4xl font-bold text-pink-600 mb-4">
          💘 Valentine Proposal
        </h1>

        <p className="text-lg max-w-md mb-6">
          Create a sweet, fun proposal page and share it with someone special 💖
        </p>

        <button
          onClick={() => setScreen("create")}
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full text-lg shadow-md transition"
        >
          Create Proposal 💌
        </button>

        <p className="mt-6 text-sm text-gray-500">
          Free • No login • Just love
        </p>
      </div>
    );
  }

  // CREATE SCREEN
  if (screen === "create") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-100 px-4">
        <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
          <h2 className="text-2xl font-bold text-pink-600 mb-4 text-center">
            Create Your Proposal 💖
          </h2>

          <input
            className="w-full border rounded p-2 mb-3"
            placeholder="Partner's name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            className="w-full border rounded p-2 mb-4"
            placeholder="Write your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            onClick={generateProposal}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-full"
          >
            Generate Proposal 💌
          </button>
        </div>
      </div>
    );
  }

  // VIEW PROPOSAL SCREEN
  if (!proposal) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-200 px-4">
      <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-md">
        {!yes ? (
          <>
            <h1 className="text-3xl font-bold text-pink-600">
              {proposal.name} 💖
            </h1>

            <p className="mt-4 text-lg">
              {proposal.message}
            </p>

<div className="mt-6 flex justify-center gap-4 relative h-16">
  <button
    onClick={() => setYes(true)}
    className="bg-green-500 text-white px-6 py-2 rounded-full text-lg z-10"
  >
    YES 💍
  </button>

  <button
    onMouseEnter={() => {
      const btn = document.getElementById("no-btn");
      if (btn) {
        btn.style.transform = `translate(${Math.random() * 120 - 60}px, ${Math.random() * 60 - 30}px)`;
      }
    }}
    id="no-btn"
    className="bg-gray-300 px-6 py-2 rounded-full text-lg absolute"
  >
    NO 🙈
  </button>
</div>

          </>
        ) : (
<div className="text-center animate-bounce">
  <h2 className="text-4xl font-bold text-pink-600">
    🎉 IT’S A YES 🎉
  </h2>
  <p className="mt-4 text-lg">
    This moment just became unforgettable 💖
  </p>
</div>

        )}
      </div>
    </div>
  );
}
