import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

interface SubtypePageProps {
  onNavigate: (page: string) => void;
  subtype: string | null;
  confidence: number;
}

const subtypes = [
  'OSCC',
  'Sarcomas',
  'Malignant Melanoma',
  'Lymphomas',
  'Verrucous carcinoma',
  'Minor salivary gland carcinomas',
  'Metastatic Tumor',
  'Leukoplakia',
  'Erythroplakia'
];

export function SubtypePage({ onNavigate, subtype, confidence }: SubtypePageProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false); // No longer analyzing locally
  const [detectedSubtype, setDetectedSubtype] = useState<string | null>(subtype);
  const [subtypeConfidence, setSubtypeConfidence] = useState(confidence);
  const [highlightedSubtype, setHighlightedSubtype] = useState<string | null>(subtype);

  useEffect(() => {
    setDetectedSubtype(subtype);
    setSubtypeConfidence(confidence);
    setHighlightedSubtype(subtype);
  }, [subtype, confidence]);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#023e8a] mb-4">
              Subtype Classification
            </h1>
            <p className="text-gray-600 text-lg">
              Identifying the specific cancer subtype
            </p>
          </div>

          <Card className="p-8">
            {isAnalyzing ? (
              <div className="text-center py-12">
                <motion.div
                  className="w-32 h-32 mx-auto mb-6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-full h-full border-8 border-[#caf0f8] border-t-[#0077b6] rounded-full" />
                </motion.div>
                <h3 className="text-xl font-semibold text-[#023e8a] mb-2">
                  Analyzing Subtype...
                </h3>
                <p className="text-gray-600">
                  Running advanced classification models
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-8">
                  <div className="bg-gradient-to-br from-[#00a8cc] to-[#0077b6] rounded-xl p-6 text-white mb-6">
                    <p className="text-sm opacity-90 mb-2">Detected Subtype</p>
                    <h2 className="text-3xl font-bold mb-4">{detectedSubtype}</h2>
                    <div className="flex items-center justify-between bg-white/20 rounded-lg p-3">
                      <span className="text-sm">Confidence</span>
                      <span className="text-2xl font-bold">{subtypeConfidence}%</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-semibold text-[#023e8a] mb-4">
                    All Possible Subtypes
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {subtypes.map((subtype, index) => (
                      <motion.div
                        key={subtype}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Badge
                          className={`w-full justify-center py-3 text-sm ${highlightedSubtype === subtype
                              ? 'bg-[#0077b6] text-white border-2 border-[#023e8a]'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                          {highlightedSubtype === subtype && (
                            <motion.span
                              className="mr-2"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 0.5, repeat: Infinity }}
                            >
                              ●
                            </motion.span>
                          )}
                          {subtype}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold text-[#023e8a] mb-2">
                    About {detectedSubtype}
                  </h4>
                  <p className="text-sm text-gray-700">
                    This subtype has been identified with high confidence based on the image characteristics.
                    Please consult with a healthcare professional for proper diagnosis and treatment planning.
                  </p>
                </div>

                <Button
                  onClick={() => onNavigate('summary')}
                  className="w-full bg-[#0077b6] hover:bg-[#023e8a] text-white py-6 text-lg"
                  size="lg"
                >
                  View Complete Summary
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
