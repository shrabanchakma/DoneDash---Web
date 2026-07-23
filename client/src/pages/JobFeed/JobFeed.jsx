import React, { useEffect, useState, useCallback } from "react";
import api from "../../api/axios";
import JobFeedSidebar from "./JobFeedSidebar";
import JobCard from "../../components/JobFeed/JobCard";
import SortDropdown from "../../components/JobFeed/SortDropdown";

const JobFeed = () => {
  const [jobs, setJobs] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    categories: [],
    minBudget: "",
    maxBudget: "",
  });
  const [sort, setSort] = useState("newest");

  const fetchJobs = useCallback(
    async (isReset = false) => {
      try {
        setLoading(true);

        const currentPage = isReset ? 1 : Math.floor(jobs.length / 4) + 1;

        const res = await api.get("/jobs", {
          params: {
            page: currentPage,
            limit: 4,
            categories: filters.categories.join(","),
            minBudget: filters.minBudget,
            maxBudget: filters.maxBudget,
            sort,
          },
        });

        const newJobs = res.data.jobs || [];

        if (isReset) {
          setJobs(newJobs);
          setHasMore(newJobs.length === 4);
        } else {
          setJobs((prev) => [...prev, ...newJobs]);
          if (newJobs.length < 4) setHasMore(false);
        }
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
      } finally {
        setLoading(false);
      }
    },
    [filters, sort, jobs.length],
  );

  // Fetch when the component mounts or when 'sort' changes
  useEffect(() => {
    fetchJobs(true);
  }, [sort]); // Safe dependency array now!

  const applyFilters = () => {
    if (filters.minBudget || filters.maxBudget) {
      setSort("budget_low");
    }
    fetchJobs(true);
  };

  return (
    <div className="bg-gradient-to-b from-[#348293]/10 via-white to-white px-6 py-10 min-h-screen">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10">
        <JobFeedSidebar
          filters={filters}
          setFilters={setFilters}
          applyFilters={applyFilters}
        />

        <div className="lg:col-span-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                Recommended Jobs
              </h1>
              <p className="text-gray-500 mt-2 font-medium">
                Premium opportunities curated for the campus community.
              </p>
            </div>

            <SortDropdown sort={sort} setSort={setSort} />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>

          {jobs.length === 0 && !loading && (
            <div className="text-center py-20 text-gray-400 font-medium bg-white rounded-[2rem] border border-gray-50">
              No jobs found matching your current filters.
            </div>
          )}

          {hasMore && (
            <div className="flex justify-center mt-16">
              <button
                onClick={() => fetchJobs(false)}
                disabled={loading}
                className="px-10 py-4 rounded-2xl bg-white border-2 border-gray-100 font-bold text-gray-700 hover:border-[#348293] hover:text-[#348293] active:scale-95 transition-all shadow-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                {loading ? "Loading..." : "Explore More Jobs"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobFeed;
