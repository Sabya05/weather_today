import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
function Result({weather_data}) {
  let[search, setSearch] = useState("");

  return (
    <>


    <div className="bg-dark text-white p-3 rounded">
        {
            weather_data.name!== undefined ?
            
            <><h3 className="bg-dark text-white p-3 rounded">{weather_data.name}</h3>

      <div className="bg-dark text-white p-3 rounded">Max Temp:{weather_data?.main?.temp_max}deg</div>
      <div className="bg-dark text-white p-3 rounded">Min Temp:{weather_data?.main?.temp_min}deg</div>

      <div className="bg-dark text-white p-3 rounded d-flex justify-content-between align-items-center">
      <div className="bg-dark text-white p-3 rounded" >
         <img src='{`https://openweathermap.org/img/wn/${weather_data.weather[0].icon}10d@2x.png`}' alt="" />
      </div>
      <div className="bg-dark text-white p-3 rounded">{weather_data.weather[0].main}</div>
      </div>
       </>
      :
      <>
      <h3 className="bg-dark text-white p-4 rounded"> No Data Found</h3>
      
      </>
        
        }
    </div>
    
    
    
    </>
  );
}export default Result;