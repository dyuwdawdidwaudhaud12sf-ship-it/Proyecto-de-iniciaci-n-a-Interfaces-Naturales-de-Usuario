import { Canvas} from "@react-three/fiber";
import XrTorus from './XrTorus';
import { ARButton, XR } from "@react-three/xr"

function EjAR(){


    return(
        <>
            <ARButton/>
            <Canvas style={{width: '100vw', height: '108vh'}}>
                <XR>

                    <XrTorus />
                   
                </XR>
            </Canvas>
        </>
)

}

export default EjAR;