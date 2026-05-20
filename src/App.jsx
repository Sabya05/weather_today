import React,{ useEffect, useState } from 'react'

import './App.css'
import Search from './search.jsx'
import Result from './result.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import axios from 'axios';


function App() {
  
  let[search, setSearch] = useState("");
    let[weather, setWeather] = useState("");


    let changesearch = (value) => {
    setSearch(value);
    }


    const searchweatherhandler = () => {
      if (search!=="") {
      axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=ca735e44da008664b577376da0b3e1f1&units=metric`)
      .then(response => {
  setWeather(response.data);
  setSearch(""); // only clear here after success if you really want
}).catch(error => {
  console.error("There was an error fetching the weather data!", error);
});



      
    }
  }

    
  return (
    <>
    <div className="d-flex justify-content-center align-items-center m-5 mb-3 ">
      <div className="bg-dark text-white max-w-md mx-auto mt-auto p-3 shadow-lg rounded">
<Search search_data={search} eventhandler={changesearch} searchweatherhandler={searchweatherhandler}/>
<Result weather_data={weather}/>
      </div>
      </div>
    </>
  )
}

export default App;
