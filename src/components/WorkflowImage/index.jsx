import { useState } from "react";
import "./index.css";
import {
  analyzeImage,
  generateImage,
  getEnhancedPrompt,
} from "../../utils/apiHelpers";
import ImageCard from "../ImageCard";

const WorkflowImage = () => {
  const [imageFile, setImageFile] = useState(null);
  const [imageDescription, setImageDescription] = useState("");
  const [promptsArray, setPromptsArray] = useState([]);
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const [resultImage, setResultImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleFile = (file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result.split(",")[1];
      setImageFile(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyzeImage = async () => {
    if (!imageFile) {
      setErrorMessage("Please upload an image");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    const res = await analyzeImage(imageFile);

    if (!res.success) {
      const error = res.error.split(".")[0] || res.error;
      setErrorMessage(error);
      setLoading(false);
      return;
    }

    setImageDescription(res.data);
    setPromptsArray([]);
    setSelectedPrompt("");
    setLoading(false);
  };

  const handleEnhance = async () => {
    if (!imageDescription) {
      setErrorMessage("Please analyze image first");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    const res = await getEnhancedPrompt(imageDescription);

    if (!res.success) {
      const error = res.error.split(".")[0] || res.error;
      setErrorMessage(error);
      setLoading(false);
      return;
    }

    const prompts = res.data
      .split("|||")
      .map((item) => item.trim())
      .filter((item) => item !== "");

    setPromptsArray(prompts);
    setSelectedPrompt("");
    setLoading(false);
  };

  const handleGenerate = async () => {
    const promptToUse =
      promptsArray.length > 0 ? selectedPrompt : imageDescription;
    if (!promptToUse) {
      setErrorMessage("Please analyze image first");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    const res = await generateImage(promptToUse);

    if (!res.success) {
      const error = res.error.split(".")[0] || res.error;
      setErrorMessage(error);
      setLoading(false);
      return;
    }

    setResultImage(res.data);
    setLoading(false);
  };

  return (
    <div className="container">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleFile(e.target.files[0])}
      />

      <button onClick={handleAnalyzeImage}>Analyze Image</button>

      {errorMessage && <p className="error">{errorMessage}</p>}

      {imageDescription && (
        <div className="section">
          <p className="description">{imageDescription}</p>

          <div className="button-group">
            <button onClick={handleGenerate}>Generate Image (Direct)</button>
            <button onClick={handleEnhance}>Enhance Prompts</button>
          </div>
        </div>
      )}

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

          <button
            className="generate-btn"
            onClick={handleGenerate}
            disabled={!selectedPrompt}
          >
            Generate Image
          </button>
        </div>
      )}

      {loading && <p>Loading...</p>}

      <ImageCard image={resultImage} />
    </div>
  );
};

export default WorkflowImage;
