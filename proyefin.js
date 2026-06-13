const estilos = `
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

body{
   .whisper-regular {
  font-family: "Whisper", cursive;
  font-weight: 400;
  font-style: normal;
}

header{
    background:#ff69b4;
    color:white;
    padding:20px;
    text-align:center;
}

.logo{
    font-size:2rem;
    font-weight:700;
    margin-bottom:15px;
}

.datos{
    background:white;
    color:#333;
    padding:20px;
    margin:20px auto;
    max-width:700px;
    border-radius:10px;
    box-shadow:0 3px 10px rgba(0,0,0,.1);
}

.datos h2{
    margin-bottom:10px;
    color:#ff69b4;
}

nav{
    margin-top:15px;
}

nav a{
    color:white;
    text-decoration:none;
    margin:0 15px;
    font-weight:600;
    transition:.3s;
}

nav a:hover{
    color:#ffe4f2;
}

.hero{
    text-align:center;
    padding:60px 20px;
    background:linear-gradient(135deg,#ffb6c1,#ffc0cb);
    color:white;
}

.hero h1{
    font-size:3rem;
    margin-bottom:15px;
}

.hero p{
    max-width:800px;
    margin:auto;
}

.cards{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
    gap:25px;
    padding:40px;
}

.card{
    background:white;
    border-radius:15px;
    overflow:hidden;
    box-shadow:0 5px 15px rgba(0,0,0,.1);
    text-align:center;
    transition:.3s;
}

.card:hover{
    transform:translateY(-8px);
}

.card img{
    width:100%;
    height:220px;
    object-fit:cover;
}

.card h2{
    padding:15px 10px;
    color:#ff69b4;
}

.card p{
    padding:0 15px 20px;
}

#contacto{
    padding:40px 20px;
}

form{
    max-width:600px;
    margin:auto;
    display:flex;
    flex-direction:column;
    gap:15px;
}

input,
textarea{
    padding:12px;
    border:2px solid #ddd;
    border-radius:8px;
}

button{
    background:#ff69b4;
    color:white;
    border:none;
    padding:12px;
    border-radius:8px;
    cursor:pointer;
}

button:hover{
    background:#ff4fa3;
}

.redes{
    text-align:center;
    padding:30px 20px;
}

.iconos{
    display:flex;
    justify-content:center;
    gap:20px;
}

.iconos a{
    font-size:2rem;
    color:#ff69b4;
}

footer{
    background:#222;
    color:white;
    text-align:center;
    padding:20px;
}
`;

const style = document.createElement("style");
style.textContent = estilos;
document.head.appendChild(style);