import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <h1>Location-Based Application Portal</h1>
      <p>Submit and review spatial applications easily.</p>
      <div className="button-group">
        <button onClick={() => navigate('/applicant/dashboard')}>Applicant</button>
        <button onClick={() => navigate('/reviewer/dashboard')}>Reviewer</button>
      </div>
    </div>
  );
};

export default LandingPage;
