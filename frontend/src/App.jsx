import { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);

  const [images, setImages] = useState([]);

  const [loading, setLoading] = useState(false);

  const uploadFile = async () => {
    if (!file) {
      alert("Select image first");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);

    try {
      setLoading(true);

      const res = await axios.post("http://127.0.0.1:5000/upload", formData);

      /*
        ADD NEW IMAGE TO LIST
      */
      setImages((prev) => [res.data.imageUrl, ...prev]);

      setFile(null);

      alert("Upload success");
    } catch (error) {
      console.log(error);

      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #0f172a, #1e293b)",
        padding: "40px",
      }}
    >
      {/* MAIN CARD */}
      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            color: "#0f172a",
            marginBottom: "10px",
          }}
        >
          Image Upload
        </h3>
        <p></p>
        {/* FILE INPUT */}
        <label
          style={{
            border: "2px dashed #94a3b8",
            padding: "40px 20px",
            borderRadius: "16px",
            display: "block",
            cursor: "pointer",
            background: "#f8fafc",
          }}
        >
          <input
            type="file"
            hidden
            onChange={(e) => setFile(e.target.files[0])}
          />

          <p
            style={{
              margin: 0,
              fontWeight: "bold",
              color: "#334155",
            }}
          >
            Click to choose image
          </p>

          {file && (
            <p
              style={{
                marginTop: "10px",
                color: "#2563eb",
                fontSize: "14px",
              }}
            >
              {file.name}
            </p>
          )}
        </label>

        {/* BUTTON */}
        <button
          onClick={uploadFile}
          disabled={loading}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "14px",
            border: "none",
            borderRadius: "12px",
            background: "#2563eb",
            color: "#fff",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {loading ? "Uploading..." : "Upload Image"}
        </button>
      </div>

      {/* IMAGE LIST */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "40px auto 0",
        }}
      >
        <h2
          style={{
            color: "#fff",
            marginBottom: "20px",
          }}
        >
          Uploaded Images
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {images.map((img, index) => (
            <div
              key={index}
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
              }}
            >
              <img
                src={img}
                alt="uploaded"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
