import { Canvas} from "@react-three/fiber";
import { ARButton, XR } from "@react-three/xr"
import ARTGabrielModelo from './ARTGabrielModelo';

function ARTGabrielHolder(){


    return(
        <>
            <ARButton/>
            <Canvas style={{width: '100vw', height: '108vh'}}>
                <XR>
                   <ARTGabrielModelo/>
                </XR>
            </Canvas>
        </>
)

}

export default ARTGabrielHolder;