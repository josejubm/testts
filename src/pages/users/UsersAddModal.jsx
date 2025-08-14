import React, { useState } from 'react';
import {
  Modal,
  ModalVariant,
  Button,
  Form,
  FormGroup,
  TextInput,
  Select,
  SelectOption,
  SelectVariant,
  Checkbox,
  Alert,
  AlertGroup,
  AlertActionCloseButton,
  Spinner,
  InputGroup,
  TextInputGroup,
  TextInputGroupMain,
  TextInputGroupUtilities,
  ButtonVariant
} from '@patternfly/react-core';
import { EyeIcon, EyeSlashIcon } from '@patternfly/react-icons';

// Podrías mover esto a un archivo de constantes
const USER_ROLES = [
  { value: 'admin', label: 'Administrador' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Visualizador' }
];

const PASSWORD_STRENGTH = [
  { text: 'Mínimo 8 caracteres', validator: (pwd) => pwd.length >= 8 },
  { text: 'Al menos una mayúscula', validator: (pwd) => /[A-Z]/.test(pwd) },
  { text: 'Al menos un número', validator: (pwd) => /[0-9]/.test(pwd) },
  { text: 'Carácter especial', validator: (pwd) => /[!@#$%^&*]/.test(pwd) }
];

const UserAddModal = ({ onUserAdded }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [alerts, setAlerts] = useState([]);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: '',
    notifications: false,
    terms: false
  });

  const [errors, setErrors] = useState({});

  const handleModalToggle = () => {
    setIsModalOpen(!isModalOpen);
    if (isModalOpen) {
      // Resetear al cerrar
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
        role: '',
        notifications: false,
        terms: false
      });
      setErrors({});
      setAlerts([]);
    }
  };

  const addAlert = (title, variant, description) => {
    setAlerts(prev => [...prev, { 
      title, 
      variant, 
      description,
      key: new Date().getTime()
    }]);
  };

  const removeAlert = (key) => {
    setAlerts(prev => prev.filter(alert => alert.key !== key));
  };

  const handleInputChange = (value, name) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    // Limpiar error si existe
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateField = (name, value) => {
    const newErrors = { ...errors };
    
    switch (name) {
      case 'firstName':
        if (!value.trim()) newErrors.firstName = 'Nombre es requerido';
        break;
      case 'lastName':
        if (!value.trim()) newErrors.lastName = 'Apellido es requerido';
        break;
      case 'email':
        if (!value) {
          newErrors.email = 'Email es requerido';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = 'Email no válido';
        }
        break;
      case 'username':
        if (!value.trim()) newErrors.username = 'Usuario es requerido';
        else if (value.length < 4) newErrors.username = 'Mínimo 4 caracteres';
        break;
      case 'password':
        case 'confirmPassword':
          // Validación especial para contraseñas
          if (!value) {
            newErrors[name] = 'Contraseña es requerida';
          } else if (value.length < 8) {
            newErrors[name] = 'Mínimo 8 caracteres';
          } else if (name === 'confirmPassword' && value !== formData.password) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
          }
          break;
      case 'role':
        if (!value) newErrors.role = 'Rol es requerido';
        break;
      case 'terms':
        if (!value) newErrors.terms = 'Debes aceptar los términos';
        break;
    }

    setErrors(newErrors);
    return !newErrors[name];
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = {};
    
    Object.keys(formData).forEach(key => {
      if (!validateField(key, formData[key])) {
        isValid = false;
      }
    });

    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      addAlert('Por favor corrige los errores en el formulario', 'danger');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Aquí iría la llamada a tu API
      const response = await mockApiCall(formData);
      
      addAlert('Usuario creado exitosamente', 'success');
      onUserAdded(response.user);
      setTimeout(handleModalToggle, 1500);
    } catch (error) {
      addAlert('Error al crear usuario', 'danger', error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Función simulada para la llamada a la API
  const mockApiCall = (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ 
          success: true, 
          user: { 
            id: Math.random().toString(36).substr(2, 9),
            ...data 
          } 
        });
      }, 1500);
    });
  };

  const passwordStrength = PASSWORD_STRENGTH.map(rule => ({
    ...rule,
    isValid: rule.validator(formData.password)
  }));

  return (
    <>
      <Button variant="primary" onClick={handleModalToggle}>
        Registrar Usuario
      </Button>

      <Modal
        variant={ModalVariant.medium}
        title="Registro de Nuevo Usuario"
        isOpen={isModalOpen}
        onClose={handleModalToggle}
        aria-labelledby="user-registration-modal"
        actions={[
          <Button 
            key="confirm" 
            variant="primary" 
            onClick={handleSubmit}
            isDisabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Spinner isInline diameter="16px" /> Registrando...
              </>
            ) : 'Registrar'}
          </Button>,
          <Button 
            key="cancel" 
            variant="link" 
            onClick={handleModalToggle}
            isDisabled={isSubmitting}
          >
            Cancelar
          </Button>
        ]}
      >
        <Form onSubmit={handleSubmit}>
          <AlertGroup isToast isLiveRegion>
            {alerts.map((alert) => (
              <Alert
                key={alert.key}
                variant={alert.variant}
                title={alert.title}
                actionClose={
                  <AlertActionCloseButton
                    onClose={() => removeAlert(alert.key)}
                  />
                }
                timeout={alert.variant === 'success' ? 5000 : null}
              >
                {alert.description}
              </Alert>
            ))}
          </AlertGroup>

          <FormGroup
            label="Nombre"
            isRequired
            fieldId="firstName"
            validated={errors.firstName ? 'error' : 'default'}
            helperTextInvalid={errors.firstName}
          >
            <TextInput
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={(value) => handleInputChange(value, 'firstName')}
              validated={errors.firstName ? 'error' : 'default'}
              onBlur={() => validateField('firstName', formData.firstName)}
              aria-describedby="firstName-helper"
            />
          </FormGroup>

          <FormGroup
            label="Apellido"
            isRequired
            fieldId="lastName"
            validated={errors.lastName ? 'error' : 'default'}
            helperTextInvalid={errors.lastName}
          >
            <TextInput
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={(value) => handleInputChange(value, 'lastName')}
              validated={errors.lastName ? 'error' : 'default'}
              onBlur={() => validateField('lastName', formData.lastName)}
            />
          </FormGroup>

          <FormGroup
            label="Email"
            isRequired
            fieldId="email"
            validated={errors.email ? 'error' : 'default'}
            helperTextInvalid={errors.email}
          >
            <TextInput
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={(value) => handleInputChange(value, 'email')}
              validated={errors.email ? 'error' : 'default'}
              onBlur={() => validateField('email', formData.email)}
            />
          </FormGroup>

          <FormGroup
            label="Nombre de Usuario"
            isRequired
            fieldId="username"
            validated={errors.username ? 'error' : 'default'}
            helperTextInvalid={errors.username}
            helperText="Mínimo 4 caracteres"
          >
            <TextInput
              id="username"
              name="username"
              value={formData.username}
              onChange={(value) => handleInputChange(value, 'username')}
              validated={errors.username ? 'error' : 'default'}
              onBlur={() => validateField('username', formData.username)}
            />
          </FormGroup>

          <FormGroup
            label="Contraseña"
            isRequired
            fieldId="password"
            validated={errors.password ? 'error' : 'default'}
            helperTextInvalid={errors.password}
          >
            <InputGroup>
              <TextInput
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(value) => handleInputChange(value, 'password')}
                validated={errors.password ? 'error' : 'default'}
                onBlur={() => validateField('password', formData.password)}
              />
              <Button
                variant="control"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
              </Button>
            </InputGroup>
            
            {formData.password && (
              <div className="pf-c-form__helper-text">
                <p>Requisitos de contraseña:</p>
                <ul>
                  {passwordStrength.map((rule, index) => (
                    <li 
                      key={index} 
                      style={{ color: rule.isValid ? 'green' : 'gray' }}
                    >
                      {rule.isValid ? '✓' : '•'} {rule.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </FormGroup>

          <FormGroup
            label="Confirmar Contraseña"
            isRequired
            fieldId="confirmPassword"
            validated={errors.confirmPassword ? 'error' : 'default'}
            helperTextInvalid={errors.confirmPassword}
          >
            <InputGroup>
              <TextInput
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(value) => handleInputChange(value, 'confirmPassword')}
                validated={errors.confirmPassword ? 'error' : 'default'}
                onBlur={() => validateField('confirmPassword', formData.confirmPassword)}
              />
              <Button
                variant="control"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showConfirmPassword ? <EyeSlashIcon /> : <EyeIcon />}
              </Button>
            </InputGroup>
          </FormGroup>

          <FormGroup
            label="Rol"
            isRequired
            fieldId="role"
            validated={errors.role ? 'error' : 'default'}
            helperTextInvalid={errors.role}
          >
            <Select
              variant={SelectVariant.single}
              isOpen={isRoleOpen}
              onToggle={() => setIsRoleOpen(!isRoleOpen)}
              onSelect={(event, value) => {
                handleInputChange(value, 'role');
                setIsRoleOpen(false);
              }}
              selections={formData.role}
              placeholderText="Seleccionar rol"
              validated={errors.role ? 'error' : 'default'}
              onBlur={() => validateField('role', formData.role)}
            >
              {USER_ROLES.map((role) => (
                <SelectOption 
                  key={role.value} 
                  value={role.value}
                  description={role.value === 'admin' ? 'Acceso completo' : role.value === 'editor' ? 'Puede editar contenido' : 'Solo lectura'}
                >
                  {role.label}
                </SelectOption>
              ))}
            </Select>
          </FormGroup>

          <FormGroup fieldId="notifications">
            <Checkbox
              id="notifications"
              name="notifications"
              label="Recibir notificaciones por email"
              isChecked={formData.notifications}
              onChange={(checked) => setFormData(prev => ({ ...prev, notifications: checked }))}
              aria-label="Recibir notificaciones por email"
            />
          </FormGroup>

          <FormGroup
            fieldId="terms"
            validated={errors.terms ? 'error' : 'default'}
            helperTextInvalid={errors.terms}
          >
            <Checkbox
              id="terms"
              name="terms"
              label={
                <>
                  Acepto los <a href="#terms">términos y condiciones</a>
                </>
              }
              isChecked={formData.terms}
              onChange={(checked) => {
                setFormData(prev => ({ ...prev, terms: checked }));
                if (errors.terms) {
                  setErrors(prev => ({ ...prev, terms: '' }));
                }
              }}
              aria-describedby="terms-helper"
            />
          </FormGroup>
        </Form>
      </Modal>
    </>
  );
};

export default UserAddModal;