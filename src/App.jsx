import { useState } from "react";
import Nav from "./Components/Nav/Nav";
import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Video from "./Videos/Video";

function App() {
  const [sidebar, setSidebar] = useState(true);

  return (
    <>
      <Nav setSidebar={setSidebar} />
      <Routes>
        <Route path="/" element={<Home sidebar={sidebar} />} />
        <Route path="/video/:categoryId/:videoId" element={<Video />} />
      </Routes>
    </>
  );
}

export default App;
