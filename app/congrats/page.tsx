import CongratsClient from "./CongratsClient";

export default function CongratsPage() {
  // In a real application, this data would likely come from a database,
  // an API call, or be calculated on the server.
  const streakData = {
    streak: 5,
    vitalityPoints: 50,
    streakDays: 3,
  };
  return <CongratsClient {...streakData} />;
}
