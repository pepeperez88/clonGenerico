import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Rocket, IdCard, User, LogIn } from 'lucide-react';
import { User as UserType } from '../types/game';
import { storageUtils } from '../utils/storage';
import logo from 'figma:asset/e99a65ff831c52fcd4e061ab5e03f81ab2db23c2.png';

interface RegistrationScreenProps {
  qrCode: string;
  onRegister: (user: UserType) => void;
}

export function RegistrationScreen({ qrCode, onRegister }: RegistrationScreenProps) {
  const [formData, setFormData] = useState({
    documentId: '',
    firstName: '',
    lastName: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [resumeDocumentId, setResumeDocumentId] = useState('');
  const [resumeError, setResumeError] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Función para formatear documento con puntos
  const formatDocumentId = (value: string): string => {
    // Remover todo excepto números
    const numbers = value.replace(/\D/g, '');
    // Agregar puntos cada 3 dígitos de derecha a izquierda
    return numbers.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  // Función para remover formato (solo números)
  const unformatDocumentId = (value: string): string => {
    return value.replace(/\D/g, '');
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    const cleanDocId = unformatDocumentId(formData.documentId.trim());
    if (!cleanDocId) {
      newErrors.documentId = 'El documento de identidad es requerido';
    } else if (cleanDocId.length < 6) {
      newErrors.documentId = 'El documento debe tener al menos 6 caracteres';
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'El nombre es requerido';
    } else if (formData.firstName.length < 2) {
      newErrors.firstName = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'El apellido es requerido';
    } else if (formData.lastName.length < 2) {
      newErrors.lastName = 'El apellido debe tener al menos 2 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      const newUser: UserType = {
        id: `user-${Date.now()}`,
        documentId: unformatDocumentId(formData.documentId.trim()),
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        score: 0,
        completedLevels: [],
        qrCode,
        registeredAt: new Date().toISOString()
      };

      onRegister(newUser);
    }
  };

  const handleChange = (field: string, value: string) => {
    // Si es el campo documentId, aplicar formato con puntos
    const formattedValue = field === 'documentId' ? formatDocumentId(value) : value;
    setFormData(prev => ({ ...prev, [field]: formattedValue }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleResumeExperience = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!resumeDocumentId.trim()) {
      setResumeError('El documento de identidad es requerido');
      return;
    }

    const allUsers = storageUtils.getAllUsers();
    const cleanDocumentId = unformatDocumentId(resumeDocumentId.trim());
    const existingUser = allUsers.find(u => u.documentId === cleanDocumentId);

    if (existingUser) {
      onRegister(existingUser);
    } else {
      setResumeError('No se encontró un usuario con este documento. Por favor regístrate primero.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 gap-6" style={{ backgroundColor: '#004e9b' }}>
      <div className="flex justify-center">
        <img src={logo} alt="Logo" className="h-8 w-auto" />
      </div>
      
      <Card className="w-full max-w-md bg-white/95 backdrop-blur p-8 space-y-6">
        <div className="text-center space-y-4">
          <h2 style={{ color: '#004e9b' }}>
            Registro para participar en la experiencia
          </h2>
          
          <p className="text-gray-600">
            Completa tus datos para comenzar la experiencia
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-green-800 text-sm">
              ✓ Código QR escaneado exitosamente
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="documentId" className="flex items-center gap-2 text-gray-700">
              <IdCard className="w-4 h-4" />
              Documento de Identidad
            </Label>
            <Input
              id="documentId"
              type="text"
              placeholder="Ingresa tu documento"
              value={formData.documentId}
              onChange={(e) => handleChange('documentId', e.target.value)}
              className={errors.documentId ? 'border-red-500' : 'registration-input'}
            />
            {errors.documentId && (
              <p className="text-red-500 text-sm">{errors.documentId}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="firstName" className="flex items-center gap-2 text-gray-700">
              <User className="w-4 h-4" />
              Nombre
            </Label>
            <Input
              id="firstName"
              type="text"
              placeholder="Ingresa tu nombre"
              value={formData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              className={errors.firstName ? 'border-red-500' : 'registration-input'}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm">{errors.firstName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName" className="flex items-center gap-2 text-gray-700">
              <User className="w-4 h-4" />
              Apellido
            </Label>
            <Input
              id="lastName"
              type="text"
              placeholder="Ingresa tu apellido"
              value={formData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              className={errors.lastName ? 'border-red-500' : 'registration-input'}
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm">{errors.lastName}</p>
            )}
          </div>

          <Button 
            type="submit"
            className="w-full bg-gradient-to-b hover:opacity-90 transition-opacity"
            style={{ 
              background: 'linear-gradient(to bottom, #009fda, #004e9b)',
              boxShadow: '4px 4px 4px rgba(0, 0, 0, 0.25)'
            }}
            size="lg"
          >
            <Rocket className="w-5 h-5 mr-2" />
            Comenzar experiencia
          </Button>
        </form>

        <div style={{ marginTop: '-12px' }}>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              variant="outline"
              className="w-full border-2 transition-all"
              style={{ 
                borderColor: '#009fda',
                color: '#004e9b',
                boxShadow: '4px 4px 4px rgba(0, 0, 0, 0.25)'
              }}
              size="lg"
              onClick={() => {
                setResumeDocumentId('');
                setResumeError('');
              }}
            >
              <LogIn className="w-5 h-5 mr-2" />
              Continuar experiencia
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle style={{ color: '#004e9b' }}>Continuar Experiencia</DialogTitle>
              <DialogDescription>
                Ingresa tu documento de identidad para continuar por el recorrido de la experiencia
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleResumeExperience} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resumeDocumentId" className="flex items-center gap-2 text-gray-700">
                  <IdCard className="w-4 h-4" />
                  Documento de Identidad
                </Label>
                <Input
                  id="resumeDocumentId"
                  type="text"
                  placeholder="Ingresa tu documento"
                  value={resumeDocumentId}
                  onChange={(e) => {
                    setResumeDocumentId(formatDocumentId(e.target.value));
                    setResumeError('');
                  }}
                  className={resumeError ? 'border-red-500' : 'registration-input'}
                />
                {resumeError && (
                  <p className="text-red-500 text-sm">{resumeError}</p>
                )}
              </div>
              <Button 
                type="submit"
                className="w-full bg-gradient-to-b hover:opacity-90 transition-opacity"
                style={{ 
                  background: 'linear-gradient(to bottom, #009fda, #004e9b)',
                  boxShadow: '4px 4px 4px rgba(0, 0, 0, 0.25)'
                }}
              >
                <LogIn className="w-5 h-5 mr-2" />
                Continuar
              </Button>
            </form>
          </DialogContent>
        </Dialog>
        </div>

        <p className="text-center text-xs text-gray-500" style={{ marginTop: '24px' }}>
          Al registrarte aceptas participar en la experiencia Mercantil | De la Moneda al Click | Evolución Digital
        </p>
      </Card>
    </div>
  );
}
