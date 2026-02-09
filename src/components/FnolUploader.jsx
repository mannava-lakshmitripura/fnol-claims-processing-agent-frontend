import { useState } from "react";
import FileInput from "./FileInput";
import FnolResultCard from "./FnolResultCard";
import { processFnolFiles } from "./services/fnolApi";

const FnolUploader = () => {
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!files.length) {
      setError("Please upload at least one FNOL document.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await processFnolFiles(files);
      setResults(data.results);
    } catch {
      setError("Failed to process FNOL documents.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="uploader-card">
      <FileInput onFilesSelected={setFiles} />

      <button
        className="submit-btn"
        onClick={handleUpload}
        disabled={loading}
      >
        {loading ? "Processing..." : "Process FNOL"}
      </button>

      {loading && <div className="spinner" />}

      {error && <p className="error-text">{error}</p>}

      {!loading && results.length === 0 && (
        <p className="empty-text">No results yet. Upload files to begin.</p>
      )}

      <div className="results-container">
        {results.map((item, idx) => (
          <FnolResultCard key={idx} data={item} />
        ))}
      </div>
    </div>
  );
};

export default FnolUploader;
