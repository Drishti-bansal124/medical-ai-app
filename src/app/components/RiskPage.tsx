import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, XCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Progress } from '@/app/components/ui/progress';
import { predictRisk } from '@/services/api';

interface RiskPageProps {
  onNavigate: (page: string) => void;
  uploadedImage: string | null;
  onRiskDetected: (risk: string, confidence: number) => void;
  onSubtypeDetected: (subtype: string, confidence: number) => void;
}

type RiskLevel = 'Normal' | 'Premalignant' | 'Malignant' | 'High' | 'Low';
// Note: Backend returns "High" or "Low" for risk. High -> Malignant/Premalignant? 
// Actually backend returns "High" or "Low". 
// The frontend expects 'Normal' | 'Premalignant' | 'Malignant'.
// We need to map Backend "Low" -> "Normal", "High" -> "Malignant" (or based on subtype?)
// Let's stick to what the backend returns for now or map it.
// Backend: risk = "High" if > 0.5 else "Low".
// Let's map "Low" -> "Normal", "High" -> "Malignant" for safety, or update the type.

export function RiskPage({
  onNavigate,
  uploadedImage,
  uploadedFileName = 'image.jpg',
  onRiskDetected,
  onSubtypeDetected
}: RiskPageProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [progress, setProgress] = useState(0);
  const [riskResult, setRiskResult] = useState<RiskLevel | null>(null);
  const [confidence, setConfidence] = useState(0);

  useEffect(() => {
    let mounted = true;

    const analyzeImage = async () => {
      if (!uploadedImage) return;

      try {
        // Start progress bar simulation (purely visual while waiting)
        const progressInterval = setInterval(() => {
          setProgress(prev => {
            if (prev >= 90) return 90; // Hold at 90 until done
            return prev + 5;
          });
        }, 200);

        const data = await predictRisk(uploadedImage, uploadedFileName);

        if (mounted) {
          clearInterval(progressInterval);
          setProgress(100);

          // Map backend response to UI types
          // Backend returns "risk": "High" | "Low"
          let uiRisk: RiskLevel = 'Normal';
          if (data.risk === 'High') {
            uiRisk = 'Malignant'; // Simplification
          } else {
            uiRisk = 'Normal';
          }

          // If the model provides a specific subtype that implies premalignant vs malignant, we could refine this.
          // For now, let's trust the "risk" field or the "subtype".

          setRiskResult(uiRisk);
          setConfidence(Math.round(data.confidence * 100)); /// Backend might return 0-1 or 0-100?
          // Backend: "confidence": float(np.max(subtype_probs)) which is 0-1.

          onRiskDetected(uiRisk, Math.round(data.confidence * 100));
          onSubtypeDetected(data.subtype, Math.round(data.confidence * 100));

          setTimeout(() => {
            if (mounted) setIsAnalyzing(false);
          }, 500);
        }
      } catch (error) {
        console.error("Analysis failed", error);
        // Handle error state TODO
        if (mounted) setIsAnalyzing(false);
      }
    };

    analyzeImage();

    return () => {
      mounted = false;
    };
  }, [uploadedImage, onRiskDetected, onSubtypeDetected]);

  const getRiskConfig = (risk: RiskLevel) => {
    switch (risk) {
      case 'Normal':
        return {
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          icon: CheckCircle,
          message: 'No significant abnormalities detected'
        };
      case 'Premalignant':
        return {
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          icon: AlertCircle,
          message: 'Premalignant lesion detected - recommend further evaluation'
        };
      case 'Malignant':
        return {
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          icon: XCircle,
          message: 'Malignant lesion detected - immediate medical consultation required'
        };
    }
  };

  const handleContinue = () => {
    if (riskResult !== 'Normal') {
      onNavigate('subtype');
    } else {
      onNavigate('summary');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#023e8a] mb-4">
              Risk Assessment
            </h1>
            <p className="text-gray-600 text-lg">
              AI is analyzing the uploaded image for cancer risk
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6">
              <h3 className="font-semibold text-[#023e8a] mb-4">Uploaded Image</h3>
              {uploadedImage && (
                <img
                  src={uploadedImage}
                  alt="Uploaded lesion"
                  className="w-full h-64 object-contain bg-gray-100 rounded-lg"
                />
              )}
            </Card>

            <Card className="p-6">
              {isAnalyzing ? (
                <div>
                  <h3 className="font-semibold text-[#023e8a] mb-6">Analyzing...</h3>

                  <motion.div
                    className="w-32 h-32 mx-auto mb-6"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="w-full h-full border-8 border-[#caf0f8] border-t-[#0077b6] rounded-full" />
                  </motion.div>

                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Processing image...</span>
                      <span>{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />

                    <motion.div
                      className="text-sm text-gray-600 space-y-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <p className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#00a8cc] rounded-full animate-pulse" />
                        Preprocessing image...
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#00a8cc] rounded-full animate-pulse" />
                        Running AI models...
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#00a8cc] rounded-full animate-pulse" />
                        Calculating risk level...
                      </p>
                    </motion.div>
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="font-semibold text-[#023e8a] mb-6">Analysis Complete</h3>

                  {riskResult && (
                    <>
                      <div className={`${getRiskConfig(riskResult).bgColor} ${getRiskConfig(riskResult).borderColor} border-2 rounded-xl p-6 mb-6`}>
                        <div className="flex items-center gap-4 mb-4">
                          {(() => {
                            const Icon = getRiskConfig(riskResult).icon;
                            return <Icon className={`w-12 h-12 ${getRiskConfig(riskResult).color}`} />;
                          })()}
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Risk Status</p>
                            <h2 className={`text-3xl font-bold ${getRiskConfig(riskResult).color}`}>
                              {riskResult}
                            </h2>
                          </div>
                        </div>
                        <p className={`text-sm ${getRiskConfig(riskResult).color}`}>
                          {getRiskConfig(riskResult).message}
                        </p>
                      </div>

                      <div className="mb-6">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-medium text-gray-700">Confidence Level</span>
                          <span className="font-bold text-[#0077b6]">{confidence}%</span>
                        </div>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 1, delay: 0.3 }}
                        >
                          <Progress
                            value={confidence}
                            className="h-4"
                          />
                        </motion.div>
                      </div>

                      <Button
                        onClick={handleContinue}
                        className="w-full bg-[#0077b6] hover:bg-[#023e8a] text-white py-6 text-lg"
                        size="lg"
                      >
                        {riskResult !== 'Normal' ? 'View Subtype Classification' : 'View Summary'}
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </>
                  )}
                </motion.div>
              )}
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
