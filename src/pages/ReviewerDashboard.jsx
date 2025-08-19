import { useEffect, useState } from "react";
import ApplicationList from "../components/ApplicationList";
import ApplicationMap from "../components/ApplicationMap";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchApplications } from "../store/applicationsSlice";

const ReviewerDashboard = () => {
  const [highlightedId, setHighlightedId] = useState(null);
  const [filter, setFilter] = useState("To be Reviewed");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const applications = useSelector((state) => state.applications.list);

  const status = useSelector((state) => state.applications.status);
  const error = useSelector((state) => state.applications.error);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchApplications());
    }
  }, [dispatch, status]);

  const filteredApps = applications.filter((app) => {
    if (filter === "To be Reviewed") return app.status === "Submitted";
    return app.status === filter;
  });

  const handleItemClick = (id) => {
    navigate(`/reviewer/${id}/review`);
  };

  return (
    <div className="review-dashboard">
      <div className="left-panel">
        <h2>Review Applications</h2>

        <div className="tab-bar">
          {["To be Reviewed", "Approved", "Rejected", "Resubmit"].map((tab) => (
            <button
              key={tab}
              className={tab === filter ? "active" : ""}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {status === "loading" && <p>Loading applications...</p>}
        {status === "failed" && <p>Error: {error}</p>}
        {status === "succeeded" && applications.length === 0 && (
          <p>No applications found!!</p>
        )}

        <ApplicationList
          applications={filteredApps}
          highlightedId={highlightedId}
          setHighlightedId={setHighlightedId}
          onClick={handleItemClick}
        />
      </div>

      <div className="right-panel">
        <ApplicationMap
          applications={filteredApps}
          highlightedId={highlightedId}
          setHighlightedId={setHighlightedId}
        />
      </div>
    </div>
  );
};

export default ReviewerDashboard;
