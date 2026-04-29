import { Video, VideoOff } from 'lucide-react';

interface WebcamPreviewProps {
  cameraOn: boolean;
}

export function WebcamPreview({ cameraOn }: WebcamPreviewProps) {
  return (
    <div className="w-full max-w-4xl aspect-video bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-gray-700 relative">
      {cameraOn ? (
        <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
          {/* Simulated webcam feed */}
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-white text-4xl">
              나
            </div>
            <p className="text-gray-400">웹캠 미리보기</p>
          </div>

          {/* Camera ON indicator */}
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-green-500/90 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            <span className="text-white text-sm">카메라 ON</span>
          </div>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gray-800">
          <VideoOff className="w-16 h-16 text-gray-600 mb-4" />
          <p className="text-gray-400 text-lg mb-2">카메라가 꺼져 있습니다</p>
          <p className="text-gray-500 text-sm">
            오른쪽 패널에서 카메라를 켜주세요
          </p>

          {/* Camera OFF indicator */}
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500/90 px-3 py-1.5 rounded-full">
            <VideoOff className="w-4 h-4 text-white" />
            <span className="text-white text-sm">카메라 OFF</span>
          </div>
        </div>
      )}
    </div>
  );
}
