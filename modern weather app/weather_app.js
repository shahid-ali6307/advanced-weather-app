const url=`https://api.openweathermap.org/data/2.5/weather?q=&appid=2bfe0c8af90fd6191ec6bc2aae0bd590&units=metric`
const hourlyurl=`https://api.openweathermap.org/data/2.5/forecast?q=&appid=2bfe0c8af90fd6191ec6bc2aae0bd590&units=metric`;

const cityinput=document.getElementById("cityinput");
const searchbtn=document.getElementById("searchbtn");
const cityname=document.getElementById("city-name");
const temp=document.getElementById("temperature");
const description=document.getElementById("description");
const humidity=document.getElementById("humidity");
const windspeed=document.getElementById("wind-speed");
const weathericon=document.getElementById("weather-icon");
const toggle=document.getElementById("themetoggle");
const currentweather=document.querySelector(".current-weather");
const hour=document.querySelector(".hourly-container");
const hourlyforcast=document.querySelector(".hourly-forecast");
const body=document.body;


//this is for dark mode and light mode...........
toggle.addEventListener("click",()=>{
    
    body.classList.toggle("dark-mode"); //it will change the id of the themetoggle to dark-mode and we have designed the dark mode thing in our css


    //we wiil change the icon of moon with a sun icon............
    if(body.classList.contains("dark-mode")){
        toggle.textContent="🌞";
    }
    else{
        toggle.textContent="🌙";
    }

})


// now we will wok on what user typed in search and what will happen after clicking the search button..........

searchbtn.addEventListener("click",()=>{
    const city=cityinput.value.trim();

    if(city===""){
        alert("Please,enter a valid city-name....");
        return;
    } 
 
      fetchweather(city); // calling the fetching wala function..........
      hourlyforecaste(city);
      
})



// now we will fetch the data of weather from the api by making a function

function fetchweather(city){
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=2bfe0c8af90fd6191ec6bc2aae0bd590&units=metric`;
    
    
    fetch(url) //here we are giving request to the API.......

    .then((response)=>{
        return response.json()})   //here we are converting the response into .json file........

    .then((data)=>{
          
        
        //we are getting each data we needed from the data list ................
        const citynamevalue=data.name;
          const citytemp=data.main.temp;
          const citydescr=data.weather[0].description;
          const cityhum=data.main.humidity;
          const citywind=data.wind.speed;
          const iconcode=data.weather[0].icon;
          const iconurl=`https://openweathermap.org/img/wn/${iconcode}.png`;

         //we will now change the data into the UI........
         cityname.textContent=citynamevalue;
         temp.textContent=`${citytemp}C`;
         description.textContent=`${citydescr}`;
         humidity.textContent=`${cityhum}%`;
         windspeed.textContent=`${citywind}m/s`;
         weathericon.src=iconurl;


         //making the weather container visible.........
         currentweather.style.display="block";

        //  const weathercondition=data.list[0].weather[0].description.toLowerCase();
        //   console.log(weathercondition);
         fetchweeklydata(data.coord.lat,data.coord.lon)
        // updatebackground(weathercondition);

    })
    
    .catch((error)=>{
        console.error("Error in fetching weather data",error);
    }
    )
}

//now we will do hourly forecast by making a function 
function hourlyforecaste(city)
{
    const url1=`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=2bfe0c8af90fd6191ec6bc2aae0bd590&units=metric`;
    

    fetch(url1)
    .then((response)=>{
        return response.json();
    })
    .then((data)=>{
        displayhourlyforcaste(data);
    })
    .catch((error)=>{
        console.error("Error in fetching weather data",error);
    })
}


//here we will display the data of horlyfocaste by using a function..........

function displayhourlyforcaste(data)
{
    // console.log(hour);
    hour.innerHTML="";//to remove all the previos data......

    for(let i=0;i<6;i++)//it will show the next 6 hours.........
    {

        const hourdata=data.list[i];  // get the weather for that hour.........

        //the API gives timestamps in UNIX format(seconds) we will convert it into readable data.......

        const time=new Date(hourdata.dt*1000).toLocaleTimeString([],{//the new dae(.....) --> convert it into HH:MM type........
            hour:'2-digit',                   //ex.....unix timestamps-->1708603200
            minute:'2-digit'                    //       formatted time-->10:00 PM
        });

         const tempi=hourdata.main.temp;
         const iconcodeh=hourdata.weather[0].icon;
         const urlh=`https://openweathermap.org/img/wn/${iconcodeh}.png`;

         //creating an element dinamically...........
         const hourdiv=document.createElement("div");
         hourdiv.classList.add("hour");


         //writing HTML for our hourly container dynamically.........
         hourdiv.innerHTML=`
         <p>${time}</p>
         <img src="${urlh}" alt="weather">
         <p> ${tempi} C </p>
         `;
         

         //appending the changes...........
         hour.appendChild(hourdiv);


         hour.style.display="flex";
         hourlyforcast.style.display="flex";
         
    }
}


// now we will fetch the weekly data from the API..........

async function fetchweeklydata(lat,lon)
{
    const urlw=`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=2bfe0c8af90fd6191ec6bc2aae0bd590`;

    try{
        const response=await fetch(urlw);
        const data=await response.json();
         
        console.log(data);
        displayweekly(data);
    }
    catch(error)
    {
        console.error("Error in fetching the data...",error);
    }
}

// now we will write function to display weekly forecast........

function displayweekly(data)
{
    const weeklycontainer=document.querySelector(".weekly-container");
    weeklycontainer.innerHTML="";
    
    // making an object to store weekly data..........
       const dailydata={};

    // looping to get data of 5 days...........
    data.list.forEach((item) => {
        const date=item.dt_txt.split(" ")[0];//extracting date........

        if(!dailydata[date]){
            dailydata[date]={
                temp:item.main.temp,
                icon:item.weather[0].icon,
                description:item.weather[0].description,
            };
        }
    });


       //console.log(dailydata);
    //convert th data stored in dailydata to show over the UI...........

    Object.keys(dailydata).forEach((date)=>{
        let daydiv=document.createElement("div");//creating a html dynamically............
        daydiv.classList.add("day");//creating the css dynamically.............


        const {temp,icon,description}=dailydata[date];

        daydiv.innerHTML=`
        <p>${new Date(date).toLocaleDateString("en-US",{weekday:"long"})}</p>
        <img src="https://openweathermap.org/img/wn/${icon}.png" alt="weather icon">
        <p>${temp} C</p>
        <p>${description}</p>
        `

        weeklycontainer.appendChild(daydiv);
       
        const weeklyfor=document.querySelector(".weekly-forecast");

        weeklyfor.style.display="block";




    })


}


//we are adding new features we will change the background ......
function updatebackground(weathercondition)
{
    const app=document.querySelector(".app");

    if(weathercondition.includes("clear"))
        app.style.backgroundImage="url('sunny.jpg')";

    else if(weathercondition.includes("clouds"))
        app.style.backgroundImage="url('cloud.jpg')";

    else if(weathercondition.includes("rain"))
        app.style.backgroundImage="url('rain.jpg')";

    else if(weathercondition.includes("snow"))
        app.style.backgroundImage="url('snow.jpg')";

    else
    app.style.background="rgba(255, 255, 255, 0.1)";

    app.style.backgroundSize="cover";
    app.style.backgroundPosition="cover";
    app.style.transition="background 0.5s ease-in-out";
}