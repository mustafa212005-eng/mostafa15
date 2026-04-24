const api="2cb792cd52af4deba6c97a90a28ed963";
const inp= document.getElementById('inp')
const images= document.querySelector('.images')

const getImage = async () => {
    //make a request to openai api
const mathods = {
    method:"POST",
    Headers:{
"content-type":"application/json",
"Authorization":`Bearer ${api}`
    },
    body:JSON.stringify(
        {
            "prompt":inp,
            "in":3,
            "size":"256x256"
        }
    )
}
    const res = await fetch("https://api.PIXAZO.ai/api/generate", mathods)
//parse the response as json
const data= await res.json()
console.log(data)
}