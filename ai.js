let btn=document.querySelector("#btn");
let contant=document.querySelector("#contant");



function speek (text){
    let text_speek= new SpeechSynthesisUtterance(text)
    text_speek.rate=1
    text_speek.pitch=1
    text_speek.lang="hi-GB"
    text_speek.volume=1
    window.speechSynthesis.speak(text_speek)
}

function wishMe(){
    let day = new Date()
    let hours = day.getHours()
    if(hours>=0 && hours<12){
        speek("Good Morning sir ");
    }else if(hours>=12 && hours<16){
        speek("Good Afternoon sir")
    } else{
        speek("good evening sir")
    }
}
// window.addEventListener('load',()=>{
//     wishMe(

// })

let speechRecog = window.SpeechRecognition || window.webkitSpeechRecognition

let recog = new speechRecog()

recog.onresult=(event)=>{
    let currInd = event.resultIndex
    let transcript = event.results[currInd][0].transcript
    contant.innerText = transcript
    takeCommand(transcript.toLowerCase())
    
}

btn.addEventListener("click",()=>{
    recog.start()
})

function takeCommand(message){
  if (message.includes("hello") || message.includes("hey")){
    speek("hello sir, What can i help you ?")
  }else if (message.includes("who are you")){
    speek("i am virtual assistant , created by Ashish sir ")
  }else if (message.includes("open youtube")){
    speek(" okey sir opning youtube for you ")
    window.open("https://www.youtube.com/watch?v=6nKGHuRQbLk")
  }
  else if (message.includes("open google")){
    speek("opning google ")
    window.open("https://www.google.com/")
  }
  else if (message.includes("open facebook")){
    speek("opning facebook ")
    window.open("https://www.facebook.com/")
  } else if (message.includes("time")){

    let time = new Date().toLocaleDateString(undefined,{hour:"numeric",minute:"numeric"})
    speek(time)
  }
    
  
  else{
    let finalText = "this is what i found on internet regarding" + message.replace("moon","")
    speek(finalText)
    window.open(`https://www.google.com/search?q=${message.replace("moon","")}`,"_blank")

  }
}

