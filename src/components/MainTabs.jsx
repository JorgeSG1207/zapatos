import React from 'react';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet } from '@ionic/react';
import { Route, Redirect } from 'react-router-dom';
import { home, add, list, chatbubbles, person } from 'ionicons/icons';
import Zapatos from './Zapatos';
import AgregarZapato from './AgregarZapato';
import ListaZapatos from './ListaZapatos';
import Comentarios from './Comentarios';
import Contacto from './Contacto';
import AcercaDe from './AcercaDe';

const MainTabs = () => {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route path="/tabs/zapatos" component={Zapatos} exact />
        <Route path="/tabs/agregar-zapato" component={AgregarZapato} exact />
        <Route path="/tabs/lista-zapatos" component={ListaZapatos} exact />
        <Route path="/tabs/comentarios" component={Comentarios} exact />
        <Route path="/tabs/contacto" component={Contacto} exact />
        <Route path="/tabs/acerca-de" component={AcercaDe} exact />
        <Route path="/tabs" render={() => <Redirect to="/tabs/zapatos" />} exact />
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        <IonTabButton tab="zapatos" href="/tabs/zapatos">
          <IonIcon icon={home} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>
        <IonTabButton tab="agregar" href="/tabs/agregar-zapato">
          <IonIcon icon={add} />
          <IonLabel>Agregar</IonLabel>
        </IonTabButton>
        <IonTabButton tab="lista" href="/tabs/lista-zapatos">
          <IonIcon icon={list} />
          <IonLabel>Mis Zapatos</IonLabel>
        </IonTabButton>
        <IonTabButton tab="comentarios" href="/tabs/comentarios">
          <IonIcon icon={chatbubbles} />
          <IonLabel>Comentarios</IonLabel>
        </IonTabButton>
        <IonTabButton tab="mas" href="/tabs/acerca-de">
          <IonIcon icon={person} />
          <IonLabel>Más</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
};

export default MainTabs;