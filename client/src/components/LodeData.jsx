import {useEffect} from 'react'
import {useDataStore } from '../store/store.js';

function LodeData() {
  const myData = useDataStore((state) => state.myData);
  const lodejson = useDataStore((state) => state.lodejson);
    useEffect(() => {
      lodejson();
  }, []);

  return (
    <div>
        <h1>data lodeing seccssfuly</h1>
        <p>{JSON.stringify(myData ,null ,2)}</p>
  
    </div>
  )
}

export default LodeData
