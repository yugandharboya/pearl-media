import { useState } from "react";
import "./index.css";
import { getEnhancedPrompt, generateImage } from "../../utils/apiHelpers";
import ImageCard from "../ImageCard";

const WorkflowText = () => {
  const [input, setInput] = useState("");
  const [promptsArray, setPromptsArray] = useState([]);
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleEnhance = async () => {
    if (!input.trim()) {
      setErrorMessage("Please enter the prompt");
      return;
    }
    setLoading(true);
    setErrorMessage("");

    const res = await getEnhancedPrompt(input);

    if (!res.success) {
      const error = res.error.split(".")[0] || res.error;
      setErrorMessage(error);
      setLoading(false);
      return;
    }

    const rawText = res.data;

    const prompts = rawText
      .split("|||")
      .map((item) => item.trim())
      .filter((item) => item !== "");

    setPromptsArray(prompts);
    setSelectedPrompt("");
    setLoading(false);
  };

  const handleGenerateImage = async () => {
    if (!selectedPrompt) {
      setErrorMessage("Please select a prompt");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    const res = await generateImage(selectedPrompt);

    if (!res.success) {
      const error = res.error.split(".")[0] || res.error;
      setErrorMessage(error);
      setLoading(false);
      return;
    }

    setImage(res.data);
    setLoading(false);
  };

  return (
    <div className="container">
      <textarea
        placeholder="Enter prompt..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleEnhance}>Enhance Prompt</button>

      {errorMessage && <p className="error">{errorMessage}</p>}

      {promptsArray.length > 0 && (
        <div className="prompts-container">
          {promptsArray.map((item, index) => (
            <div key={index} className="prompt-item">
              <input
                type="radio"
                name="prompt"
                checked={selectedPrompt === item}
                onChange={() => setSelectedPrompt(item)}
              />
              <label>{item}</label>
            </div>
          ))}

          <button onClick={handleGenerateImage}>Generate Image</button>
        </div>
      )}

      {loading && <p>Loading...</p>}

      <ImageCard image={image} />
    </div>
  );
};

export default WorkflowText;
