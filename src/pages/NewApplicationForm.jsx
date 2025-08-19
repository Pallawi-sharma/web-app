import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Map from "@arcgis/core/Map";
import MapView from "@arcgis/core/views/MapView";
import Graphic from "@arcgis/core/Graphic";
import GraphicsLayer from "@arcgis/core/layers/GraphicsLayer";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { createApplication } from "../store/applicationsSlice";

const NewApplicationForm = ({
  initialData = {},
  reviewerComment = "",
  isEditable = true,
}) => {
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const viewRef = useRef(null);
  const graphicsLayerRef = useRef(null);
  const dispatch = useDispatch();
  const createStatus = useSelector((state) => state.applications.createStatus);

  const isNew =  !initialData?.id;
  const isResubmit = initialData?.status === "Resubmit";
  const heading = isNew
    ? "New Application"
    : isResubmit
    ? "Resubmit Application"
    : "Application Details";

  const [formData, setFormData] = useState({
    name: initialData.name || "",
    title: initialData.title || "",
    description: initialData.description || "",
  });

  const [location, setLocation] = useState(
    initialData.longitude && initialData.latitude
      ? [initialData.longitude, initialData.latitude]
      : null
  );

  useEffect(() => {
    const map = new Map({ basemap: "satellite" });
    const view = new MapView({
      container: mapRef.current,
      map,
      center: location || [77.2, 28.6],
      zoom: 5,
    });

    const graphicsLayer = new GraphicsLayer();
    map.add(graphicsLayer);

    if (location) {
      const point = { type: "point", longitude: location[0], latitude: location[1] };
      const symbol = { type: "simple-marker", color: "green", size: "12px" };
      const graphic = new Graphic({ geometry: point, symbol });
      graphicsLayer.add(graphic);
    }

    view.on("click", (event) => {
      if (!isEditable) return;
      const { longitude, latitude } = event.mapPoint;
      setLocation([longitude, latitude]);
      graphicsLayer.removeAll();
      const point = { type: "point", longitude, latitude };
      const symbol = { type: "simple-marker", color: "green", size: "12px" };
      const graphic = new Graphic({ geometry: point, symbol });
      graphicsLayer.add(graphic);
    });

    viewRef.current = view;
    graphicsLayerRef.current = graphicsLayer;

    return () => view.destroy();
  }, []);

  const handleChange = (e) => {
    if (!isEditable) return;
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.title || !formData.description || !location) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please fill in all fields and select a location on the map.",
      });
      return;
    }

    const newApp = {
      ...formData,
      location,
      status: "Submitted",
    };

    try {
      await dispatch(createApplication(newApp)).unwrap();
      Swal.fire({
        title: "Application submitted successfully!",
        icon: "success",
        draggable: false,
      });
      navigate("/applicant/dashboard");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Submission failed",
      });
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ width: "35%", padding: "2rem", backgroundColor: "#fff" }}>
        <h2>{heading}</h2>

        <label>
          Applicant Name:
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            disabled={!isEditable}
            style={{ width: "100%", marginBottom: "1rem" }}
          />
        </label>
        <label>
          Title:
          <input
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            disabled={!isEditable}
            style={{ width: "100%", marginBottom: "1rem" }}
          />
        </label>
        <label>
          Description:
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            disabled={!isEditable}
            style={{ width: "100%", marginBottom: "1rem" }}
          />
        </label>

        {reviewerComment && (
          <div style={{ marginBottom: "1rem", color: "darkred" }}>
            <strong>Reviewer Comment:</strong>
            <div
              style={{
                backgroundColor: "#f8d7da",
                padding: "0.5rem",
                borderRadius: "4px",
              }}
            >
              {reviewerComment}
            </div>
          </div>
        )}

        <div
          style={{
            fontSize: "0.9rem",
            marginBottom: "1rem",
            color: location ? "green" : "red",
          }}
        >
          {location
            ? `📍 Location selected: [${location[0].toFixed(
                4
              )}, ${location[1].toFixed(4)}]`
            : "❗ Click on the map to select location"}
        </div>

        {isEditable && (
          <button
            onClick={handleSubmit}
            style={{ padding: "0.5rem 1rem" }}
            disabled={createStatus === "loading"}
          >
            {createStatus === "loading" ? "Submitting..." : "Submit"}
          </button>
        )}
      </div>

      <div style={{ flexGrow: 1, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            zIndex: 10,
            backgroundColor: "#fff",
            padding: "0.5rem 1rem",
            borderRadius: "4px",
            boxShadow: "0 0 5px rgba(0,0,0,0.2)",
          }}
        >
          Click on the map to mark the location.
        </div>
        <div ref={mapRef} style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  );
};

export default NewApplicationForm;
