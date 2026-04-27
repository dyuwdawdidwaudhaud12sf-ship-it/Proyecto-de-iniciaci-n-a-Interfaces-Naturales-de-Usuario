import Webcam from "react-webcam";
import { useRef, useState, useEffect } from "react";
import * as handTrack from 'handtrackjs';
import Texto from './Texto'

export default function EjGestos() {
  const [label, setLabel] = useState(null);
  const [AltColor, setAltColor] = useState(false); //maneja el cambio entre el color rosa (false) y el color rojo (true)

  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  const defaultParams = {
    flipHorizontal: false,
    outputStride: 16,
    imageScaleFactor: 1,
    maxNumBoxes: 20,
    iouThreshold: 0.2,
    scoreThreshold: 0.6,
    modelType: "ssd320fpnlite",
    modelSize: "large",
    bboxLineWidth: "2",
    fontSize: 17,
  };

  const runHandtrack = async () => {
    const model = await handTrack.load(defaultParams);
    console.log("Model loaded");
    setInterval(() => {
      runDetection(model);
    }, 3000);
  };

  const runDetection = async (model) => {
    if (
      typeof webcamRef.current !== "undefined" &&
      webcamRef.current !== null &&
      webcamRef.current.video.readyState === 4
    ) {
      const video = webcamRef.current.video;
      const videoWidth = webcamRef.current.video.videoWidth;
      const videoHeight = webcamRef.current.video.videoHeight;

      webcamRef.current.video.width = videoWidth;
      webcamRef.current.video.height = videoHeight;

      canvasRef.current.width = videoWidth;
      canvasRef.current.height = videoHeight;

      // Make Detections
      const predictions = await model.detect(video);
      console.log(predictions);

      /*Este trozo de codigo referente a los gestos a sido modificado, englobandolo dentro del map y usando una variable local llamada current en vez usar label directamente. 
      estos cambios se deben porque el anterior codigo, primero, tenia un desface entre gestos realizados, por lo que tardaba mas en interpretar el gesto del usuario 
      y actuar acorde a este, y ,segundo, el label se actualizaba por cada instancia creada, como ahora se ha cambiado para usar useEffect, este crea una sola instancia continua, 
      por lo que label no se actualizaba, con estos cambios, se solucionan estos dos errores*/
      predictions.map((prediction) => {
        const current = prediction.label;
        setLabel(current);


        if (current === "open") {
          console.log("scrolling down");

          window.scrollBy(0, window.innerHeight);
          setAltColor(false);
        } else if (current === "closed") {
          console.log("scrolling up");

          window.scrollBy(0, -window.innerHeight);
          setAltColor(false);
        }/*Else if donde se detecta el gesto point. en el el resto de ifs y el else, el setAltColor (que maneja cuando el color rosa cambia al color rojo alternativo) 
        es puesto como falso para que, por cada gesto o ausencia de gesto que no sea el de apuntar, se vuelva al color rosa original*/
        else if (current === "point") {
          setAltColor(true);

        } else {
          console.log("detecting...");
          setAltColor(false);

        }
      });
    }
  };
  /*Englobado en un UseEffect para prevenir problemas de varias instancias corriendo a la vez 
 lo cual provocaba conflictos y volvían este archivo inservible*/
  useEffect(() => {
    runHandtrack();
  }, []);
  return (
    <>
      <div style={{
        alignItems: 'center',
        display: 'flex',
        backgroundColor: AltColor ? "Red" : "pink",
        flexDirection: 'column',
      }}>
        <div>
          <h3> Ejemplo Detección Gestos Mano: abierta y cerrada </h3>
          <p> Tienes que conceder acceso a la webcam </p>
        </div>
        <div >
          <Webcam
            ref={webcamRef}
            style={{
              width: 100,
              height: 100,
            }}
          />
          <canvas
            ref={canvasRef}
            style={{
              width: 100,
              height: 100,
            }}
          />
        </div>
      </div>

      <Texto />



    </>
  );
}
