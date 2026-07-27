import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MainLayout from "./layouts/MainLayout";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AuthLayout from "./layouts/AuthLayout";
import Feed from "./pages/Feed";
import ProtectedRoute from "../routes/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import Profile from "./pages/Profile/Profile.jsx";
import UnderMaintenance from "./components/UnderMaintenance";
import { Toaster } from "react-hot-toast";
import PostJob from "./pages/PostJob/PostJob";
import MyPostedJobs from "./pages/MyPostedJobs/MyPostedJobs";
import UpdatedJobDetails from "./pages/UpdateJobDetails/UpdateJobDetails";
import JobFeed from "./pages/JobFeed/JobFeed";
import EditProfile from "./pages/EditProfile";
import JobDetailsWrapper from "./wrapper/JobDetailsWrapper.jsx";
import SubmitProposal from "./pages/SubmitProposal/SubmitProposal.jsx";
import SubmitProposalWrapper from "./wrapper/SubmitProposalWrapper.jsx";
import MyProposals from "./pages/MyProposals/MyProposals.jsx";
import ViewProposals from "./pages/ViewProposals/ViewProposals.jsx";
import JobProposalList from "./pages/JobProposalList/JobProposalList.jsx";
import ProposalDetails from "./pages/ProposalDetails/ProposalDetails.jsx";
import ActiveJobs from "./pages/ActiveJobs/ActiveJobs.jsx";
import SubmitWork from "./pages/SubmitWork/SubmitWork.jsx";
import SubmittedWork from "./pages/SubmittedWork/SubmittedWork.jsx";
import SubmitPayment from "./pages/SubmitPayment/SubmitPayment.jsx";
import PaymentVerification from "./pages/PaymentVerification/PaymentVerification.jsx";
import JobHistory from "./pages/JobHistory/JobHistory.jsx";
import CompletedJob from "./pages/CompletedJob/CompletedJob.jsx";
import Features from "./pages/Features/Features.jsx";
import Pricing from "./pages/Pricing/Pricing.jsx";
import HowItWorks from "./pages/HowItWorks/HowItWorks.jsx";
function App() {
  return (
    <>
      {/* <Route path="/login" element={<Login />} /> */}
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/my-jobs" element={<MyPostedJobs />} />
          <Route path="/jobs" element={<MyPostedJobs />} />
          <Route path="/feed" element={<JobFeed />} />
          <Route path="/jobs/update/:id" element={<UpdatedJobDetails />} />
          <Route path="/proposals" element={<UnderMaintenance />} />
          <Route path="/browse-jobs" element={<UnderMaintenance />} />
          <Route path="/active-jobs" element={<ActiveJobs />} />
          <Route path="/admin/stats" element={<UnderMaintenance />} />
          <Route path="/admin/users" element={<UnderMaintenance />} />
          <Route path="/admin/reports" element={<UnderMaintenance />} />
          <Route path="/admin/settings" element={<UnderMaintenance />} />
          <Route path="/job-history" element={<JobHistory />} />
          <Route path="/submitted-work/:id" element={<SubmittedWork />} />
          <Route path="/submit-payment/:id" element={<SubmitPayment />} />
          <Route path="/completed-job/:id" element={<CompletedJob />} />
          <Route
            path="/payment-verification/:id"
            element={<PaymentVerification />}
          />
          <Route path="/jobs/job-details/:id" element={<JobDetailsWrapper />} />
          <Route
            path="/jobs/submit-proposal/:id"
            element={<SubmitProposalWrapper />}
          />
          <Route path="/my-proposals" element={<MyProposals />} />
          <Route path="/my-job-proposals" element={<ViewProposals />} />
          <Route
            path="/my-job-proposals/:jobId"
            element={<JobProposalList />}
          />
          <Route
            path="/my-job-proposals/proposals/:proposalId"
            element={<ProposalDetails />}
          />
          <Route path="/submit-work/:id" element={<SubmitWork />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/profile" element={<Profile />} />
          <Route path="/edit/profile" element={<EditProfile />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
