import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { QrCode, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/e99a65ff831c52fcd4e061ab5e03f81ab2db23c2.png';

interface QRScannerScreenProps {
  onScanComplete: (qrCode: string) => void;
}

export function QRScannerScreen({ onScanComplete }: QRScannerScreenProps) {
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (scanning) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              const qrCode = `QR-${Date.now()}`;
              onScanComplete(qrCode);
            }, 500);
            return 100;
          }
          return prev + 2;
        });
      }, 30);

      return () => clearInterval(interval);
    }
  }, [scanning, onScanComplete]);

  const startScanning = () => {
    setScanning(true);
    setProgress(0);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 gap-6" style={{ backgroundColor: '#004e9b' }}>
      <div className="flex justify-center">
        <img src={logo} alt="Logo" className="h-8 w-auto" />
      </div>
      
      <Card className="w-full max-w-md bg-white/95 backdrop-blur p-8 space-y-6">
        <div className="text-center space-y-4">
          <h2 style={{ color: '#004e9b' }}>
            Código QR
          </h2>
          
          <p className="text-gray-600">
            {scanning ? 'Escaneando código QR...' : 'Posiciona el código QR dentro del marco'}
          </p>
        </div>

        <div className="relative aspect-square bg-gray-900 rounded-2xl overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1569908420024-c8f709b75700?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxciUyMGNvZGUlMjBzY2FuJTIwbW9iaWxlfGVufDF8fHx8MTc2MTc2OTM3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="QR Scanner"
            className="w-full h-full object-cover opacity-40"
          />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              {/* Scanner Frame */}
              <div className="w-64 h-64 border-4 border-white/50 rounded-2xl relative">
                {/* Corner decorations */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-purple-400 rounded-tl-2xl"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-purple-400 rounded-tr-2xl"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-purple-400 rounded-bl-2xl"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-purple-400 rounded-br-2xl"></div>
                
                {/* Scanning line animation */}
                {scanning && (
                  <div 
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent transition-all duration-75"
                    style={{ top: `${progress}%` }}
                  ></div>
                )}

                {/* Center icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {progress === 100 ? (
                    <CheckCircle2 className="w-16 h-16 text-green-400 animate-pulse" />
                  ) : (
                    <QrCode className="w-16 h-16 text-white/80" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {!scanning && (
          <Button 
            onClick={startScanning}
            className="w-full bg-gradient-to-b hover:opacity-90 transition-opacity"
            style={{ background: 'linear-gradient(to bottom, #009fda, #004e9b)' }}
            size="lg"
          >
            Iniciar Escaneo
          </Button>
        )}

        {scanning && (
          <div className="space-y-2">
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-b transition-all duration-75"
                style={{ width: `${progress}%`, background: 'linear-gradient(to bottom, #009fda, #004e9b)' }}
              ></div>
            </div>
            <p className="text-center text-sm text-gray-600">
              {progress}% completado
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
