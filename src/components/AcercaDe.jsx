import React from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/react';

const AcercaDe = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Acerca de</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Zapatos App</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>Versión 1.0.0</p>
            <p>Esta aplicación fue desarrollada como parte de la evaluación del tercer parcial.</p>
            <p>Permite gestionar tu colección de zapatos, agregando fotos, descripciones y más.</p>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default AcercaDe;