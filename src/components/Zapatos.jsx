import React from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton } from '@ionic/react';

const Zapatos = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Zapatos App</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>Bienvenido a Zapatos App</h2>
        <p>La mejor aplicación para gestionar tu colección de zapatos.</p>
        <p>Usa el menú lateral o las pestañas inferiores para navegar.</p>
      </IonContent>
    </IonPage>
  );
};

export default Zapatos;