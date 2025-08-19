import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
} from "react-router-dom";
import LandingPage from "./pages/LandingPage"
import ApplicantDashboard from "./pages/ApplicantDashboard";
import ReviewerDashboard from "./pages/ReviewerDashboard";
import NewApplicationForm from "./pages/NewApplicationForm";
import ReviewApplicationView from "./pages/ReviewApplicationView";
import ApplicationDetailView from "./pages/ApplicationDetailView";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Outlet />
      </>
    ),
    children: [
      {
        path: "",
        element: <LandingPage to="/" />,
      },
      {
        path: "/applicant/dashboard",
        element: <ApplicantDashboard />,
      },
      {
        path: "/applicant/:id/view",
        element: <ApplicationDetailView />,
      },
      {
        path: "/reviewer/dashboard",
        element: <ReviewerDashboard />,
      },
      {
        path: "/applicant/new",
        element: <NewApplicationForm />,
      },
      {
        path: "/reviewer/:id/review",
        element: <ReviewApplicationView />,
      },
     {
      path: "*", 
      element: <LandingPage to="/" />,
    },
     
    ],
  },
]);
function App() {
  return (
    <div>
      <RouterProvider router={appRouter} />
    </div>
  );
}

export default App;
