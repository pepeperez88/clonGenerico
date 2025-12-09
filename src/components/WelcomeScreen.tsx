import { Button } from './ui/button';
import { Card } from './ui/card';
import { QrCode, Trophy, Target } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/e99a65ff831c52fcd4e061ab5e03f81ab2db23c2.png';

interface WelcomeScreenProps {
  onStartScan: () => void;
}

export function WelcomeScreen({ onStartScan }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 gap-6" style={{ backgroundColor: '#004e9b' }}>
      <div className="flex justify-center">
        <img src={logo} alt="Logo" className="h-8 w-auto" />
      </div>
      
      <Card className="w-full max-w-md bg-white/95 backdrop-blur p-8 space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-[#004e9b] text-[18px] font-bold">
            ¡Bienvenido a la experiencia Mercantil | De la Moneda al Click | Evolución Digital!
          </h1>
          
          <p className="text-gray-600">
            Completa 7 niveles, acumula puntos y gana.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
            <Target className="w-6 h-6 text-[#ff5800] flex-shrink-0 mt-1" />
            <div>
              <p className="text-[#333]">7 niveles de la experiencia</p>
              <p className="text-[#333]/80 text-sm">Cada pregunta correcta suma puntos</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
            <Trophy className="w-6 h-6 text-[#ff5800] flex-shrink-0 mt-1" />
            <div>
              <p className="text-[#333]">Sistema de ranking</p>
              <p className="text-[#333]/80 text-sm">Responde para ganar tu premio</p>
            </div>
          </div>
        </div>

        <Button 
          onClick={onStartScan}
          className="w-full bg-gradient-to-b hover:opacity-90 transition-opacity"
          style={{ background: 'linear-gradient(to bottom, #009fda, #004e9b)', boxShadow: '4px 4px 4px rgba(0, 0, 0, 0.25)' }}
          size="lg"
        >
          <QrCode className="w-5 h-5 mr-2" />
          Escanear Código QR
        </Button>

        <p className="text-center text-xs text-gray-500">
          Escanea el código QR para comenzar la experiencia
        </p>
      </Card>
    </div>
  );
}
