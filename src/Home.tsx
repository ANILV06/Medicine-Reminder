import { useNavigate } from "react-router-dom";
import Header from "./components/HeaderHome"; // ✅ correct path
import Footer from "./components/Footer";
import "./index.css";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      

      <div className="home-container">
        <h1>Welcome to Health Assistant</h1>
        <p>Select an option</p>

        <div className="button-box">
          <div className="div-btn">
            <button className="home-btn" onClick={() => navigate("/reminder")}>
            Medicine Reminder
          </button>
          <p>
           The Medicine Reminder section helps you stay consistent with your daily medication routine. It allows you to add your medicines with a specific time, and the app will alert you exactly when it’s time to take them. This feature is especially useful for people who take multiple doses a day or have a busy schedule.
          <br /> <br />
          With simple options to add, edit, and delete reminders, you can easily manage your daily medicine list. Once a reminder is created, the app checks the time automatically and notifies you without missing a single dose. The reminder system also prevents duplicate alerts by marking each reminder once it's notified for the day.
          <br /> <br />
          This section ensures that you stay on track, avoid skipped doses, and maintain a healthy, organized lifestyle —<span id="mark">making your medication routine smoother, safer, and stress-free.</span>  
          
          
          </p>
          </div>

          <div className="div-btn">
            <button className="home-btn" onClick={() => navigate("/drug-info")}>
            Drug Details Search
          </button>
          <p>
            The Drug Search feature helps you instantly find accurate information about any medicine by simply typing its name. It gives you clear details such as what the drug is used for, why it is prescribed, and important safety notes. This helps users understand their medication better, avoid misuse, and make informed decisions about their health.
            <br /> <br />
Designed to be simple and trustworthy, <span id="mark">The Drug Search tool acts like a mini digital medical guide,</span> always ready on your home page.
          </p>
          
          </div>
        </div>
        
        
      </div>
      <Footer />
    </>
  );
}

export default Home;
