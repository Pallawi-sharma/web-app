import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import {
  updateApplication,
  fetchApplications,
} from "../store/applicationsSlice";
import ApplicationMap from "../components/ApplicationMap";

const ReviewApplicationView = () => {
  const { id } = useParams();
  const idNum = parseInt(id);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [highlightedId, setHighlightedId] = useState(null);
  const applications = useSelector((state) => state.applications.list);
  const updateStatus = useSelector((state) => state.applications.updateStatus);

  const application = applications.find((app) => app.id === idNum);
  const [comment, setComment] = useState(application?.reviewercomment || "");

  useEffect(() => {
    if (applications.length === 0 || updateStatus === "succeeded") {
      dispatch(fetchApplications());
    }
  }, [dispatch, applications.length, updateStatus]);

  const handleAction = (status) => {
    if (!application) return;

    dispatch(
      updateApplication({
        id: application.id,
        data: {
          status,
          reviewercomment: comment,
          updated_at: new Date().toISOString(),
        },
      })
    )
      .unwrap()
      .then(() => {
        Swal.fire({
          title: "Application status updated successfully!",
          icon: "success",
        });
        navigate("/reviewer/dashboard");
      })
      .catch((err) => {
        console.error("Update failed", err);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Error updating application.",
        });
      });
  };

  if (!application) return <div>Loading application...</div>;

  const isReadOnly = application.status === "Approved" || application.status === "Rejected" || application.status === "Resubmit";

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ width: "35%", padding: "2rem", backgroundColor: "#fff" }}>
        <h2>Title: {application.title}</h2>
        <p>
          <strong>Applicant Name:</strong> {application.name}
        </p>
        <p>
          <strong>Description:</strong>
          <br /> {application.description}
        </p>
        <p>
          <strong>Status:</strong> {application.status}
        </p>

        <label>
          Reviewer Comment:
          <textarea
            rows="4"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            readOnly={isReadOnly}
            style={{
              width: "100%",
              margin: "1rem 0",
              backgroundColor: isReadOnly ? "#f5f5f5" : "white",
              border: isReadOnly ? "1px solid #ccc" : "1px solid #888",
            }}
          />
        </label>

        {!isReadOnly && (
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              onClick={() => handleAction("Approved")}
              style={{
                backgroundColor: "green",
                color: "#fff",
                padding: "0.5rem 1rem",
              }}
            >
              Approve
            </button>
            <button
              onClick={() => handleAction("Rejected")}
              style={{
                backgroundColor: "red",
                color: "#fff",
                padding: "0.5rem 1rem",
              }}
            >
              Reject
            </button>
            <button
              onClick={() => handleAction("Resubmit")}
              style={{
                backgroundColor: "#f0ad4e",
                color: "#fff",
                padding: "0.5rem 1rem",
              }}
            >
              Send Back
            </button>
          </div>
        )}
        <button
        onClick={() => navigate(-1)}
        style={{
          marginTop: "2rem",
          padding: "0.5rem 1rem",
          backgroundColor: "#555",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
        }}
      >
        ← Back
      </button>
      </div>

      <div style={{ flexGrow: 1 }}>
        <ApplicationMap
          applications={[application]}
          highlightedId={highlightedId}
          setHighlightedId={setHighlightedId}
        />
      </div>
    </div>
  );
};

export default ReviewApplicationView;
