import { useEffect } from 'react'
import { useDataStore } from '../store/store.js';
import Cards from '../components/Cards.jsx';

function LodeData() {
  const myData = useDataStore((state) => state.myData);
  const lodejson = useDataStore((state) => state.lodejson);
  useEffect(() => {
    lodejson();
  }, []);

  return (
    <div className='list-product'>
      {myData.map((item) => (
        <Cards key={item.id} item={item} />
      ))}


    </div>
  )
}

export default LodeData
