import { div } from 'framer-motion/client';
import CurvedLoop from './CurvedLoop';

function Curve(){
    return(
        <div>




<CurvedLoop 
  marqueeText="Web Designer ✦ Reactjs  ✦ PHP ✦ SQL ✦ Nodejs ✦"
  speed={2}
  curveAmount={300}
  direction="right"
  interactive
  className="custom-text-style z-9999 text-6xl"
/>


        </div>

    )
}

export default Curve