
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";
import "./App.css";

function App() {
  const matches = [
    {
      id: 1,
      team1: "RCB",
      team2: "CSK",
      date: "10 April 2026",
      venue: "Bengaluru",
      price: 800
    },
    {
      id: 2,
      team1: "MI",
      team2: "KKR",
      date: "12 April 2026",
      venue: "Mumbai",
      price: 1000
    },
    {
      id: 3,
      team1: "SRH",
      team2: "RR",
      date: "15 April 2026",
      venue: "Hyderabad",
      price: 700
    }
  ];

  return (
    <div>
      <Navbar />
      <Hero />

      <section className="matches">
        <h1>Upcoming IPL Matches</h1>

        <div className="match-container">
          {matches.map((match) => (
            <MatchCard
              key={match.id}
              team1={match.team1}
              team2={match.team2}
              date={match.date}
              venue={match.venue}
              price={match.price}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
