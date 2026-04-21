import { useNavigate } from 'react-router-dom';
import { useJourney } from '../context/JourneyContext';
import JourneyStep from '../components/JourneyStep';
import Button from '../components/Button';
import { FaArrowLeft, FaClock, FaUsers, FaMapMarkerAlt, FaExclamationCircle } from 'react-icons/fa';
import { getCrowdLevelColor } from '../data/dummyData';

/**
 * Route Details Page - Step-by-step journey breakdown
 */
const RouteDetails = () => {
  const navigate = useNavigate();
  const { selectedRoute, source, destination } = useJourney();

  if (!selectedRoute) {
    navigate('/routes');
    return null;
  }

  const handleReportCrowd = () => {
    navigate('/crowd-input');
  };

  const handleBack = () => {
    navigate('/routes');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 px-4 py-8 pb-24 md:pb-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-4 transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Routes</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedRoute.name}</h1>
        </div>

        {/* Route Summary Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
                <FaClock className="text-primary-600" />
              </div>
              <p className="text-sm text-gray-500">Estimated Time</p>
              <p className="text-xl font-bold text-gray-900">{selectedRoute.estimatedTime}</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
                <FaMapMarkerAlt className="text-primary-600" />
              </div>
              <p className="text-sm text-gray-500">Distance</p>
              <p className="text-xl font-bold text-gray-900">{selectedRoute.distance}</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
                <FaClock className="text-primary-600" />
              </div>
              <p className="text-sm text-gray-500">Arrival Time</p>
              <p className="text-xl font-bold text-gray-900">{selectedRoute.arrivalTime}</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <FaUsers />
              </div>
              <p className="text-sm text-gray-500">Crowd Level</p>
              <div className={`
                inline-block px-4 py-2 rounded-full text-sm font-bold capitalize text-white
                ${getCrowdLevelColor(selectedRoute.crowdLevel)}
              `}>
                {selectedRoute.crowdLevel}
              </div>
            </div>
          </div>

          {/* Journey Path */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-semibold text-gray-900">{source}</span>
              </div>
              <div className="flex-1 mx-4 border-t-2 border-dashed border-gray-300"></div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="font-semibold text-gray-900">{destination}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Journey Steps */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Journey Steps</h2>
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            {selectedRoute.steps.map((step, index) => (
              <JourneyStep key={step.id} step={step} />
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button
            onClick={handleReportCrowd}
            variant="primary"
            size="lg"
            className="w-full flex items-center justify-center gap-2"
          >
            <FaExclamationCircle />
            Report Crowd Level
          </Button>

          <Button
            onClick={() => navigate('/home')}
            variant="secondary"
            size="md"
            className="w-full"
          >
            Plan Another Journey
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RouteDetails;
