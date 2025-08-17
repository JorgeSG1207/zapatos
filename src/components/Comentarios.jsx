import React, { useState, useEffect } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonTextarea, IonButton, IonAvatar, IonNote } from '@ionic/react';

const Comentarios = () => {
  const [comentario, setComentario] = useState('');
  const [comentarios, setComentarios] = useState([]);

  useEffect(() => {
    const comentariosGuardados = JSON.parse(localStorage.getItem('comentarios') || '[]');
    setComentarios(comentariosGuardados);
  }, []);

  const agregarComentario = () => {
    if (!comentario.trim()) return;
    
    const nuevosComentarios = [...comentarios, {
      id: Date.now(),
      texto: comentario,
      fecha: new Date().toLocaleString()
    }];
    
    localStorage.setItem('comentarios', JSON.stringify(nuevosComentarios));
    setComentarios(nuevosComentarios);
    setComentario('');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Comentarios</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="floating">Escribe tu comentario</IonLabel>
          <IonTextarea value={comentario} onIonChange={e => setComentario(e.detail.value)} />
        </IonItem>
        
        <IonButton expand="block" onClick={agregarComentario} style={{ marginTop: '10px' }}>
          Publicar Comentario
        </IonButton>
        
        <IonList>
          {comentarios.map((comentario, index) => (
            <IonItem key={comentario.id}>
              <IonAvatar slot="start">
                <img src={`https://i.pravatar.cc/150?img=${index % 10}`} alt="avatar" />
              </IonAvatar>
              <IonLabel>
                <h3>Usuario Anónimo</h3>
                <p>{comentario.texto}</p>
                <IonNote>{comentario.fecha}</IonNote>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Comentarios;