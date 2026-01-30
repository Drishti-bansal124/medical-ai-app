import { AlertCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-yellow-900 mb-1">Medical Disclaimer</p>
            <p className="text-sm text-yellow-800">
              This tool is for educational and screening purposes only and is not a substitute for clinical diagnosis. 
              Please consult with a qualified healthcare professional for proper medical evaluation and treatment.
            </p>
          </div>
        </div>
        
        <div className="text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} OralGuard AI. All rights reserved.</p>
          <p className="mt-2">Powered by Advanced AI Technology</p>
        </div>
      </div>
    </footer>
  );
}
