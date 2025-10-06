import "./App.css";
import Chat from "./components/Chat/Chat";
import Feed from "./components/Feed";
import LeftBar from "./components/LeftBar";
import Navbar from "./components/Navbar";

const scrollbarStyle = {
  height: "100%",
  overflowY: "auto",
  scrollBehavior: "smooth",
  msOverflowStyle: "none",
  scrollbarWidth: "none",
};

function App() {
  return (
    <div className="block bg-gray-200 h-screen">
      <Navbar />

      <div className="grid grid-cols-4 px-5 h-[calc(100vh-64px)]">
        <div style={scrollbarStyle}>
          <LeftBar />
        </div>

        <div className="col-span-2 px-12" style={scrollbarStyle}>
          <Feed />
        </div>

        <div style={scrollbarStyle}>
          <Chat />
        </div>
      </div>
    </div>
  );
}

export default App;
