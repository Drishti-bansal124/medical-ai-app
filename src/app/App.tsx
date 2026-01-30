import { useState } from 'react';
import { Navbar } from '@/app/components/Navbar';
import { Footer } from '@/app/components/Footer';
import { LandingPage } from '@/app/components/LandingPage';
import { UploadPage } from '@/app/components/UploadPage';
import { RiskPage } from '@/app/components/RiskPage';
import { SubtypePage } from '@/app/components/SubtypePage';
import { SummaryPage } from '@/app/components/SummaryPage';
import { AboutPage } from '@/app/components/AboutPage';

type Page = 'home' | 'upload' | 'risk' | 'subtype' | 'summary' | 'about';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>('image.jpg');
  const [riskLevel, setRiskLevel] = useState<string>('');
  const [riskConfidence, setRiskConfidence] = useState<number>(0);
  const [subtype, setSubtype] = useState<string | null>(null);
  const [subtypeConfidence, setSubtypeConfidence] = useState<number>(0);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageUpload = (image: string, fileName: string) => {
    setUploadedImage(image);
    setUploadedFileName(fileName);
  };

  const handleRiskDetected = (risk: string, confidence: number) => {
    setRiskLevel(risk);
    setRiskConfidence(confidence);
  };

  const handleSubtypeDetected = (detectedSubtype: string, confidence: number) => {
    setSubtype(detectedSubtype);
    setSubtypeConfidence(confidence);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'upload':
        return (
          <UploadPage
            onNavigate={handleNavigate}
            onImageUpload={handleImageUpload}
          />
        );
      case 'risk':
        return (
          <RiskPage
            onNavigate={handleNavigate}
            uploadedImage={uploadedImage}
            uploadedFileName={uploadedFileName}
            onRiskDetected={handleRiskDetected}
            onSubtypeDetected={handleSubtypeDetected}
          />
        );
      case 'subtype':
        return (
          <SubtypePage
            onNavigate={handleNavigate}
            subtype={subtype}
            confidence={subtypeConfidence}
          />
        );
      case 'summary':
        return (
          <SummaryPage
            onNavigate={handleNavigate}
            uploadedImage={uploadedImage}
            riskLevel={riskLevel}
            riskConfidence={riskConfidence}
            subtype={subtype}
            subtypeConfidence={subtypeConfidence}
          />
        );
      case 'about':
        return <AboutPage />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
