const FileInput = ({ onFilesSelected }) => {
  const handleChange = (e) => {
    onFilesSelected(Array.from(e.target.files));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    onFilesSelected(Array.from(e.dataTransfer.files));
  };

  return (
    <div
      className="drop-zone"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <p>Drag & drop FNOL files here or click to upload</p>
      <input
        type="file"
        multiple
        accept=".pdf,.txt"
        onChange={handleChange}
      />
    </div>
  );
};

export default FileInput;
