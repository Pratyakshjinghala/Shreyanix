const EnquiryList = ({ enquiries, loading, onSelect }) => {
  if (loading) {
    return <p className="text-gray-400">Loading enquiries…</p>;
  }

  if (!enquiries.length) {
    return <p className="text-gray-400">No enquiries found</p>;
  }

  return (
    <div className="space-y-3">
      {enquiries.map((item) => (
        <div
          key={item._id}
          onClick={() => onSelect(item._id)}
          className="
            cursor-pointer
            bg-[#121212]
            border border-[#2A2A2A]
            rounded-xl
            p-5
            hover:border-[#FF8F00]
            transition
          "
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="font-medium text-white">
                {item.name}
              </p>
              <p className="text-sm text-gray-400">
                {item.subject}
              </p>
            </div>

            <p className="text-xs text-gray-500">
              {new Date(item.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EnquiryList;
