import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, 
  UploadCloud, 
  X, 
  CheckCircle2, 
  ImagePlus,
  Home
} from "lucide-react";

export default function GuestUpload() {
  const navigate = useNavigate();
  const { eventId } = useParams();
  
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const fileInputRef = useRef(null);

  // Handle file selection and generate preview URLs
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const newFiles = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9)
    }));

    setSelectedFiles(prev => [...prev, ...newFiles]);
  };

  // Remove a selected photo before uploading
  const removeFile = (idToRemove) => {
    setSelectedFiles(prev => prev.filter(file => file.id !== idToRemove));
  };

  // Simulate the upload process
  const simulateUpload = () => {
    if (selectedFiles.length === 0) return;
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsUploading(false);
            setUploadComplete(true);
          }, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 300);
  };

  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden flex flex-col">
      
      {/* Top Navigation */}
      <div className="w-full p-6 flex justify-between items-center relative z-20">
        <button 
          onClick={() => navigate(-1)} 
          disabled={isUploading}
          className={`p-3 rounded-full transition-colors ${isUploading ? 'opacity-50 cursor-not-allowed' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <span className="font-['Syncopate'] text-[0.7rem] tracking-[2px] uppercase text-white/70">
          Upload Candids
        </span>
        <div className="w-11"></div> {/* Spacer for alignment */}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col px-6 pb-24 w-full max-w-2xl mx-auto relative z-10">
        
        <AnimatePresence mode="wait">
          
          {/* STEP 1: Success Screen */}
          {uploadComplete ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center mt-10"
            >
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-12 h-12 text-white" />
              </div>
              <h2 className="font-['Syncopate'] text-xl tracking-[1px] mb-3">Upload Complete</h2>
              <p className="text-white/50 text-sm mb-10 px-4">
                Thank you for contributing to the memories! Your photos have been safely added to the couple's gallery.
              </p>
              
              <div className="flex flex-col w-full gap-4 max-w-sm">
                <button 
                  onClick={() => navigate(`/event/${eventId}/gallery`)}
                  className="w-full bg-white text-black py-4 rounded-xl font-['Syncopate'] text-[0.8rem] tracking-[1px] uppercase flex justify-center items-center"
                >
                  View Event Gallery
                </button>
                <button 
                  onClick={() => navigate(`/event/${eventId}`)}
                  className="w-full bg-transparent border border-white/20 text-white py-4 rounded-xl font-['Syncopate'] text-[0.8rem] tracking-[1px] uppercase flex justify-center items-center gap-2 hover:bg-white/5"
                >
                  <Home className="w-4 h-4" /> Back to Event Home
                </button>
              </div>
            </motion.div>
          ) : (
            
            /* STEP 2: Selection & Upload Interface */
            <motion.div 
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col"
            >
              <div className="text-center mt-4 mb-8">
                <h1 className="font-['Syncopate'] text-[1.5rem] tracking-[2px] mb-2">Share Memories</h1>
                <p className="text-white/50 text-xs uppercase tracking-[1px]">Select photos from your camera roll</p>
              </div>

              {/* Hidden File Input */}
              <input 
                type="file" 
                multiple 
                accept="image/*" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
              />

              {selectedFiles.length === 0 ? (
                /* Empty Dropzone State */
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 min-h-[40vh] border-2 border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-white/50 hover:bg-white/5 transition-all duration-300 group"
                >
                  <div className="bg-white/5 p-5 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                    <UploadCloud className="w-8 h-8 text-white/70" />
                  </div>
                  <span className="font-['Syncopate'] text-[0.8rem] tracking-[1px] uppercase text-white/90">
                    Tap to Select Photos
                  </span>
                </div>
              ) : (
                /* Selected Photos Preview Grid */
                <div className="w-full">
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {/* Add More Button */}
                    <div 
                      onClick={() => !isUploading && fileInputRef.current?.click()}
                      className={`aspect-square rounded-xl border border-white/20 flex flex-col items-center justify-center transition-colors ${isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-white/5'}`}
                    >
                      <ImagePlus className="w-6 h-6 text-white/70 mb-2" />
                      <span className="text-[0.6rem] font-['Syncopate'] tracking-[1px] uppercase">Add</span>
                    </div>

                    {/* Image Previews */}
                    {selectedFiles.map((file) => (
                      <div key={file.id} className="relative aspect-square rounded-xl overflow-hidden bg-white/5 border border-white/10 group">
                        <img 
                          src={file.preview} 
                          alt="preview" 
                          className={`w-full h-full object-cover ${isUploading ? 'opacity-50 grayscale-[50%]' : ''}`} 
                        />
                        {!isUploading && (
                          <button 
                            onClick={() => removeFile(file.id)}
                            className="absolute top-1 right-1 bg-black/70 p-1 rounded-full text-white/80 hover:text-white transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Bottom Upload Action Bar */}
      <AnimatePresence>
        {selectedFiles.length > 0 && !uploadComplete && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/90 to-transparent z-50 flex flex-col items-center"
          >
            <div className="w-full max-w-2xl">
              {isUploading ? (
                /* Upload Progress Bar */
                <div className="w-full bg-white/10 h-14 rounded-xl relative overflow-hidden flex items-center justify-center">
                  <motion.div 
                    className="absolute left-0 top-0 bottom-0 bg-white"
                    initial={{ width: "0%" }}
                    animate={{ width: `${uploadProgress}%` }}
                    transition={{ ease: "linear", duration: 0.2 }}
                  />
                  <span className="relative z-10 font-['Syncopate'] text-[0.8rem] tracking-[1px] font-bold mix-blend-difference text-white">
                    Uploading... {uploadProgress}%
                  </span>
                </div>
              ) : (
                /* Confirm Upload Button */
                <button 
                  onClick={simulateUpload}
                  className="w-full bg-white text-black h-14 rounded-xl font-['Syncopate'] text-[0.8rem] tracking-[1px] uppercase flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-[0.98] transition-transform"
                >
                  Upload {selectedFiles.length} {selectedFiles.length === 1 ? 'Photo' : 'Photos'}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}