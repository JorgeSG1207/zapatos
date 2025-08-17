import React, { useState } from 'react';
import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonButton, 
  IonInput, 
  IonItem, 
  IonLabel, 
  IonTextarea, 
  IonImg, 
  IonFab, 
  IonFabButton, 
  IonIcon, 
  IonToast,
  IonButtons,
  IonMenuButton,
  useIonRouter
} from '@ionic/react';
import { camera } from 'ionicons/icons';
import useCamera from '../hooks/useCamera';

const AgregarZapato = () => {
  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [talla, setTalla] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [errors, setErrors] = useState({});
  const { photo, takePhoto } = useCamera();
  const router = useIonRouter();

  const validarFormulario = () => {
    const nuevosErrores = {};
    
    if (!marca.trim()) nuevosErrores.marca = 'La marca es requerida';
    if (!modelo.trim()) nuevosErrores.modelo = 'El modelo es requerido';
    if (!talla.trim()) nuevosErrores.talla = 'La talla es requerida';
    if (!precio.trim()) nuevosErrores.precio = 'El precio es requerido';
    if (!descripcion.trim()) nuevosErrores.descripcion = 'La descripción es requerida';
    if (!photo) nuevosErrores.photo = 'Debes tomar una foto del zapato';
    
    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

const guardarZapato = () => {
  if (!validarFormulario()) {
    setToastMessage('Por favor completa todos los campos');
    setShowToast(true);
    return;
  }

  const nuevosZapatos = JSON.parse(localStorage.getItem('zapatos') || '[]');
  
  nuevosZapatos.push({
    id: Date.now(),
    marca,
    modelo,
    talla,
    descripcion,
    precio,
    foto: photo
  });
  
  localStorage.setItem('zapatos', JSON.stringify(nuevosZapatos));
  
  setToastMessage('Zapato guardado correctamente');
  setShowToast(true);
  
  // Redirección con estado para forzar recarga
  router.push('/tabs/lista-zapatos', 'root', 'replace');
};

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Agregar Zapato</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="floating">Marca *</IonLabel>
          <IonInput 
            value={marca} 
            onIonChange={e => setMarca(e.detail.value)} 
            className={errors.marca ? 'ion-invalid' : ''}
          />
          {errors.marca && <IonLabel color="danger" slot="error">{errors.marca}</IonLabel>}
        </IonItem>
        
        <IonItem>
          <IonLabel position="floating">Modelo *</IonLabel>
          <IonInput 
            value={modelo} 
            onIonChange={e => setModelo(e.detail.value)} 
            className={errors.modelo ? 'ion-invalid' : ''}
          />
          {errors.modelo && <IonLabel color="danger" slot="error">{errors.modelo}</IonLabel>}
        </IonItem>
        
        <IonItem>
          <IonLabel position="floating">Talla *</IonLabel>
          <IonInput 
            type="number" 
            value={talla} 
            onIonChange={e => setTalla(e.detail.value)} 
            className={errors.talla ? 'ion-invalid' : ''}
          />
          {errors.talla && <IonLabel color="danger" slot="error">{errors.talla}</IonLabel>}
        </IonItem>
        
        <IonItem>
          <IonLabel position="floating">Precio *</IonLabel>
          <IonInput 
            type="number" 
            value={precio} 
            onIonChange={e => setPrecio(e.detail.value)} 
            className={errors.precio ? 'ion-invalid' : ''}
          />
          {errors.precio && <IonLabel color="danger" slot="error">{errors.precio}</IonLabel>}
        </IonItem>
        
        <IonItem>
          <IonLabel position="floating">Descripción *</IonLabel>
          <IonTextarea 
            value={descripcion} 
            onIonChange={e => setDescripcion(e.detail.value)} 
            className={errors.descripcion ? 'ion-invalid' : ''}
          />
          {errors.descripcion && <IonLabel color="danger" slot="error">{errors.descripcion}</IonLabel>}
        </IonItem>
        
        {photo && (
          <IonItem>
            <IonImg src={photo} style={{ height: '200px', margin: '0 auto' }} />
          </IonItem>
        )}
        
        {errors.photo && (
          <IonItem lines="none">
            <IonLabel color="danger">{errors.photo}</IonLabel>
          </IonItem>
        )}
        
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={takePhoto}>
            <IonIcon icon={camera} />
          </IonFabButton>
        </IonFab>
        
        <IonButton 
          expand="block" 
          onClick={guardarZapato} 
          style={{ marginTop: '20px' }}
        >
          Guardar Zapato
        </IonButton>
        
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={2000}
        />
      </IonContent>
    </IonPage>
  );
};

export default AgregarZapato;