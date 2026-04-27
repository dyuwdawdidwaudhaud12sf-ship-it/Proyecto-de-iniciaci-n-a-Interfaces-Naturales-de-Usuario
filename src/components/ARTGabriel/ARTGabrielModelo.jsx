import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { OrbitControls } from "@react-three/drei";

function ARTGabrielModelo() {

    const gltf = useLoader(GLTFLoader, '/Range Rover.glb')

    return (<>
        <OrbitControls />
            <ambientLight />
        <primitive object={gltf.scene} position={[0, 1, -6]} rotation={[0,1,0]} />
        </>
    )
}
export default ARTGabrielModelo