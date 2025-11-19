

const AttendanceCard = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-orange-200 to-green-100 p-4">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-[360px] text-center border border-gray-100">
        {/* Title */}
        <h2 className="text-2xl font-bold text-green-700 mb-2">
          Mark Today’s Attendance
        </h2>

        {/* Subtitle */}
        <p className="text-orange-600 font-medium mb-6">
          Place Your Thumb On The Scanner <br />
          To Confirm Your Presence
        </p>

        {/* Scanner Icon */}
        <div className="flex justify-center mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="gray"
            className="w-24 h-24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.75 9.75h4.5m-4.5 4.5h.008v.008H9.75v-.008zM12 3.75c-4.556 0-8.25 3.694-8.25 8.25S7.444 20.25 12 20.25 20.25 16.556 20.25 12 16.556 3.75 12 3.75z"
            />
          </svg>
        </div>

        {/* Scanning Message */}
        <p className="text-orange-500 text-sm italic">
          Scanning Facial Details...
        </p>
      </div>
    </div>
  );
};

export default AttendanceCard;
