import { motion } from 'motion/react';
import { Upload, Brain, Search, FileCheck, ArrowRight } from 'lucide-react';
import { Card } from '@/app/components/ui/card';

export function AboutPage() {
  const steps = [
    {
      icon: Upload,
      title: 'Image Input',
      description: 'Upload a clear image of the oral lesion. The system accepts JPG and PNG formats.',
      color: 'from-[#00a8cc] to-[#0077b6]'
    },
    {
      icon: Brain,
      title: 'Risk Assessment Model',
      description: 'Advanced AI analyzes the image to classify risk level: Normal, Premalignant, or Malignant.',
      color: 'from-[#0077b6] to-[#023e8a]'
    },
    {
      icon: Search,
      title: 'Subtype Classification',
      description: 'If abnormal, a second AI model identifies the specific cancer subtype from 9 possible categories.',
      color: 'from-[#023e8a] to-[#03045e]'
    },
    {
      icon: FileCheck,
      title: 'Results & Report',
      description: 'Receive comprehensive analysis with confidence scores and medical recommendations.',
      color: 'from-[#03045e] to-[#021f3d]'
    }
  ];

  const subtypes = [
    'OSCC (Oral Squamous Cell Carcinoma)',
    'Sarcomas',
    'Malignant Melanoma',
    'Lymphomas',
    'Verrucous carcinoma',
    'Minor salivary gland carcinomas',
    'Metastatic Tumor',
    'Leukoplakia',
    'Erythroplakia'
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#023e8a] mb-4">
              How OralGuard AI Works
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Our AI-powered system uses state-of-the-art deep learning models to provide 
              accurate oral cancer screening and subtype classification
            </p>
          </div>

          {/* AI Pipeline */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#023e8a] mb-6 text-center">
              AI Analysis Pipeline
            </h2>
            <div className="relative">
              {steps.map((step, index) => (
                <div key={step.title}>
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                  >
                    <Card className="p-6 mb-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-start gap-6">
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0`}>
                          <step.icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className={`w-8 h-8 rounded-full bg-gradient-to-br ${step.color} text-white flex items-center justify-center font-bold text-sm`}>
                              {index + 1}
                            </span>
                            <h3 className="text-xl font-bold text-[#023e8a]">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-gray-700">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                  
                  {index < steps.length - 1 && (
                    <motion.div
                      className="flex justify-center my-4"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.3 }}
                    >
                      <ArrowRight className="w-6 h-6 text-[#00a8cc] rotate-90" />
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Flow Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Card className="p-8 bg-gradient-to-br from-[#caf0f8] to-[#ade8f4]">
              <h3 className="text-xl font-bold text-[#023e8a] mb-6 text-center">
                Simplified Process Flow
              </h3>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <div className="bg-white rounded-lg px-6 py-3 shadow-md">
                  <p className="font-semibold text-[#023e8a]">Image Upload</p>
                </div>
                <ArrowRight className="w-6 h-6 text-[#0077b6]" />
                <div className="bg-white rounded-lg px-6 py-3 shadow-md">
                  <p className="font-semibold text-[#023e8a]">Risk Detection</p>
                </div>
                <ArrowRight className="w-6 h-6 text-[#0077b6]" />
                <div className="bg-white rounded-lg px-6 py-3 shadow-md">
                  <p className="font-semibold text-[#023e8a]">Subtype Classification</p>
                </div>
                <ArrowRight className="w-6 h-6 text-[#0077b6]" />
                <div className="bg-white rounded-lg px-6 py-3 shadow-md">
                  <p className="font-semibold text-[#023e8a]">Results Report</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Detectable Subtypes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-[#023e8a] mb-6 text-center">
                Detectable Cancer Subtypes
              </h2>
              <p className="text-gray-600 text-center mb-6">
                Our AI model can identify 9 different oral cancer subtypes with high accuracy
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                {subtypes.map((subtype, index) => (
                  <motion.div
                    key={subtype}
                    className="bg-gradient-to-br from-[#00a8cc] to-[#0077b6] text-white rounded-lg p-4 text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <p className="font-semibold">{subtype}</p>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Technology Stack */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 bg-gradient-to-br from-[#023e8a] to-[#0077b6] text-white">
              <h2 className="text-2xl font-bold mb-6 text-center">
                Built with Advanced AI Technology
              </h2>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl mb-2">🧠</div>
                  <h3 className="font-bold mb-2">Deep Learning</h3>
                  <p className="text-sm text-[#ade8f4]">
                    Convolutional Neural Networks for image analysis
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-2">⚡</div>
                  <h3 className="font-bold mb-2">Real-Time Processing</h3>
                  <p className="text-sm text-[#ade8f4]">
                    Instant results with optimized inference
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-2">🎯</div>
                  <h3 className="font-bold mb-2">High Accuracy</h3>
                  <p className="text-sm text-[#ade8f4]">
                    Clinical-grade precision and reliability
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Educational Purpose Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6 text-center"
          >
            <p className="text-gray-700">
              <span className="font-semibold text-[#023e8a]">Note:</span> This project is designed for 
              educational and demonstration purposes. It showcases the potential of AI in medical screening 
              and is suitable for hackathons, research presentations, and academic demonstrations.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
