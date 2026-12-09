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