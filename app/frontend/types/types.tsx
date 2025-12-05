// types/types.ts
import { ImageSourcePropType } from 'react-native';

export type ComponenteData = {nombre: string; imagen: ImageSourcePropType; };

export type StackParamList = {
    PresentacionPantalla: undefined;
    Formulario: undefined;
    EscanerQr: undefined; 
    DetalleUsuario: {
        userData: {
          id: string;
          cedula: string;
        };
      };
  };