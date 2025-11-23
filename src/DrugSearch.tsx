import { useState } from "react";
import "./App.css";
import { drugData } from "./drugData";
import HeaderDrug from "./components/HeaderDrug";
import Footer from "./components/Footer";

function DrugSearch() {
  const [search, setSearch] = useState("");
  const [drugInfo, setDrugInfo] = useState<any>(null);

  const searchDrug = () => {
    if (!search.trim()) {
      alert("Please enter a drug name");
      return;
    }

    const result = drugData.find(
      (d) => d.name.toLowerCase() === search.toLowerCase()
    );

    if (result) {
      setDrugInfo(result);
    } else {
      setDrugInfo(null);
      alert("Drug not found in dataset");
    }
  };

  return (
    <div className="app-container">
      <HeaderDrug />

      <div className="search-area">
        <input
          type="text"
          placeholder="Search drug"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field"
        />

        <button onClick={searchDrug} className="btn btn-add">
          Search
        </button>
      </div>

      {drugInfo && (
        <div className="drug-card">
          <h2>{drugInfo.name}</h2>

          <p><strong>Uses:</strong> {drugInfo.use || "Not available"}</p>
          <p><strong>Side Effects:</strong> {drugInfo.sideEffects || "Not available"}</p>
          <p><strong>Dosage:</strong> {drugInfo.dosage || "Not available"}</p>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default DrugSearch;
