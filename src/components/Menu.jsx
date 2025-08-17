import React from 'react';
import { 
  IonMenu, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem, 
  IonIcon, 
  IonLabel 
} from '@ionic/react';
import { 
  home, 
  informationCircle, 
  mail, 
  add, 
  chatbubbles, 
  list,
  shirt,
  logIn,
  settings
} from 'ionicons/icons';

const Menu = () => {
  return (
    <IonMenu contentId="main" type="overlay">
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Menú Zapatos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          <IonItem routerLink="/zapatos" routerDirection="root">
            <IonIcon slot="start" icon={home} />
            <IonLabel>Inicio</IonLabel>
          </IonItem>
          <IonItem routerLink="/agregar-zapato" routerDirection="forward">
            <IonIcon slot="start" icon={add} />
            <IonLabel>Agregar Zapato</IonLabel>
          </IonItem>
          <IonItem routerLink="/lista-zapatos" routerDirection="forward">
            <IonIcon slot="start" icon={list} />
            <IonLabel>Mis Zapatos</IonLabel>
          </IonItem>
          <IonItem routerLink="/comentarios" routerDirection="forward">
            <IonIcon slot="start" icon={chatbubbles} />
            <IonLabel>Comentarios</IonLabel>
          </IonItem>
          <IonItem routerLink="/contacto" routerDirection="forward">
            <IonIcon slot="start" icon={mail} />
            <IonLabel>Contacto</IonLabel>
          </IonItem>
          <IonItem routerLink="/acerca-de" routerDirection="forward">
            <IonIcon slot="start" icon={informationCircle} />
            <IonLabel>Acerca de</IonLabel>
          </IonItem>
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;