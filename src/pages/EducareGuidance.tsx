
const EducareGuidance = () => {
    const partOf = localStorage.getItem('partOf');
    const isGuidanceUser = partOf === 'educareguidance';

    if (!isGuidanceUser) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-red-600 font-semibold">Not authorized</div>
        </div>
      );
    }
  return (
    <div>EducareGuidance</div>
  )
}

export default EducareGuidance