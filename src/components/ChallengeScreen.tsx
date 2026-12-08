import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  ArrowLeft, 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  MessageCircle,
  Lightbulb,
  Target,
  Send,
  MoreHorizontal,
  Minus,
  MessagesSquare
} from 'lucide-react';
import { Level } from '../types/game';
import { LEVELS } from '../data/levels';
import logo from 'figma:asset/e99a65ff831c52fcd4e061ab5e03f81ab2db23c2.png';
import miaAvatar from 'figma:asset/8265d17472b23b77cbd66ae8d6209ca2a0885f98.png';

interface ChallengeScreenProps {
  levelId: number;
  onComplete: (points: number) => void;
  onBack: () => void;
}

interface ChatMessage {
  type: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

interface LevelState {
  selectedOption: number | null;
  showResult: boolean;
  isCorrect: boolean;
  chatMessages: ChatMessage[];
  isChatOpen: boolean;
  hasRetried: boolean;
}

// Estado global para mantener el estado de cada nivel
const levelStates: { [key: number]: LevelState } = {};

export function ChallengeScreen({ levelId, onComplete, onBack }: ChallengeScreenProps) {
  const level = LEVELS.find(l => l.id === levelId);
  
  // Inicializar el estado del nivel si no existe
  if (!levelStates[levelId]) {
    levelStates[levelId] = {
      selectedOption: null,
      showResult: false,
      isCorrect: false,
      chatMessages: [],
      isChatOpen: false,
      hasRetried: false,
    };
  }

  const [selectedOption, setSelectedOption] = useState<number | null>(levelStates[levelId].selectedOption);
  const [showResult, setShowResult] = useState(levelStates[levelId].showResult);
  const [isCorrect, setIsCorrect] = useState(levelStates[levelId].isCorrect);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(levelStates[levelId].chatMessages);
  const [isChatOpen, setIsChatOpen] = useState(levelStates[levelId].isChatOpen);
  const [inputMessage, setInputMessage] = useState('');
  const [hasRetried, setHasRetried] = useState(levelStates[levelId].hasRetried);
  const [showTypingAnimation, setShowTypingAnimation] = useState(false);

  // Restaurar el estado guardado cuando se cambia de nivel
  useEffect(() => {
    const savedState = levelStates[levelId];
    setSelectedOption(savedState.selectedOption);
    setShowResult(savedState.showResult);
    setIsCorrect(savedState.isCorrect);
    setChatMessages(savedState.chatMessages);
    setIsChatOpen(savedState.isChatOpen);
    setHasRetried(savedState.hasRetried);
  }, [levelId]);

  // Sincronizar cambios de estado con el almacenamiento global
  useEffect(() => {
    levelStates[levelId] = {
      selectedOption,
      showResult,
      isCorrect,
      chatMessages,
      isChatOpen,
      hasRetried,
    };
  }, [levelId, selectedOption, showResult, isCorrect, chatMessages, isChatOpen, hasRetried]);

  // Timer para mostrar animación de "escribiendo" después de 5 segundos de inactividad
  useEffect(() => {
    if (showResult || isChatOpen) {
      setShowTypingAnimation(false);
      return;
    }

    const timer = setTimeout(() => {
      setShowTypingAnimation(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [selectedOption, isChatOpen, showResult, inputMessage]);

  // Reiniciar animación cuando el usuario interactúa
  const resetTypingAnimation = () => {
    setShowTypingAnimation(false);
  };

  if (!level) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#004e9b' }}>
        <Card className="p-6">
          <p>Nivel no encontrado</p>
          <Button onClick={onBack} className="mt-4">Volver</Button>
        </Card>
      </div>
    );
  }

  const handleSelectOption = (optionIndex: number) => {
    if (!showResult) {
      setSelectedOption(optionIndex);
      resetTypingAnimation();
    }
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;

    const correct = selectedOption === level.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);
  };

  const handleContinue = () => {
    if (isCorrect) {
      // Si hubo reintento, otorgar la mitad de los puntos
      const points = hasRetried ? Math.floor(level.points / 2) : level.points;
      onComplete(points);
    } else {
      // Reiniciar el reto para volver a intentar
      setSelectedOption(null);
      setShowResult(false);
      setIsCorrect(false);
      setHasRetried(true); // Marcar que hubo un intento fallido
    }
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
        text: level.helpInfo,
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
            <Badge className="text-white" style={{ background: 'linear-gradient(to bottom, #F9E300, #ff5800)' }}>
              <Trophy className="w-3 h-3 mr-1" />
              +{level.points} pts
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full" style={{ background: 'linear-gradient(to bottom, #009fda, #004e9b)' }}>
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-[16px] text-[rgb(51,51,51)] font-bold font-normal" >
                {level.title}
              </h2>
              <p className="text-sm" style={{ color: '#333' }}>Nivel {level.id} de 7</p>
            </div>
          </div>
        </Card>

        {/* Pregunta */}
        <Card className="bg-white/95 backdrop-blur p-6">
          <div className="space-y-6">
            <div>
              <p className="text-gray-700 mb-4 font-bold text-center">{level.question}</p>
            </div>

            {/* Opciones */}
            <div className="space-y-3">
              {level.options.map((option, index) => {
                const isSelected = selectedOption === index;
                const isCorrectOption = index === level.correctAnswer;
                
                let optionClass = 'bg-white border-2 border-gray-300';
                let useGradientBorder = false;
                
                if (showResult) {
                  if (isCorrectOption) {
                    optionClass = 'bg-green-50 border-2 border-green-500';
                  } else if (isSelected && !isCorrect) {
                    optionClass = 'bg-red-50 border-2 border-red-500';
                  } else {
                    optionClass = 'bg-gray-50 border-2 border-gray-300';
                  }
                } else if (isSelected) {
                  optionClass = 'bg-blue-50 border-2';
                  useGradientBorder = true;
                }

                return (
                  <div key={index} className="relative">
                    {useGradientBorder && (
                      <div className="absolute inset-0 rounded-lg p-[2px]" style={{ background: 'linear-gradient(to bottom, #009fda, #004e9b)' }}>
                        <div className="w-full h-full bg-blue-50 rounded-lg"></div>
                      </div>
                    )}
                    <button
                      onClick={() => handleSelectOption(index)}
                      disabled={showResult}
                      className={`w-full p-4 rounded-lg text-left transition-all relative ${
                        !useGradientBorder ? optionClass : 'bg-transparent border-0'
                      } ${
                        showResult ? 'cursor-default' : 'cursor-pointer'
                      } ${!showResult && !isSelected ? 'hover:border-[#009fda]' : ''}`}
                      style={useGradientBorder ? {
                        background: 'linear-gradient(white, white) padding-box, linear-gradient(to bottom, #009fda, #004e9b) border-box',
                        border: '2px solid transparent'
                      } : undefined}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-gray-800">{option}</span>
                        {showResult && isCorrectOption && (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        )}
                        {showResult && isSelected && !isCorrect && (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>



            {/* Resultado */}
            {showResult && (
              <Alert className={isCorrect ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}>
                {isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-600" />
                )}
                <AlertDescription className={isCorrect ? 'text-green-900' : 'text-red-900'}>
                  {isCorrect ? (
                    <>
                      <span>¡Correcto! Has ganado {hasRetried ? Math.floor(level.points / 2) : level.points} puntos.</span>
                    </>
                  ) : (
                    <>
                      <span>Respuesta incorrecta. La respuesta correcta es: {level.options[level.correctAnswer]}</span>
                    </>
                  )}
                </AlertDescription>
              </Alert>
            )}

            {/* Botones de acción */}
            {!showResult ? (
              <Button
                onClick={handleSubmit}
                disabled={selectedOption === null}
                className="w-full bg-gradient-to-b hover:opacity-90 transition-all"
                style={{ background: selectedOption === null ? '#96B5D1' : 'linear-gradient(to bottom, #009fda, #004e9b)' }}
                size="lg"
              >
                Enviar respuesta
              </Button>
            ) : (
              <Button
                onClick={handleContinue}
                className={
                  isCorrect
                    ? 'w-full bg-green-600 hover:bg-green-700'
                    : 'w-full bg-gradient-to-b hover:opacity-90 transition-opacity'
                }
                style={!isCorrect ? { background: 'linear-gradient(to bottom, #009fda, #004e9b)' } : undefined}
                size="lg"
              >
                {isCorrect ? 'Continuar' : 'Volver a intentar'}
              </Button>
            )}
          </div>
        </Card>
      </div>

      {/* Chatbot flotante */}
      {!showResult && (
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
      )}
    </div>
  );
}
