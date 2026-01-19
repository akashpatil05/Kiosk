import "./DocumentUpload.css";
import { uploadDocument } from "../../api/document.api";

const DocumentUpload = () => {
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    const type = e.target.name;
    await uploadDocument(file, type);
    alert("Document uploaded");
  };

  return (
    <div className="upload-box">
      <h3>Upload Documents</h3>

      <input type="file" name="aadhaar" onChange={handleUpload} />
      <input type="file" name="addressProof" onChange={handleUpload} />
    </div>
  );
};

export default DocumentUpload;
