import { useMemo } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { ArrowLeft, Trophy, Medal, Award, Crown } from 'lucide-react';
import { User } from '../types/game';
import { storageUtils } from '../utils/storage';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logo from 'figma:asset/e99a65ff831c52fcd4e061ab5e03f81ab2db23c2.png';

interface RankingScreenProps {
  currentUser: User;
  onBack: () => void;
}

export function RankingScreen({ currentUser, onBack }: RankingScreenProps) {
  const ranking = useMemo(() => {
    const allUsers = storageUtils.getAllUsers();
    
    // Ordenar por puntuación descendente
    const sorted = allUsers
      .sort((a, b) => b.score - a.score)
      .map((user, index) => ({
        position: index + 1,
        ...user
      }));

    return sorted;
  }, []);

  const currentUserPosition = ranking.find(r => r.id === currentUser.id)?.position || 0;

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Award className="w-5 h-5 text-orange-600" />;
      default:
        return null;
    }
  };

  const getPositionIconWhite = (position: number) => {
    switch (position) {
      case 1:
        return <Crown className="w-5 h-5" style={{ color: '#ffffff' }} />;
      case 2:
        return <Medal className="w-5 h-5" style={{ color: '#ffffff' }} />;
      case 3:
        return <Award className="w-5 h-5" style={{ color: '#ffffff' }} />;
      default:
        return null;
    }
  };

  const getPositionColor = (position: number) => {
    switch (position) {
      case 1:
        return 'bg-gradient-to-b from-yellow-400 to-yellow-600';
      case 2:
        return 'bg-gradient-to-b from-gray-300 to-gray-500';
      case 3:
        return 'bg-gradient-to-b from-orange-400 to-orange-600';
      default:
        return 'bg-gradient-to-b';
    }
  };

  const getPositionStyle = (position: number) => {
    if (position > 3) {
      return { background: 'linear-gradient(to bottom, #009fda, #004e9b)' };
    }
    return undefined;
  };

  return (
    <div className="min-h-screen p-4" style={{ backgroundColor: '#004e9b' }}>
      <div className="max-w-4xl mx-auto space-y-6 py-6">
        <div className="flex justify-center">
          <img src={logo} alt="Logo" className="h-8 w-auto" />
        </div>
        
        {/* Header */}
        <Card className="bg-white/95 backdrop-blur p-6">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
          </div>

          <div className="text-center space-y-2">
            <h1 style={{ color: '#004e9b' }}>
              Tabla de clasificación
            </h1>
            <p className="text-gray-600">
              Participación en tiempo real
            </p>
          </div>
        </Card>

        {/* Posición del usuario actual */}
        <Card className="bg-white/95 backdrop-blur overflow-hidden p-0">
          <div 
            className="h-2"
            style={{ background: 'linear-gradient(to right, #009fda, #004e9b)' }}
          />
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Tu posición actual</p>
                <h3 className="font-bold text-[24px]">
                  {currentUser.firstName} {currentUser.lastName}
                </h3>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 justify-end mb-1">
                  {getPositionIcon(currentUserPosition)}
                  <span className="text-3xl" style={{ color: '#004e9b' }}>#{currentUserPosition}</span>
                </div>
                <Badge 
                  className="text-white border-0"
                  style={{ background: 'linear-gradient(to right, #009fda, #004e9b)' }}
                >
                  {currentUser.score} puntos
                </Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Top 3 destacado */}
        <div className="space-y-4">
          {/* Primer lugar */}
          {ranking[0] && (
            <Card className="p-6 text-white bg-gradient-to-b from-yellow-400 to-yellow-600">
              <div className="text-center space-y-2">
                <div className="flex justify-center">
                  <Crown className="w-6 h-6" style={{ color: '#ffffff' }} />
                </div>
                <div className="text-4xl">#{1}</div>
                <h4 className="text-white font-bold text-[20px]">
                  {ranking[0].firstName} {ranking[0].lastName}
                </h4>
                <div className="text-2xl">
                  {ranking[0].score} pts
                </div>
                <p className="text-white/80 text-sm">
                  {ranking[0].completedLevels.length} niveles completados
                </p>
              </div>
            </Card>
          )}
          
          {/* Segundo y tercer lugar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ranking[1] && (
              <Card className="p-6 text-white bg-gradient-to-b from-gray-300 to-gray-500">
                <div className="text-center space-y-2">
                  <div className="flex justify-center">
                    <Medal className="w-5 h-5" style={{ color: '#ffffff' }} />
                  </div>
                  <div className="text-4xl">#{2}</div>
                  <h4 className="text-white font-bold text-[20px]">
                    {ranking[1].firstName} {ranking[1].lastName}
                  </h4>
                  <div className="text-2xl">
                    {ranking[1].score} pts
                  </div>
                  <p className="text-white/80 text-sm">
                    {ranking[1].completedLevels.length} niveles completados
                  </p>
                </div>
              </Card>
            )}
            
            {ranking[2] && (
              <Card className="p-6 text-white bg-gradient-to-b from-orange-400 to-orange-600">
                <div className="text-center space-y-2">
                  <div className="flex justify-center">
                    <Award className="w-5 h-5" style={{ color: '#ffffff' }} />
                  </div>
                  <div className="text-4xl">#{3}</div>
                  <h4 className="text-white font-bold text-[20px]">
                    {ranking[2].firstName} {ranking[2].lastName}
                  </h4>
                  <div className="text-2xl">
                    {ranking[2].score} pts
                  </div>
                  <p className="text-white/80 text-sm">
                    {ranking[2].completedLevels.length} niveles completados
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Tabla completa de ranking */}
        <Card className="bg-white/95 backdrop-blur overflow-hidden">
          <div className="p-6">
            <h3 className="text-[rgb(0,78,155)] mb-4 font-bold text-center text-[20px]">Resultados de la participación</h3>
          </div>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">Posición</TableHead>
                  <TableHead>Participante</TableHead>
                  <TableHead className="text-center">Niveles</TableHead>
                  <TableHead className="text-right">Puntos</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ranking.map((user) => (
                  <TableRow
                    key={user.id}
                    className={
                      user.id === currentUser.id
                        ? 'border-l-4'
                        : ''
                    }
                    style={{
                      backgroundColor: user.position <= 3 
                        ? 'rgba(0, 78, 155, 0.05)' 
                        : '#F2F6FA',
                      ...(user.id === currentUser.id ? { borderLeftColor: '#004e9b' } : {})
                    }}
                  >
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getPositionIcon(user.position)}
                        <span 
                          className={user.position <= 3 ? '' : 'text-gray-600'}
                          style={user.id === currentUser.id ? { color: '#004e9b' } : undefined}
                        >
                          #{user.position}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div style={{
                          ...(user.id === currentUser.id ? { color: '#004e9b' } : {}),
                          ...(user.position <= 3 ? { fontWeight: 'bold' } : {})
                        }}>
                          {user.firstName} {user.lastName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {user.documentId.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">
                        {user.completedLevels.length}/7
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <span style={user.id === currentUser.id ? { color: '#004e9b' } : undefined}>
                        {user.score}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Estadísticas adicionales */}
        <Card className="bg-white/95 backdrop-blur p-6">
          <h4 className="text-[rgb(0,78,155)] mb-4 font-bold text-center text-[20px]">Resumen de la experiencia</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div 
              className="text-center p-4 rounded-lg"
              style={{ backgroundColor: 'rgba(0, 78, 155, 0.05)' }}
            >
              <div className="text-2xl" style={{ color: '#004e9b' }}>
                {ranking.length}
              </div>
              <p className="text-sm text-gray-600">Participantes</p>
            </div>
            <div 
              className="text-center p-4 rounded-lg"
              style={{ backgroundColor: 'rgba(0, 159, 218, 0.05)' }}
            >
              <div className="text-2xl" style={{ color: '#009fda' }}>
                {ranking[0]?.score || 0}
              </div>
              <p className="text-sm text-gray-600">Puntuación máxima</p>
            </div>
            <div 
              className="text-center p-4 rounded-lg"
              style={{ backgroundColor: 'rgba(255, 88, 0, 0.05)' }}
            >
              <div className="text-2xl" style={{ color: '#ff5800' }}>
                {Math.round(
                  ranking.reduce((sum, u) => sum + u.score, 0) / ranking.length || 0
                )}
              </div>
              <p className="text-sm text-gray-600">Promedio</p>
            </div>
            <div 
              className="text-center p-4 rounded-lg"
              style={{ backgroundColor: 'rgba(0, 27, 73, 0.05)' }}
            >
              <div className="text-2xl" style={{ color: '#001B49' }}>
                {ranking.filter(u => u.completedLevels.length === 7).length}
              </div>
              <p className="text-sm text-gray-600">Completaron todo</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
