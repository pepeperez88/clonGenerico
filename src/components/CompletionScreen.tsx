import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Trophy, TrendingUp, Star, Award, Sparkles, ChevronRight } from 'lucide-react';
import { User } from '../types/game';
import { storageUtils } from '../utils/storage';
import logo from 'figma:asset/e99a65ff831c52fcd4e061ab5e03f81ab2db23c2.png';

interface CompletionScreenProps {
  user: User;
  onViewRanking: () => void;
  onBackToLevels: () => void;
}

export function CompletionScreen({ user, onViewRanking, onBackToLevels }: CompletionScreenProps) {
  // Calcular posición en el ranking
  const allUsers = storageUtils.getAllUsers();
  const sortedUsers = [...allUsers].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return new Date(a.registeredAt).getTime() - new Date(b.registeredAt).getTime();
  });
  
  const userPosition = sortedUsers.findIndex(u => u.id === user.id) + 1;
  const totalParticipants = sortedUsers.length;

  const getPositionEmoji = (position: number) => {
    if (position === 1) return '🥇';
    if (position === 2) return '🥈';
    if (position === 3) return '🥉';
    return '🏅';
  };

  const getPositionColor = (position: number) => {
    if (position === 1) return '#FFD700'; // Gold
    if (position === 2) return '#C0C0C0'; // Silver
    if (position === 3) return '#CD7F32'; // Bronze
    return '#009fda';
  };

  return (
    <div className="min-h-screen p-4 relative overflow-hidden" style={{ backgroundColor: '#004e9b' }}>
      {/* Efectos de fondo animados */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-yellow-300/20 blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-40 h-40 rounded-full bg-orange-300/20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 rounded-full bg-blue-300/20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-2xl mx-auto space-y-6 py-6 relative z-10">
        <div className="flex justify-center">
          <img src={logo} alt="Logo" className="h-8 w-auto" />
        </div>

        {/* Tarjeta de celebración */}
        <Card className="bg-white p-8 shadow-2xl border-4" style={{ borderColor: getPositionColor(userPosition) }}>
          {/* Título de felicitaciones */}
          <div className="text-center mb-6">
            <div className="flex justify-center items-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-yellow-500 animate-pulse" />
              <Trophy className="w-12 h-12 text-yellow-500" />
              <Sparkles className="w-8 h-8 text-yellow-500 animate-pulse" />
            </div>
            <h1 className="text-3xl text-[#004e9b] mb-2">¡Felicitaciones!</h1>
            <p className="text-xl text-gray-700 mb-4 font-bold">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-gray-600">
              Has completado todos los niveles del desafío
            </p>
          </div>

          {/* Estadísticas principales */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Puntaje Total */}
            <div 
              className="p-6 rounded-lg text-center"
              style={{ background: 'linear-gradient(to bottom, #F9E300, #ff5800)' }}
            >
              <Star className="w-8 h-8 mx-auto mb-2 text-white" />
              <p className="text-sm text-white mb-1">Puntaje Total</p>
              <p className="text-3xl text-white">{user.score}</p>
              <p className="text-xs text-white/90">puntos</p>
            </div>

            {/* Posición en Ranking */}
            <div 
              className="p-6 rounded-lg text-center"
              style={{ background: 'linear-gradient(to bottom, #009fda, #004e9b)' }}
            >
              <Award className="w-8 h-8 mx-auto mb-2 text-white" />
              <p className="text-sm text-white mb-1">Tu Posición</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl">{getPositionEmoji(userPosition)}</span>
                <p className="text-3xl text-white">#{userPosition}</p>
              </div>
              <p className="text-xs text-white/90">de {totalParticipants} participantes</p>
            </div>
          </div>

          {/* Mensaje motivacional basado en posición */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 p-4 mb-6">
            <p className="text-center text-gray-700">
              {userPosition === 1 && "¡Eres el campeón! 🎉 Has alcanzado el primer lugar."}
              {userPosition === 2 && "¡Excelente trabajo! 🎊 Ocupas el segundo lugar."}
              {userPosition === 3 && "¡Muy bien hecho! 🎈 Estás en el podio en tercer lugar."}
              {userPosition > 3 && userPosition <= 10 && "¡Fantástico desempeño! 🌟 Estás entre los 10 mejores."}
              {userPosition > 10 && "¡Completaste todos los retos! 💪 Sigue así."}
            </p>
          </Card>

          {/* Detalles adicionales */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Niveles completados</span>
              <Badge className="bg-green-100 text-green-800">
                7/7 ✓
              </Badge>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Progreso</span>
              <Badge className="bg-blue-100 text-blue-800">
                100% 🎯
              </Badge>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="space-y-3">
            <Button
              onClick={onViewRanking}
              className="w-full hover:opacity-90 transition-opacity"
              style={{ 
                background: 'linear-gradient(to bottom, #F9E300, #ff5800)',
                boxShadow: '4px 4px 4px rgba(0, 0, 0, 0.25)'
              }}
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Ver Ranking
            </Button>

            <Button
              onClick={onBackToLevels}
              variant="outline"
              className="w-full border-2 border-[#004e9b] text-[#004e9b] hover:bg-[#004e9b] hover:text-white"
            >
              Volver a los niveles
            </Button>
          </div>
        </Card>

        {/* Mensaje final */}
        <div className="text-center">
          <p className="text-white text-sm">
            Mercantil | De la Moneda al Click | Evolución Digital
          </p>
        </div>
      </div>
    </div>
  );
}
