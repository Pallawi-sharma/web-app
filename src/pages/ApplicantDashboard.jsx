import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchApplications } from '../store/applicationsSlice';
import ApplicationList from '../components/ApplicationList';
import ApplicationMap from '../components/ApplicationMap';

const ApplicantDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const applications = useSelector((state) => state.applications.list);
  
  const status = useSelector((state) => state.applications.status);
  const error = useSelector((state) => state.applications.error);

  const [highlightedId, setHighlightedId] = useState(null);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchApplications());
    }
  }, [dispatch, status]);

  const handleItemClick = useCallback((id) => {
    navigate(`/applicant/${id}/view`);
  }, [navigate]);

  const handleHighlight = useCallback((id) => {
    setHighlightedId(id);
  }, []);

  return (
    <div className="dashboard-container">
      <div className="left-panel">
        <div className="header">
          <h2>Your Applications</h2>
          <button onClick={() => navigate('/applicant/new', { state: { applicationToEdit: null } })}>+ Add New Application</button>
        </div>
        {status === 'loading' && <p>Loading applications...</p>}
        {status === 'failed' && <p>Error: {error}</p>}
        {status === 'succeeded' && applications.length === 0 && <p>No applications found!!</p>}

        <ApplicationList
          applications={applications}
          highlightedId={highlightedId}
          setHighlightedId={handleHighlight}
          onClick={handleItemClick}
        />
      </div>

      <div className="right-panel">
        <ApplicationMap
          applications={applications}
          highlightedId={highlightedId}
          setHighlightedId={handleHighlight}
        />
      </div>
    </div>
  );
};

export default ApplicantDashboard;



