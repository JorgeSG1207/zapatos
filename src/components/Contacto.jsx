import React, { useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonToast } from '@ionic/react';

const Contacto = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [showToast, setShowToast] = useState(false);

  const enviarMensaje = () => {
    const mensajes = JSON.parse(localStorage.getItem('mensajesContacto') || '[]');
    mensajes.push({ nombre, email, mensaje, fecha: new Date().toISOString() });
    localStorage.setItem('mensajesContacto', JSON.stringify(mensajes));
    
    setNombre('');
    setEmail('');
    setMensaje('');
    setShowToast(true);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Contacto</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="floating">Nombre</IonLabel>
          <IonInput value={nombre} onIonChange={e => setNombre(e.detail.value)} />
        </IonItem>
        
        <IonItem>
          <IonLabel position="floating">Email</IonLabel>
          <IonInput type="email" value={email} onIonChange={e => setEmail(e.detail.value)} />
        </IonItem>
        
        <IonItem>
          <IonLabel position="floating">Mensaje</IonLabel>
          <IonTextarea value={mensaje} onIonChange={e => setMensaje(e.detail.value)} />
        </IonItem>
        
        <IonButton expand="block" onClick={enviarMensaje} style={{ marginTop: '20px' }}>
          Enviar Mensaje
        </IonButton>
        
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message="Mensaje enviado correctamente"
          duration={2000}
        />
      </IonContent>
    </IonPage>
  );
};

export default Contacto;