import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import WorkflowText from "./components/WorkflowText";
import WorkflowImage from "./components/WorkflowImage";

const App = () => {
  const [activeTab, setActiveTab] = useState("text");

  return (
    <div>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "text" ? <WorkflowText /> : <WorkflowImage />}
    </div>
  );
};

export default App;
