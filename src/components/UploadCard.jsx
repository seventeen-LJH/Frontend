import { useRef, useState } from 'react';

function CloudIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14.5 35.5h20a7.2 7.2 0 0 0 .8-14.36A11.2 11.2 0 0 0 13.9 24.6a5.7 5.7 0 0 0 .6 10.9Z" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 2.5h6l4 4v11H5z" />
      <path d="M11 2.5v4h4" />
    </svg>
  );
}

export default function UploadCard() {
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const addFiles = (fileList) => {
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;
    setFiles((prev) => {
      const names = new Set(prev.map((file) => file.name));
      return [...prev, ...incoming.filter((file) => !names.has(file.name))];
    });
  };

  const openPicker = () => {
    inputRef.current?.click();
  };

  const handleSelect = (event) => {
    addFiles(event.target.files);
    event.target.value = '';
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPicker();
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    setIsDragging(true);
  };

  const handleDragEnter = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  };

  const removeFile = (name) => {
    setFiles((prev) => prev.filter((file) => file.name !== name));
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <section className="upload-card" aria-labelledby="upload-title">
      <h2 className="upload-card__title" id="upload-title">
        Upload file
      </h2>

      <div
        className={`dropzone${isDragging ? ' dropzone--active' : ''}`}
        role="button"
        tabIndex={0}
        aria-label="Select or drag a resume file to upload"
        onClick={openPicker}
        onKeyDown={handleKeyDown}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <span className="dropzone__icon">
          <CloudIcon />
        </span>
        <p className="dropzone__hint">
          Drag your resume file to this area, or click on the area to select the
          appropriate file to upload
        </p>
      </div>

      <input
        ref={inputRef}
        id="resume-file"
        className="visually-hidden"
        type="file"
        accept=".pdf,.doc,.docx"
        multiple
        onChange={handleSelect}
      />

      {files.length > 0 && (
        <ul className="file-list" aria-live="polite">
          {files.map((file) => (
            <li className="file-item" key={file.name}>
              <span className="file-item__icon">
                <FileIcon />
              </span>
              <span className="file-item__name" title={file.name}>
                {file.name}
              </span>
              <button
                className="file-item__remove"
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => removeFile(file.name)}
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="actions">
        <button className="btn btn--ghost" type="button">
          Last step
        </button>
        <button className="btn btn--primary" type="button">
          Finish
        </button>
      </div>

      <ol className="stepper" aria-label="Step 3 of 3">
        <li className="stepper__step" />
        <li className="stepper__step" />
        <li className="stepper__step" aria-current="step" />
      </ol>
    </section>
  );
}
