import { Canvas } from "@react-three/fiber";
import {OrbitControls} from "@react-three/drei";
import {Suspense} from "react";
import {ComputerModel} from "./ComputerModel";
import { PerspectiveCamera, Stage } from "@react-three/drei";

  const ComputerModelContainer = ()=>{
    return(
        <Canvas>
            <Suspense fallback="loading...">
                <Stage environment="night" intensity={0.5}>
                   <ComputerModel/>
                </Stage>
                
                <OrbitControls enableZoom={false} autoRotate/>
                <PerspectiveCamera position={[-1, 0, 1.8]} zoom={0.8} makeDefault/>
            </Suspense>
            </Canvas>
    )
  }  
  export default ComputerModelContainer;     