

const EducareAcademy = () => {
  
  const partOf = localStorage.getItem('partOf');
  const isAcademyUser = partOf === 'educareintegratedacademy';
   
  if (!isAcademyUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-600 font-semibold">Not authorized</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Educare Academy Dashboard</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Welcome to the Academy portal</p>
      </div>
    </div>
  );
};

export default EducareAcademy;
