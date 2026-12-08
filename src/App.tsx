import { useState, useEffect } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { QRScannerScreen } from './components/QRScannerScreen';
import { RegistrationScreen } from './components/RegistrationScreen';
import { GameLevelsScreen } from './components/GameLevelsScreen';
import { ChallengeScreen } from './components/ChallengeScreen';
import { RankingScreen } from './components/RankingScreen';
import { CompletionScreen } from './components/CompletionScreen';
import { User } from './types/game';
import { storageUtils, initializeMockUsers } from './utils/storage';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import { LEVELS } from './data/levels';

type Screen = 
  | 'welcome'
  | 'qr-scanner'
  | 'registration'
  | 'game-levels'
  | 'challenge'
  | 'ranking'
  | 'completion';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [scannedQR, setScannedQR] = useState<string>('');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

  useEffect(() => {
    // Inicializar usuarios mock al cargar la app
    initializeMockUsers();

    // Verificar si hay un usuario actual guardado
    const savedUser = storageUtils.getCurrentUser();
    if (savedUser) {
      setCurrentUser(savedUser);
      setCurrentScreen('game-levels');
    }
  }, []);

  const handleStartScan = () => {
    setCurrentScreen('qr-scanner');
  };

  const handleScanComplete = (qrCode: string) => {
    setScannedQR(qrCode);
    setCurrentScreen('registration');
    toast.success('Código QR escaneado correctamente');
  };

  const handleRegister = (user: User) => {
    storageUtils.saveUser(user);
    storageUtils.setCurrentUser(user);
    setCurrentUser(user);
    setCurrentScreen('game-levels');
    toast.success(`¡Bienvenido, ${user.firstName}!`);
  };

  const handleStartLevel = (levelId: number) => {
    setSelectedLevel(levelId);
    setCurrentScreen('challenge');
  };

  const handleChallengeComplete = (points: number) => {
    if (!currentUser || selectedLevel === null) return;

    if (points > 0) {
      storageUtils.updateCurrentUserScore(points, selectedLevel);
      const updatedUser = storageUtils.getCurrentUser();
      if (updatedUser) {
        setCurrentUser(updatedUser);
        
        // Verificar si completó todos los niveles
        const allLevelsCompleted = updatedUser.completedLevels.length === LEVELS.length;
        
        if (allLevelsCompleted) {
          toast.success('¡Felicitaciones! Has completado todos los niveles 🎉');
          setSelectedLevel(null);
          setCurrentScreen('completion');
          return;
        }
      }
      toast.success(`¡Excelente! Has ganado ${points} puntos`);
    } else {
      toast.error('Respuesta incorrecta. ¡Inténtalo de nuevo!');
    }

    setSelectedLevel(null);
    setCurrentScreen('game-levels');
  };

  const handleViewRanking = () => {
    setCurrentScreen('ranking');
  };

  const handleViewCompletion = () => {
    setCurrentScreen('completion');
  };

  const handleBackToLevels = () => {
    setCurrentScreen('game-levels');
  };

  const handleLogout = () => {
    storageUtils.setCurrentUser(null);
    setCurrentUser(null);
    setScannedQR('');
    setSelectedLevel(null);
    setCurrentScreen('welcome');
    toast.info('Has cerrado sesión');
  };

  return (
    <>
      {currentScreen === 'welcome' && (
        <WelcomeScreen onStartScan={handleStartScan} />
      )}

      {currentScreen === 'qr-scanner' && (
        <QRScannerScreen onScanComplete={handleScanComplete} />
      )}

      {currentScreen === 'registration' && (
        <RegistrationScreen 
          qrCode={scannedQR}
          onRegister={handleRegister}
        />
      )}

      {currentScreen === 'game-levels' && currentUser && (
        <GameLevelsScreen
          user={currentUser}
          onStartLevel={handleStartLevel}
          onViewRanking={handleViewRanking}
          onViewCompletion={handleViewCompletion}
          onLogout={handleLogout}
        />
      )}

      {currentScreen === 'challenge' && selectedLevel !== null && (
        <ChallengeScreen
          levelId={selectedLevel}
          onComplete={handleChallengeComplete}
          onBack={handleBackToLevels}
        />
      )}

      {currentScreen === 'ranking' && currentUser && (
        <RankingScreen
          currentUser={currentUser}
          onBack={handleBackToLevels}
        />
      )}

      {currentScreen === 'completion' && currentUser && (
        <CompletionScreen
          user={currentUser}
          onViewRanking={handleViewRanking}
          onBackToLevels={handleBackToLevels}
        />
      )}

      <Toaster position="top-center" richColors />
    </>
  );
}
