import { useState } from 'react';
import {
  LoginPage,
  LoginForm,
  LoginFooterItem,
  LoginMainFooterBandItem,
  LoginMainFooterLinksItem,
  Button,
  ListItem
} from '@patternfly/react-core';
import {
  ExclamationCircleIcon,
  GoogleIcon,
  GithubIcon,
  DropboxIcon,
  FacebookSquareIcon,
  GitlabIcon
} from '@patternfly/react-icons';
import brandImg from '../../assets/images/LogoHT-v1.png';

import { login } from "../../api/auth.js";
import { setToken } from "../../utils/auth";
import { useNavigate } from "react-router-dom";

export const LoginPageHideShowPassword = () => {
  // Estados del formulario
  const [showHelperText, setShowHelperText] = useState(false);
  const [username, setUsername] = useState('');
  const [isValidUsername, setIsValidUsername] = useState(true);
  const [password, setPassword] = useState('');
  const [isValidPassword, setIsValidPassword] = useState(true);
  //  const [isRememberMeChecked, setIsRememberMeChecked] = useState(false);

  const navigate = useNavigate();


  // Handlers
  const handleUsernameChange = (_, value) => {
    setUsername(value);
    setIsValidUsername(true);
  };

  const handlePasswordChange = (_, value) => {
    setPassword(value);
    setIsValidPassword(true);
  };

  //  const onRememberMeClick = () => {
  //    setIsRememberMeChecked(!isRememberMeChecked);
  //  };

  const onLoginButtonClick = async (event) => {
    event.preventDefault();

    const usernameValid = !!username;
    const passwordValid = !!password;

    setIsValidUsername(usernameValid);
    setIsValidPassword(passwordValid);
    setShowHelperText(!usernameValid || !passwordValid);

    if (usernameValid && passwordValid) {
      try {
        const data = await login({ username, password });
        console.log(data.token);
        setToken(data.token); // guarda JWT
        navigate("/"); // redirige al dashboard
      } catch (err) {
        setShowHelperText(true);
        console.error(err);
      }
    }
  };


  // Componentes de footer
  //  const socialMediaLoginContent = (
  //    <>
  //      <LoginMainFooterLinksItem>
  //        <Button variant="plain" aria-label="Login with Google" icon={<GoogleIcon />} />
  //      </LoginMainFooterLinksItem>
  //      <LoginMainFooterLinksItem>
  //        <Button variant="plain" aria-label="Login with Github" icon={<GithubIcon />} />
  //      </LoginMainFooterLinksItem>
  //      <LoginMainFooterLinksItem>
  //        <Button variant="plain" aria-label="Login with Dropbox" icon={<DropboxIcon />} />
  //      </LoginMainFooterLinksItem>
  //      <LoginMainFooterLinksItem>
  //        <Button variant="plain" aria-label="Login with Facebook" icon={<FacebookSquareIcon />} />
  //      </LoginMainFooterLinksItem>
  //      <LoginMainFooterLinksItem>
  //        <Button variant="plain" aria-label="Login with Gitlab" icon={<GitlabIcon />} />
  //      </LoginMainFooterLinksItem>
  //    </>
  //  );

  const signUpForAccountMessage = (
    <LoginMainFooterBandItem>
      ¿Necesitas una cuenta? <a href="/registro">Regístrate aquí</a>
    </LoginMainFooterBandItem>
  );

  const forgotCredentials = (
    <LoginMainFooterBandItem>
      <a href="/recuperar-credenciales">¿Olvidaste tu usuario o contraseña?</a>
    </LoginMainFooterBandItem>
  );

  const footerLinks = (
    <>
      <ListItem>
        <LoginFooterItem href="/terminos">Términos de uso</LoginFooterItem>
      </ListItem>
      <ListItem>
        <LoginFooterItem href="/ayuda">Ayuda</LoginFooterItem>
      </ListItem>
      <ListItem>
        <LoginFooterItem href="/privacidad">Política de privacidad</LoginFooterItem>
      </ListItem>
    </>
  );

  // Formulario de login
  const loginForm = (
    <LoginForm
      showHelperText={showHelperText}
      helperText="Credenciales inválidas"
      helperTextIcon={<ExclamationCircleIcon />}
      usernameLabel="Usuario"
      usernameValue={username}
      onChangeUsername={handleUsernameChange}
      isValidUsername={isValidUsername}
      passwordLabel="Contraseña"
      passwordValue={password}
      isShowPasswordEnabled
      onChangePassword={handlePasswordChange}
      isValidPassword={isValidPassword}
      //      rememberMeLabel="Mantenerme conectado por 30 días"
      //      isRememberMeChecked={isRememberMeChecked}
      //      onChangeRememberMe={onRememberMeClick}
      onLoginButtonClick={onLoginButtonClick}
      loginButtonLabel="Iniciar sesión"
    />
  );

  return (
    <LoginPage
      brandImgSrc={brandImg}
      brandImgAlt="Logo de la empresa"
      backgroundImgSrc="../../assets/images/LogoHT-v1.png"
      loginTitle="Inicio de sesión"
      loginSubtitle="Ingresa tus credenciales de HubTech"
      footerListItems={footerLinks}
      textContent="Sistema de gestión"
      //      socialMediaLoginContent={socialMediaLoginContent}
      //      socialMediaLoginAriaLabel="Iniciar sesión con redes sociales"
      signUpForAccountMessage={signUpForAccountMessage}
      forgotCredentials={forgotCredentials}
    >
      {loginForm}
    </LoginPage>
  );
};


export default LoginPageHideShowPassword;