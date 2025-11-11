import axios from 'axios';
import { useState, useEffect } from 'react'

const App = () => {
  const [value, setValue] = useState('');
  const [rates, setRates] = useState({});
  const [moneda, setMoneda] = useState(null);

  const handleChange = (event) =>{
    setValue(event.target.value);
    console.log('Change: ', value)
  }

  const onSubmit = (event) => {
    event.preventDefault();
    setMoneda(value);
    console.log('Submit: ',moneda);
  }

  useEffect( () =>{
    console.log('Effect activado, la moneda es: ',moneda);
    if(moneda){
      axios.get(`https://v6.exchangerate-api.com/v6/b8431c8fac5a7a48dba6b63f/latest/${moneda}`)
      .then(response =>{
        setRates(response.data.conversion_rates)
      })
    }
  }, [moneda])

  return (
    <div>
      <form onSubmit = {onSubmit}>
        moneda: <input value={value} onChange = {handleChange}/>
        <button type = 'submit'>Buscar Divisas</button>
      </form>
      <pre>
        {JSON.stringify(rates, null, 2)}
      </pre>
    </div>
  )
}

export default App
