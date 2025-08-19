import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchApplications } from "../store/applicationsSlice";
import ApplicationMap from "../components/ApplicationMap";
import NewApplicationForm from "./NewApplicationForm";

const statusColors = {
  Submitted: "#2196f3",
  Approved: "#4caf50",
  Rejected: "#f44336",
  Resubmit: "#ff9800",
};

const ApplicationDetailView = () => {
  const { id } = useParams();
  const idNum = parseInt(id);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const applications = useSelector((state) => state.applications.list);
  const status = useSelector((state) => state.applications.status);

  useEffect(() => {
    if (applications.length === 0 || status === "idle") {
      dispatch(fetchApplications());
    }
  }, [status, dispatch]);

  const application = applications.find((app) => app.id === idNum);

  if (!application) return <p>Loading...</p>;

  if (application.status === "Resubmit") {
    return (
      <NewApplicationForm
        initialData={application}
        reviewerComment={application.reviewercomment}
        isEditable={true}
      />
    );
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ width: "35%", padding: "2rem", backgroundColor: "#fff",  position: "relative" }}>
        <h2>Title: {application.title}</h2>
        <p>
          <strong>Applicant Name:</strong> {application.name}
        </p>
        <p>
          <strong>Description:</strong>
          <br /> {application.description}
        </p>
        <p>
          <strong>Reviewer Comment:</strong>
          <br /> {application.reviewercomment}
        </p>
        <div
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            padding: "0.4rem 1rem",
            backgroundColor: statusColors[application.status] || "#999",
            color: "#fff",
            borderRadius: "4px",
            fontWeight: "bold",
          }}
        >
          {application.status}
        </div>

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
        <ApplicationMap applications={[application]} />
      </div>
    </div>
  );
};

export default ApplicationDetailView;
