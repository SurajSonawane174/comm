import React, { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  Camera, 
  Upload, 
  RefreshCcw, 
  CheckCircle2,
  ScanFace
} from "lucide-react";

export default function FaceScanner() {
  const navigate = useNavigate();
  const { eventId } = useParams();
  
  // States for handling the camera and photo processing
  const [imageSrc, setImageSrc] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  
  // Refs for camera interaction
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const [cameraActive, setCameraActive] = useState(false);

  // --- HANDLERS ---
  
  // Start the live camera stream
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "user" } // Forces front camera on mobile
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
      setImageSrc(null);
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Unable to access camera. Please upload a photo instead.");
    }
  };

  // Stop the live camera stream
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
    }
    setCameraActive(false);
  };

  // Capture a frame from the live video
  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg");
      setImageSrc(dataUrl);
      stopCamera();
    }
  }, []);

  // Handle traditional file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageSrc(reader.result);
        stopCamera();
      };
      reader.readAsDataURL(file);
    }
  };

  // Simulate sending image to backend API for facial recognition
  const processImage = () => {
    setIsScanning(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
      
      // Auto-redirect to their personalized results after success
      setTimeout(() => {
        navigate(`/event/${eventId}/my-gallery`);
      }, 1500);
    }, 3000);
  };

  const resetScanner = () => {
    setImageSrc(null);
    setScanComplete(false);
    setIsScanning(false);
  };

  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden flex flex-col">
      
      {/* Top Navigation Bar */}
      <div className="w-full p-6 flex justify-between items-center relative z-20">
        <button 
          onClick={() => {
            stopCamera();
            navigate(-1);
          }} 
          className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <span className="font-['Syncopate'] text-[0.7rem] tracking-[2px] uppercase text-white/70">
          Find My Photos
        </span>
        <div className="w-11"></div> {/* Spacer for center alignment */}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12 w-full max-w-lg mx-auto relative z-10">
        
        <AnimatePresence mode="wait">
          
          {/* STEP 1: Capture or Upload Phase */}
          {!imageSrc && !cameraActive && (
            <motion.div 
              key="step-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                <ScanFace className="w-10 h-10 text-white/80" />
              </div>
              <h2 className="font-['Syncopate'] text-xl tracking-[1px] mb-3">Selfie Search</h2>
              <p className="text-white/50 text-sm mb-10 px-4">
                Take a quick selfie or upload a clear photo of your face to instantly find all your photos from this event.
              </p>

              <button 
                onClick={startCamera}
                className="w-full bg-white text-black py-4 rounded-xl font-['Syncopate'] text-[0.8rem] tracking-[1px] uppercase flex items-center justify-center gap-3 mb-4 hover:scale-[0.98] transition-transform"
              >
                <Camera className="w-5 h-5" /> Open Camera
              </button>

              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full bg-transparent border border-white/20 text-white py-4 rounded-xl font-['Syncopate'] text-[0.8rem] tracking-[1px] uppercase flex items-center justify-center gap-3 hover:bg-white/5 transition-colors"
              >
                <Upload className="w-5 h-5 text-white/70" /> Upload from Gallery
              </button>
              
              <input 
                type="file" 
                accept="image/*" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                className="hidden" 
              />
            </motion.div>
          )}

          {/* STEP 2: Live Camera View */}
          {cameraActive && (
            <motion.div 
              key="step-camera"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full flex flex-col items-center"
            >
              <div className="relative w-full aspect-[3/4] max-w-sm rounded-2xl overflow-hidden bg-black border border-white/20 mb-8 shadow-2xl">
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  className="w-full h-full object-cover transform -scale-x-100" // Mirrors the front camera
                />
                
                {/* Facial alignment guide overlay */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                   <div className="w-48 h-64 border-2 border-dashed border-white/50 rounded-[40px]"></div>
                </div>
              </div>

              <div className="flex gap-4 w-full max-w-sm">
                <button 
                  onClick={stopCamera}
                  className="flex-1 bg-white/10 py-4 rounded-xl font-['Syncopate'] text-[0.7rem] tracking-[1px] uppercase"
                >
                  Cancel
                </button>
                <button 
                  onClick={capturePhoto}
                  className="flex-1 bg-white text-black py-4 rounded-xl font-['Syncopate'] text-[0.7rem] tracking-[1px] uppercase"
                >
                  Capture
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Image Review & Scanning Process */}
          {imageSrc && !cameraActive && (
            <motion.div 
              key="step-review"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full flex flex-col items-center"
            >
              <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-white/20 mb-8 shadow-2xl">
                <img 
                  src={imageSrc} 
                  alt="Captured Selfie" 
                  className="w-full h-full object-cover transform -scale-x-100" 
                />
                
                {/* Scanning Animation Overlay */}
                {isScanning && (
                  <motion.div 
                    initial={{ top: "-10%" }}
                    animate={{ top: "110%" }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute left-0 right-0 h-1 bg-[#d4af37] shadow-[0_0_15px_#d4af37] z-10"
                  />
                )}
                
                {/* Success Overlay */}
                <AnimatePresence>
                  {scanComplete && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20"
                    >
                      <CheckCircle2 className="w-16 h-16 text-green-400" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Invisible canvas used for capturing the video frame */}
              <canvas ref={canvasRef} className="hidden" />

              {!isScanning && !scanComplete ? (
                <div className="w-full flex flex-col gap-3">
                  <button 
                    onClick={processImage}
                    className="w-full bg-white text-black py-4 rounded-xl font-['Syncopate'] text-[0.8rem] tracking-[1px] uppercase flex justify-center items-center gap-2"
                  >
                    <ScanFace className="w-5 h-5" /> Find My Photos
                  </button>
                  <button 
                    onClick={resetScanner}
                    className="w-full bg-transparent border border-white/20 text-white py-4 rounded-xl font-['Syncopate'] text-[0.8rem] tracking-[1px] uppercase flex justify-center items-center gap-2"
                  >
                    <RefreshCcw className="w-4 h-4 text-white/70" /> Retake Photo
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <h3 className="font-['Syncopate'] text-lg tracking-[1px] mb-2">
                    {scanComplete ? "Match Found!" : "Analyzing Face..."}
                  </h3>
                  <p className="text-white/50 text-sm">
                    {scanComplete ? "Redirecting to your gallery..." : "Searching the event album"}
                  </p>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}