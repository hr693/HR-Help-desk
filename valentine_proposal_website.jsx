<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>For Jayu ❤️</title>
<style>
    body {
        margin: 0;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background: linear-gradient(135deg, #ffe6f0, #ffd6e7);
        font-family: 'Segoe UI', sans-serif;
        overflow: hidden;
    }

    .card {
        background: white;
        padding: 40px;
        border-radius: 20px;
        text-align: center;
        width: 90%;
        max-width: 420px;
        box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        animation: fadeIn 1s ease;
    }

    h1 {
        margin-bottom: 10px;
        font-size: 28px;
    }

    p {
        color: #555;
        font-size: 18px;
    }

    .question {
        font-size: 24px;
        margin: 25px 0;
        font-weight: bold;
        color: #ff4d88;
    }

    button {
        border: none;
        padding: 12px 22px;
        margin: 10px;
        font-size: 16px;
        border-radius: 12px;
        cursor: pointer;
        transition: 0.3s;
    }

    .yes {
        background: #ff4d88;
        color: white;
    }

    .yes:hover {
        transform: scale(1.1);
    }

    .no {
        background: #eee;
        position: relative;
    }

    @keyframes fadeIn {
        from {opacity:0; transform: translateY(20px);} 
        to {opacity:1; transform: translateY(0);} 
    }

    .celebrate {
        font-size: 26px;
        color: #ff4d88;
        animation: pop 0.6s ease;
    }

    @keyframes pop {
        0% {transform: scale(0.5);} 
        100% {transform: scale(1);} 
    }
</style>
</head>
<body>

<div class="card" id="card">
    <h1>Hey Jayu ❤️</h1>
    <p>You make ordinary days feel special.</p>
    <div class="question">Will you be my Valentine? 💘</div>
    
    <button class="yes" onclick="sayYes()">Yes 😍</button>
    <button class="no" onmouseover="moveNo(this)">No 🙈</button>
</div>

<script>
function sayYes(){
    document.getElementById("card").innerHTML = `
        <div class="celebrate">Yayyy Jayu!!! ❤️</div>
        <p>I can't wait to create beautiful memories together ✨</p>
    `;
}

function moveNo(btn){
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    btn.style.transform = `translate(${x}px, ${y}px)`;
}
</script>

</body>
</html>
