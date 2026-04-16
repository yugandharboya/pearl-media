import "./index.css";

const Navbar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="Header">
      <h2 className="logo">Pear Media AI</h2>
      <div className="tab-buttons">
        <button
          className={activeTab === "text" ? "active" : ""}
          onClick={() => setActiveTab("text")}
        >
          Text Workflow
        </button>
        <button
          className={activeTab === "image" ? "active" : ""}
          onClick={() => setActiveTab("image")}
        >
          Image Workflow
        </button>
      </div>
    </div>
  );
};

export default Navbar;
