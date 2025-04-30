export default function CircularProgressBar({
    currentStep,
    totalSteps,
    size = 120,
    strokeWidth = 10,
    color = '#f97316',
  }) {
    const percentage = Math.min((currentStep / totalSteps) * 100, 100);
  
    return (
      <div
        className="flex  justify-between  border-b-0  mb-4"
        style={{
          margin: '2px',
          borderBottom: '0px solid #f0ad4e',
        }}
      >
        <div></div>
        <div className="text-center absolute right-0 p-5">
          <div
            className=" rounded-full flex items-center justify-center"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              background: `conic-gradient(${color} ${percentage * 3.6}deg, #eee 0deg)`,
            }}
          >
            <div
              className=" bg-white rounded-full flex items-center justify-center text-[#C1442E] font-bold"
              style={{
                width: `${size - strokeWidth * 2}px`,
                height: `${size - strokeWidth * 2}px`,
              }}
            >
              {Math.round(percentage)}%
            </div>
          </div>
          <div className="text-xs font-bold text-[#C1442E] mt-1">COMPLETED</div>
        </div>
      </div>
    );
  }
  