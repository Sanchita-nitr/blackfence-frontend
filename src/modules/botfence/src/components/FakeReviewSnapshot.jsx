const FakeReviewsSnapshot = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Fake Reviews & Ads Snapshot</h3>
      <div className="space-y-3 text-sm">
        <div>
          <p className="font-medium">Fake Reviews</p>
          <p className="text-2xl font-bold text-red-600">245</p>
          <p className="text-xs text-green-600">+13.0% Last Week</p>
        </div>
        <div>
          <p className="font-medium">Fake Google Domains</p>
          <p className="text-2xl font-bold text-orange-600">11.3K</p>
        </div>
      </div>
    </div>
  );
};

export default FakeReviewsSnapshot;