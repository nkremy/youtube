export const API_KEY = 'AIzaSyAJ2mArs6jbgj3wY8H1WQ-L1mLVEwWcSAo';
export const value_converter = (nombre)=>{
    if(nombre>=1000000){
        return Math.floor(nombre/1000000)+" M";
    }else if(nombre>=1000) {
        return  Math.floor(nombre/1000) + " k";
    }else{
        return nombre;
    }
}

