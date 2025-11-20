import React, { useState } from 'react';
import Webcam from 'react-webcam';
import { Camera, RefreshCw } from 'lucide-react';

interface WebcamCaptureProps {
  onPhotoCapture: (photoUrl: string) => void;
}

const WebcamCapture: React.FC<WebcamCaptureProps> = ({ onPhotoCapture }) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const webcamRef = React.useRef<Webcam>(null);

  const videoConstraints = {
    width: 320,
    height: 240,
    facingMode: "user"
  };

  const capture = React.useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        onPhotoCapture(imageSrc);
        setIsCapturing(false);
      }
    }
  }, [webcamRef, onPhotoCapture]);

  if (!isCapturing) {
    return (
      <button
        onClick={() => setIsCapturing(true)}
        className="flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        <Camera className="w-5 h-5 mr-2" />
        Take Photo
      </button>
    );
  }

  return (
    <div className="space-y-4">
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        videoConstraints={videoConstraints}
        className="rounded-lg"
      />
      <div className="flex space-x-2">
        <button
          onClick={capture}
          className="flex-1 flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <Camera className="w-5 h-5 mr-2" />
          Capture
        </button>
        <button
          onClick={() => setIsCapturing(false)}
          className="flex-1 flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-gray-600 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          Cancel
        </button>
      </div>
    </div>
  );
};

export default WebcamCapture;