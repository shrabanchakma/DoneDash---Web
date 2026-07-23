const EmptyState = () => {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-14 text-center mt-10">
      <h2 className="text-2xl font-bold">No Jobs Found</h2>

      <p className="text-gray-500 mt-2">You haven't posted any jobs yet.</p>
    </div>
  );
};

export default EmptyState;
