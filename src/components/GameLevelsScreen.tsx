import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Trophy, Lock, CheckCircle2, Play, TrendingUp, LogOut, User as UserIcon, IdCard, ChevronRight, Award, MessageCircle, Send, MoreHorizontal, Minus, MessagesSquare, Lightbulb } from 'lucide-react';
import { User } from '../types/game';
import { LEVELS } from '../data/levels';
import logo from 'figma:asset/e99a65ff831c52fcd4e061ab5e03f81ab2db23c2.png';
import miaAvatar from 'figma:asset/8265d17472b23b77cbd66ae8d6209ca2a0885f98.png';

interface GameLevelsScreenProps {
  user: User;
  onStartLevel: (levelId: number) => void;
  onViewRanking: () => void;
  onViewCompletion?: () => void;
  onLogout: () => void;
}

interface ChatMessage {
  type: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export function GameLevelsScreen({ user, onStartLevel, onViewRanking, onViewCompletion, onLogout }: GameLevelsScreenProps) {
  const totalPoints = LEVELS.reduce((sum, level) => sum + level.points, 0);
  const progressPercentage = (user.score / totalPoints) * 100;
  const allLevelsCompleted = user.completedLevels.length === LEVELS.length;

  // Estados del chat
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [showTypingAnimation, setShowTypingAnimation] = useState(false);

  // Timer para mostrar animación de "escribiendo" después de 5 segundos de inactividad
  useEffect(() => {
    if (isChatOpen) {
      setShowTypingAnimation(false);
      return;
    }

    const timer = setTimeout(() => {
      setShowTypingAnimation(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [isChatOpen, inputMessage]);

  const formatDocumentId = (id: string) => {
    return id.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const canPlayLevel = (levelId: number) => {
    if (levelId === 1) return true;
    return user.completedLevels.includes(levelId - 1);
  };

  const isLevelCompleted = (levelId: number) => {
    return user.completedLevels.includes(levelId);
  };

  const resetTypingAnimation = () => {
    setShowTypingAnimation(false);
  };

  const sendMessage = (messageText?: string) => {
    const text = messageText || inputMessage.trim();
    if (!text) return;

    // Agregar mensaje del usuario
    const userMessage: ChatMessage = {
      type: 'user',
      text: text,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simular respuesta del bot después de un breve delay
    setTimeout(() => {
      const botMessage: ChatMessage = {
        type: 'bot',
        text: '¡Hola! Soy MIA, tu asistente virtual. Estoy aquí para ayudarte en tu recorrido por los niveles de la Evolución Digital de Mercantil. Cuando estés dentro de un nivel, podré responder preguntas específicas sobre el desafío. ¡Mucho éxito!',
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, botMessage]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
    resetTypingAnimation();
  };

  return (
    <div className="min-h-screen p-4" style={{ backgroundColor: '#004e9b' }}>
      <div className="max-w-2xl mx-auto space-y-6 py-6">
        <div className="flex justify-center">
          <img src={logo} alt="Logo" className="h-8 w-auto" />
        </div>
        
        {/* Header con info del usuario */}
        <Card className="bg-white p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-[rgb(0,78,155)] font-bold flex items-center gap-2">
                <UserIcon className="w-4 h-4" />
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-gray-600 flex items-center gap-2">
                <IdCard className="w-4 h-4" />
                {formatDocumentId(user.documentId)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="text-[#666666] border-0"
            >
              Salir
              <LogOut className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-600" />
                <span className="text-gray-700 font-bold">Puntuación Total</span>
              </div>
              <Badge className="bg-transparent font-bold" style={{ color: '#ff5800' }}>
                {user.score} pts
              </Badge>
            </div>

            <Progress value={progressPercentage} className="h-2" />
            
            <p className="text-sm text-gray-500">
              {user.completedLevels.length} de {LEVELS.length} niveles completados
            </p>
          </div>

          {allLevelsCompleted && onViewCompletion ? (
            <Button
              onClick={onViewCompletion}
              className="w-full mt-4 hover:opacity-90 transition-opacity animate-pulse"
              style={{ 
                background: 'linear-gradient(to bottom, #F9E300, #ff5800)',
                boxShadow: '4px 4px 4px rgba(0, 0, 0, 0.25)'
              }}
            >
              <Award className="w-4 h-4 mr-2" />
              Ver Mi Resultado Final 🎉
            </Button>
          ) : (
            <Button
              onClick={onViewRanking}
              className="w-full mt-4 hover:opacity-90 transition-opacity"
              style={{ 
                background: 'linear-gradient(to bottom, #F9E300, #ff5800)',
                boxShadow: '4px 4px 4px rgba(0, 0, 0, 0.25)'
              }}
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Ver Ranking
            </Button>
          )}
        </Card>

        {/* Lista de niveles */}
        <div className="space-y-6">
          <h3 className="text-white text-center">Mercantil | De la Moneda al Click | Evolución Digital</h3>
          
          {/* Niveles Disponibles y Bloqueados */}
          {LEVELS.filter(level => !isLevelCompleted(level.id)).length > 0 && (
            <div className="space-y-4">
              {LEVELS.filter(level => !isLevelCompleted(level.id)).map((level) => {
                const completed = isLevelCompleted(level.id);
                const canPlay = canPlayLevel(level.id);
                const locked = !canPlay;

                return (
                  <Card
                    key={level.id}
                    className={`p-6 transition-all ${
                      completed
                        ? 'bg-green-50 border-green-300'
                        : locked
                        ? 'bg-gray-100 border-gray-300 opacity-75'
                        : 'bg-white border-purple-300 shadow-lg'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                          completed
                            ? 'bg-green-500'
                            : locked
                            ? 'bg-gray-400'
                            : ''
                        }`}
                        style={!completed && !locked ? { background: 'linear-gradient(to bottom, #009fda, #004e9b)' } : undefined}
                      >
                        {completed ? (
                          <CheckCircle2 className="w-6 h-6 text-white" />
                        ) : locked ? (
                          <Lock className="w-6 h-6 text-white" />
                        ) : (
                          <span className="text-white">{level.id}</span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className={`${completed ? 'text-green-900' : locked ? 'text-gray-600' : 'text-gray-900'} ${level.id === 1 || level.id === 2 || level.id === 3 || level.id === 4 || level.id === 5 || level.id === 6 || level.id === 7 ? 'font-bold' : ''}`}>
                            {level.title}
                          </h4>
                          <Badge
                            variant={completed ? 'secondary' : 'default'}
                            className={
                              completed
                                ? 'bg-green-200 text-green-800'
                                : ''
                            }
                            style={
                              !completed
                                ? { backgroundColor: '#E2EAFF', color: '#004e9b' }
                                : undefined
                            }
                          >
                            +{level.points} pts
                          </Badge>
                        </div>

                        <p className={`text-sm mb-3 ${completed ? 'text-green-700' : locked ? 'text-gray-500' : 'text-gray-600'}`}>
                          {completed
                            ? '¡Nivel completado!'
                            : locked
                            ? '¡Completa el nivel anterior para desbloquear!'
                            : '¡Responde correctamente para ganar puntos!'}
                        </p>

                        <Button
                          onClick={() => onStartLevel(level.id)}
                          disabled={locked}
                          className={
                            locked
                              ? 'hover:opacity-90'
                              : completed
                              ? 'bg-green-600 hover:bg-green-700'
                              : 'bg-gradient-to-b hover:opacity-90 transition-opacity'
                          }
                          style={
                            locked
                              ? { backgroundColor: '#96B5D1' }
                              : !completed
                              ? { background: 'linear-gradient(to bottom, #009fda, #004e9b)', boxShadow: '4px 4px 4px rgba(0, 0, 0, 0.25)' }
                              : undefined
                          }
                          size="sm"
                        >
                          {completed ? (
                            <>
                              Completado
                            </>
                          ) : locked ? (
                            <>
                              <ChevronRight className="w-4 h-4 mr-2" />
                              Próximo nivel
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Comenzar nivel
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Niveles Completados */}
          {LEVELS.filter(level => isLevelCompleted(level.id)).length > 0 && (
            <div className="space-y-4">
              <h4 className="text-white">Niveles Completados</h4>
              {LEVELS.filter(level => isLevelCompleted(level.id)).map((level) => {
                const completed = true;

                return (
                  <Card
                    key={level.id}
                    className="p-6 transition-all bg-green-50 border-green-300"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center bg-green-500"
                      >
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className={`text-green-900 ${level.id === 1 || level.id === 2 || level.id === 3 || level.id === 4 || level.id === 5 || level.id === 6 || level.id === 7 ? 'font-bold' : ''}`}>
                            {level.title}
                          </h4>
                          <Badge
                            variant="secondary"
                            className="bg-green-200 text-green-800"
                          >
                            +{level.points} pts
                          </Badge>
                        </div>

                        <p className="text-sm mb-3 text-green-700">
                          ¡Nivel completado!
                        </p>

                        <Button
                          onClick={() => onStartLevel(level.id)}
                          className="bg-green-600 hover:bg-green-700"
                          size="sm"
                        >
                          Completado
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Chatbot flotante */}
      <>
        {/* Ventana del chat */}
        {isChatOpen && (
          <div className="fixed bottom-24 right-4 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden z-50 max-h-96 flex flex-col">
            {/* Header del chat */}
            <div className="p-4 text-white flex items-center justify-between" style={{ background: 'linear-gradient(to bottom, #009fda, #004e9b)' }}>
              <div className="flex items-center gap-2">
                <img src={miaAvatar} alt="MIA" style={{ width: '65px', height: '65px', display: 'block', marginTop: '-10px', marginBottom: '-16px', marginLeft:"-10px" }} />
                <span className="font-bold text-left">¡MIA, tu asistente virtual!</span>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="hover:bg-white/20 rounded-full p-1 transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
            </div>

            {/* Mensajes */}
            <div className="flex-1 p-4 overflow-y-auto min-h-[200px] flex flex-col">
              {chatMessages.length === 0 ? (
                <div className="flex items-center justify-center flex-1 text-gray-400 text-sm">
                  <div className="text-center">
                    <MessagesSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>Responderé tus inquietudes</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                        msg.type === 'user'
                          ? 'bg-gradient-to-b text-white rounded-br-sm'
                          : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                      }`}
                      style={msg.type === 'user' ? { background: 'linear-gradient(to bottom, #009fda, #004e9b)' } : undefined}
                    >
                      {msg.type === 'bot' && (
                        <div className="flex items-start gap-2">
                          <Lightbulb className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                          <p className="text-sm">{msg.text}</p>
                        </div>
                      )}
                      {msg.type === 'user' && (
                        <p className="text-sm">{msg.text}</p>
                      )}
                    </div>
                  </div>
                ))}
                </div>
              )}
            </div>

            {/* Input para escribir mensajes */}
            <div className="p-3 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Escribe tu pregunta..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-[30px] focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!inputMessage.trim()}
                  className="px-4 py-2 rounded-[50px] text-white transition-all disabled:cursor-not-allowed"
                  style={{ background: !inputMessage.trim() ? '#96B5D1' : 'linear-gradient(to bottom, #009fda, #004e9b)' }}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Botón flotante */}
        <button
          onClick={toggleChat}
          className="fixed bottom-6 right-4 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white transition-transform hover:scale-110 z-50"
          style={{ background: 'linear-gradient(to bottom, #009fda, #004e9b)' }}
        >
          {isChatOpen ? (
            <MoreHorizontal className="w-6 h-6" />
          ) : showTypingAnimation ? (
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          ) : (
            <MessageCircle className="w-6 h-6" />
          )}
        </button>
      </>
    </div>
  );
}
