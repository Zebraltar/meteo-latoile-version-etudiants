let datetime = document.querySelector(".datetime")
// Je demande à ma machine la date du jour et l'heure
let D = new Date()
let date = D.toLocaleDateString()
let heure = D.toLocaleTimeString()

datetime.innerHTML = `<h2>${date}</h2>
                <h3>${heure}</h3>`




// On va aller intérroger l'api :
let url ="https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,weather_code"

fetch(url)
.then(rep=>{return rep.json()})
.then(data=>{
    console.log(data)
    // Affiche le temps du jour
    afficheToday(data.current)
    // Change le background du body
    weatherBg(data.current.weather_code)
    afficherLaMeteoDesJoursSuivants(data.daily)
})

// Role : affiche le temps qu'il fait aujourd'hui
// Paramètre : un objet, current, les infos du temps qu'il fait actuellement
// retour : rien
function afficheToday(current){
// Je récupère la div qui a la classe css current
let div = document.querySelector(".current")
// Je construis mon petit bout de template
let template = `  <div class="picto-weather picto-${weatherAnalysis(current.weather_code)}"></div>
                <p class="tmax">${current.temperature_2m}°C</p>
                `
    
// J'injecte le template dans la div
div.innerHTML = template

}

// Role : transforme un code de temps en mot
// Paramètre : le code numérique
// Retour : le mot correspondant

function weatherAnalysis(code){
	
	if(code == 0){
		// clear sky
		return "sun"
	}else if(code >=1 && code < 45 ){
		// partialy cloudy
		return "suncloud"
	}else if(code >=45 && code < 61){
		// foggy & cloudy
		return "cloud"
	}else if((code >=61 && code < 71) ||(code >=80 && code < 85) ){
		// Rainy
		return "rain"
	}else if((code >=71 && code < 77) || (code>= 85 && code<95 )){
		// snow
		return "snow"
	}else if(code>95){
		// thunder
		return "thunder"
	}else{
		return "coucou"
	}
}

function weatherBg(code){
// Je reconstruis le nom de la classe css
let classeCSS = `bg-weather-${weatherAnalysis(code)}`
// bg-weath
// Je la donne au body
document.querySelector("body").classList.add(classeCSS)
}

function afficherLaMeteoDesJoursSuivants(daily){
// Daily est un objet avec des clés température_2m_max, temperature_2m_min, weather_code, et time, il faut à chaque fois que je prenne la même pôsition dans les tableaux pour afficher les petites cartes de demain, après demain etc.
// Je vais chercher la zone dans laquelle injecter les petites cartes
let div = document.querySelector(".carousel-daily-container")
// Pour chaque élément des tableaux :
for(let i=0; i<=6;i++){
// Je reconstruis le bout de template
// Je l'injecte dans la div
let template = `<div class="daily-weather">
<h4>${daily.time[i]}</h4>
<div class="minipicto minipicto-$(weatherAnalysis(daily.weather_code[i])}"></div>
<h3 class="tmax">${daily.temperature_2m_max[i]}°C</h3>
<h3 class="tmin">${daily.temperature_2m_max[i]}°C</h3> 
</div>`
// J'affiche chaque petite carte dans la bonne div
div.innerHTML += template
}
}