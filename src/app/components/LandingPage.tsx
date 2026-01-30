import { motion } from 'motion/react';
import { ArrowRight, Shield, Zap, Target, Brain } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced deep learning models for accurate detection'
    },
    {
      icon: Zap,
      title: 'Instant Results',
      description: 'Get risk assessment and subtype classification in seconds'
    },
    {
      icon: Target,
      title: 'Subtype Detection',
      description: 'Identifies specific cancer subtypes with high precision'
    },
    {
      icon: Shield,
      title: 'Reliable Screening',
      description: 'Healthcare-grade analysis for early detection'
    }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#caf0f8] via-[#ade8f4] to-[#90e0ef] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="text-5xl font-bold text-[#023e8a] mb-4">
                  OralGuard AI
                </h1>
                <p className="text-2xl text-[#0077b6] mb-6">
                  AI-Powered Oral Cancer Screening & Subtype Detection
                </p>
              </motion.div>
              
              <motion.p
                className="text-lg text-gray-700 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Upload an oral lesion image and let our advanced AI technology detect cancer risk 
                and identify specific subtypes with clinical-grade accuracy.
              </motion.p>
              
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#00a8cc] text-white flex items-center justify-center font-bold">1</div>
                  <p className="text-gray-700">Upload oral lesion image</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#00a8cc] text-white flex items-center justify-center font-bold">2</div>
                  <p className="text-gray-700">AI detects cancer risk level</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#00a8cc] text-white flex items-center justify-center font-bold">3</div>
                  <p className="text-gray-700">AI identifies specific subtype</p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <Button
                  onClick={() => onNavigate('upload')}
                  className="mt-8 bg-[#0077b6] hover:bg-[#023e8a] text-white px-8 py-6 text-lg rounded-xl"
                  size="lg"
                >
                  Start Screening
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative w-full h-96 bg-white rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#00a8cc]/20 to-[#0077b6]/20"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <svg viewBox="0 0 200 200" className="w-64 h-64">
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#00a8cc"
                    strokeWidth="4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="60"
                    fill="none"
                    stroke="#0077b6"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 0.3, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <circle cx="100" cy="100" r="40" fill="#023e8a" opacity="0.2" />
                  <text x="100" y="110" textAnchor="middle" fill="#023e8a" fontSize="24" fontWeight="bold">AI</text>
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-[#023e8a] mb-4">
              Advanced Cancer Detection Technology
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Leveraging state-of-the-art artificial intelligence to provide accurate, 
              fast, and reliable oral cancer screening
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-shadow border-2 border-transparent hover:border-[#00a8cc]">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#00a8cc] to-[#0077b6] rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-[#023e8a] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#023e8a] to-[#0077b6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Start Your Screening?
            </h2>
            <p className="text-[#ade8f4] mb-8 text-lg">
              Early detection saves lives. Get your AI-powered analysis in seconds.
            </p>
            <Button
              onClick={() => onNavigate('upload')}
              className="bg-white text-[#0077b6] hover:bg-gray-100 px-8 py-6 text-lg rounded-xl"
              size="lg"
            >
              Upload Image Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
