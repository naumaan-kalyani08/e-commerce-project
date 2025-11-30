import "./App.css";
import Header from "./Components/Header";
const App = () => {
  return (
    <div className="">
      <div className="">
        <marquee scrollamount="15" className="bg-red-100">
          Welcome to Our Application!
        </marquee>
      </div>

      <Header />
    </div>
  );
};

export default App;
