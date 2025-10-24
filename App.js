import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    imie: '',
    nazwisko: '',
    wiek: ''
  })

  const handlerOnChange = (e) => {
      const {name, value} = e.target;
      setFormData({...formData, [name]: value});
  }

  const handlerOnSubmit = (e) => {
      e.preventDefault();
      const imie = e.target.imie.value;
      const nazwisko = e.target.nazwisko.value;
      const wiek = e.target.wiek.value;
      setFormData({
        ...formData,
        imie: imie,
        nazwisko: nazwisko,
        wiek: wiek
      })
  }

  return (
    <div>
      <form onSubmit={handlerOnSubmit} className="focus-ring-light">
          <label className="form-label">Imie: </label>
          <input className="form-text" name="imie" type="text" onChange={handlerOnChange} size="15"/><br/>
          <label className="form-label">Nazwisko: </label>
          <input className="form-textt" name="nazwisko" type="text" onChange={handlerOnChange} size="15"/><br/>
          <label className="form-label">Wiek: </label>
          <input className="form-input" name="wiek" type="number" onChange={handlerOnChange} size="3"/><br/>
          <input className="btn-dark" type="submit" value="Wyslij" />
      </form>
      <p>Imie: {formData.imie}</p>
      <p>Nazwisko: {formData.nazwisko}</p>
      <p>Wiek: {formData.wiek}</p>
    </div>
  );
}

export default App;
