import React from 'react';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route, Redirect } from 'react-router-dom';

/* Importa tus estilos CSS */
import '@ionic/react/css/core.css';
import './styles/global.css';

// Importar componentes
import Menu from './components/Menu';
import MainTabs from './components/MainTabs';

setupIonicReact();

const App = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <Menu />
        <IonRouterOutlet id="main">
          <Route path="/tabs" component={MainTabs} />
          <Redirect exact from="/" to="/tabs/zapatos" />
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;