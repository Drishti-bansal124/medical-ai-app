import { motion } from 'motion/react';
import { Download, Upload, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Separator } from '@/app/components/ui/separator';

interface SummaryPageProps {
  onNavigate: (page: string) => void;
  uploadedImage: string | null;
  riskLevel: string;
  riskConfidence: number;
  subtype: string | null;
  subtypeConfidence: number;
}

export function SummaryPage({
  onNavigate,
  uploadedImage,
  riskLevel,
  riskConfidence,
  subtype,
  subtypeConfidence
}: SummaryPageProps) {
  const getRiskIcon = () => {
    switch (riskLevel) {
      case 'Normal':
        return <CheckCircle className="w-8 h-8 text-green-600" />;
      case 'Premalignant':
        return <AlertCircle className="w-8 h-8 text-yellow-600" />;
      case 'Malignant':
        return <XCircle className="w-8 h-8 text-red-600" />;
      default:
        return null;
    }
  };

  const getRiskColor = () => {
    switch (riskLevel) {
      case 'Normal':
        return 'text-green-600';
      case 'Premalignant':
        return 'text-yellow-600';
      case 'Malignant':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const handleDownloadReport = () => {
    // In a real app, this would generate and download a PDF
    alert('PDF report generation would happen here. This is a demo interface.');
  };

  const handleNewUpload = () => {
    onNavigate('upload');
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
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-[#00a8cc] to-[#0077b6] rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            <h1 className="text-4xl font-bold text-[#023e8a] mb-4">
              Analysis Summary
            </h1>
            <p className="text-gray-600 text-lg">
              Complete report of your oral cancer screening
            </p>
          </div>

          <Card className="p-8 mb-6">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Uploaded Image */}
              <div>
                <h3 className="font-semibold text-[#023e8a] mb-4 flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Uploaded Image
                </h3>
                {uploadedImage && (
                  <motion.img
                    src={uploadedImage}
                    alt="Uploaded lesion"
                    className="w-full h-64 object-contain bg-gray-100 rounded-lg border-2 border-gray-200"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                )}
              </div>

              {/* Results Summary */}
              <div>
                <h3 className="font-semibold text-[#023e8a] mb-4">
                  Analysis Results
                </h3>
                
                {/* Risk Assessment */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-3 mb-3">
                    {getRiskIcon()}
                    <div>
                      <p className="text-sm text-gray-600">Risk Status</p>
                      <p className={`text-2xl font-bold ${getRiskColor()}`}>
                        {riskLevel}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Confidence:</span>
                    <span className="font-bold text-[#0077b6]">{riskConfidence}%</span>
                  </div>
                </div>

                {/* Subtype Classification */}
                {subtype && riskLevel !== 'Normal' && (
                  <div className="bg-gradient-to-br from-[#00a8cc] to-[#0077b6] rounded-lg p-4 text-white">
                    <p className="text-sm opacity-90 mb-1">Detected Subtype</p>
                    <p className="text-2xl font-bold mb-3">{subtype}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Confidence:</span>
                      <span className="font-bold text-xl">{subtypeConfidence}%</span>
                    </div>
                  </div>
                )}

                {riskLevel === 'Normal' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-sm text-green-800">
                      No subtype classification needed for normal tissue.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <Separator className="my-8" />

            {/* Recommendations */}
            <div>
              <h3 className="font-semibold text-[#023e8a] mb-4">
                Recommendations
              </h3>
              <div className="space-y-3">
                {riskLevel === 'Normal' && (
                  <motion.div
                    className="bg-green-50 border-l-4 border-green-500 p-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <p className="text-green-800">
                      ✓ No immediate action required. Continue routine oral health checkups.
                    </p>
                  </motion.div>
                )}
                {riskLevel === 'Premalignant' && (
                  <motion.div
                    className="bg-yellow-50 border-l-4 border-yellow-500 p-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <p className="text-yellow-800 font-semibold mb-2">
                      ⚠ Further evaluation recommended
                    </p>
                    <ul className="text-yellow-800 text-sm space-y-1 ml-4">
                      <li>• Schedule an appointment with an oral pathologist</li>
                      <li>• Consider biopsy for definitive diagnosis</li>
                      <li>• Monitor the lesion regularly</li>
                    </ul>
                  </motion.div>
                )}
                {riskLevel === 'Malignant' && (
                  <motion.div
                    className="bg-red-50 border-l-4 border-red-500 p-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <p className="text-red-800 font-semibold mb-2">
                      ⚠ Immediate medical consultation required
                    </p>
                    <ul className="text-red-800 text-sm space-y-1 ml-4">
                      <li>• Seek immediate consultation with an oncologist</li>
                      <li>• Comprehensive diagnostic workup recommended</li>
                      <li>• Early intervention improves treatment outcomes</li>
                    </ul>
                  </motion.div>
                )}
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="grid md:grid-cols-2 gap-4">
            <Button
              onClick={handleDownloadReport}
              className="bg-[#0077b6] hover:bg-[#023e8a] text-white py-6 text-lg"
              size="lg"
            >
              <Download className="mr-2 w-5 h-5" />
              Download PDF Report
            </Button>
            <Button
              onClick={handleNewUpload}
              variant="outline"
              className="border-2 border-[#0077b6] text-[#0077b6] hover:bg-[#caf0f8] py-6 text-lg"
              size="lg"
            >
              <Upload className="mr-2 w-5 h-5" />
              Upload Another Image
            </Button>
          </div>

          {/* Disclaimer */}
          <motion.div
            className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h4 className="font-semibold text-[#023e8a] mb-2 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Important Medical Disclaimer
            </h4>
            <p className="text-sm text-gray-700">
              This tool is for educational and screening purposes only and is not a substitute for clinical diagnosis. 
              AI-generated results should be confirmed by qualified healthcare professionals. Always seek professional 
              medical advice for proper diagnosis and treatment.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
