function carregar() {
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = 15
    //var hora = data.getHours()
    msg.innerHTML = `agora são ${hora} horas.`
    if (hora >= 0 && hora < 12) {
        //BOM DIA !
        img.src = 'dia.png'
        document.body.style.background =
            "linear-gradient(180deg, #FFB347 0%, #FFD194 45%, #FFF1C1 75%, #DFF3FF 100%)";

        document.querySelector("section").style.boxShadow =
            "5px 5px 15px 5px rgba(1, 10, 35, 0.8)";

            document.querySelector("header h1").style.textShadow =
            "0px 0px 10px rgba(255, 183, 77, 0.5), 3px 3px 8px rgba(255, 183, 77, 0.5)";

            document.querySelector("header h1").style.color = "yellow"

    } else if (hora >= 12 && hora <= 18) {
        //BOA TARDE
        img.src = 'tarde novo.png'
        document.body.style.background =
            "linear-gradient(180deg, #702B1B 0%, #A94325 40%, #D66B35 70%, #EFA45E 100%)";

        document.querySelector("section").style.boxShadow =
            "5px 5px 15px 5px rgba(112, 43, 27, 0.6)";

            document.querySelector("header h1").style.textShadow =
    "0px 0px 10px rgba(214, 107, 53, 0.6), 3px 3px 8px rgba(169, 67, 37, 0.5)";

    document.querySelector("header h1").style.color = "#C65B32"
    } else {
        //BOA NOITE
        img.src = 'noite.png'
        document.body.style.background =
            "linear-gradient(180deg, #050816 0%, #0A1024 50%, #17243D 100%)";

        document.querySelector("section").style.boxShadow =
            "5px 5px 15px 5px rgba(75, 110, 160, 0.65)";

            document.querySelector("header h1").style.textShadow =
            "0px 0px 10px rgba(100, 150, 220, 0.5), 3px 3px 8px rgba(75, 110, 160, 0.5)";

            document.querySelector("header h1").style.color = "#607FA8";

            
    }
}