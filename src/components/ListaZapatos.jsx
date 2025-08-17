import React, { useState, useEffect } from 'react';
import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent, 
  IonImg, 
  IonItem, 
  IonLabel, 
  IonButton,
  IonButtons,
  IonMenuButton,
  useIonViewWillEnter
} from '@ionic/react';

const ListaZapatos = () => {
  const [zapatos, setZapatos] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useIonViewWillEnter(() => {
    cargarZapatos();
  });

  const cargarZapatos = () => {
    const zapatosGuardados = JSON.parse(localStorage.getItem('zapatos') || '[]');
    setZapatos(zapatosGuardados);
  };

  const eliminarZapato = (id) => {
    const nuevosZapatos = zapatos.filter(zapato => zapato.id !== id);
    localStorage.setItem('zapatos', JSON.stringify(nuevosZapatos));
    cargarZapatos();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Lista de Zapatos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          {zapatos.map(zapato => (
            <IonCard key={zapato.id}>
              {zapato.foto && <IonImg src={zapato.foto} />}
              <IonCardHeader>
                <IonCardTitle>{zapato.marca} - {zapato.modelo}</IonCardTitle>
                <IonCardSubtitle>Talla: {zapato.talla} | Precio: ${zapato.precio}</IonCardSubtitle>
              </IonCardHeader>
              <IonCardContent>
                <p>{zapato.descripcion}</p>
                <IonButton color="danger" onClick={() => eliminarZapato(zapato.id)}>
                  Eliminar
                </IonButton>
              </IonCardContent>
            </IonCard>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default ListaZapatos;