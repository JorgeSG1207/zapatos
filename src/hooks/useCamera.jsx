// hooks/useCamera.js
import { useState } from 'react';
import { Camera, CameraResultType } from '@capacitor/camera';

const useCamera = () => {
  const [photo, setPhoto] = useState(null);

  const takePhoto = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri
      });
      setPhoto(image.webPath);
      return image.webPath;
    } catch (error) {
      console.error('Error al tomar la foto:', error);
      return null;
    }
  };

  return { photo, takePhoto };
};

export default useCamera;