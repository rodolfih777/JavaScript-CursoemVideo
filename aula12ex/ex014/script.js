function carregar() {
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    //VARIAVEL ABAIXO UTILIZADA PARA TESTES.
    //var hora = 11
    var hora = data.getHours()
    var minutos = String(data.getMinutes()).padStart(2, '0');
    msg.innerHTML = `agora são ${hora} : ${minutos} minutos.`
    if (hora >= 0 && hora < 12) {

        //BOM DIA !

        img.src = 'dia.png';

        document.body.style.background =
            "linear-gradient(180deg, #FFB347 0%, #FFD194 45%, #FFF1C1 75%, #DFF3FF 100%)";

        const sombraSection = "5px 5px 15px rgba(1, 10, 35, 0.8)";
        const sombraTexto = "3px 3px 8px rgba(1, 10, 35, 0.55)";

        // Sombra da section
        document.querySelector("section").style.boxShadow = sombraSection;

        // Sombras dos textos
        document.querySelector("header h1").style.textShadow = sombraTexto;
        document.getElementById("msg").style.textShadow = sombraTexto;
        document.querySelector("footer").style.textShadow = sombraTexto;

        // Cores
        document.querySelector("header h1").style.color = "#FFF1C1";
        document.getElementById("msg").style.color = "#FFF1C1";
        document.querySelector("footer").style.color = "#DFF3FF";

        // Título
        document.querySelector("header h1").textContent = "BOM DIA";


    } else if (hora >= 12 && hora <= 18) {

        //BOA TARDE

        img.src = 'tarde novo.png'
        document.body.style.background =
            "linear-gradient(180deg, #702B1B 0%, #A94325 40%, #D66B35 70%, #EFA45E 100%)";

        const sombraSection = "5px 5px 15px rgba(1, 10, 35, 0.8)";
        const sombraTexto = "3px 3px 8px rgba(1, 10, 35, 0.55)";

        // Sombra da section
        document.querySelector("section").style.boxShadow = sombraSection;

        // Sombras dos textos
        document.querySelector("header h1").style.textShadow = sombraTexto;
        document.getElementById("msg").style.textShadow = sombraTexto;
        document.querySelector("footer").style.textShadow = sombraTexto;

        // Cores
        document.querySelector("header h1").style.color = "#D66B35";
        document.getElementById("msg").style.color = "#D66B35";
        document.querySelector("footer").style.color = "#D66B35";

        // Título
        document.querySelector("header h1").textContent = "BOA TARDE";
    } else {

        //BOA NOITE

        img.src = 'noite.png'
        document.body.style.background =
            "linear-gradient(180deg, #17243D 0%, #263957 50%, #405675 100%)";

        const sombraSection = "5px 5px 18px rgba(100, 140, 195, 0.65)";

        const sombraTexto =
            "3px 3px 6px rgba(5, 12, 30, 1), 0px 0px 16px rgba(120, 160, 210, 0.7)";

        //SOMBRA DA SECTION 
        window.document.querySelector("section").style.boxShadow = sombraSection;

        //SOMBRA DOS TESTOS 
        window.document.querySelector("header h1").style.textShadow = sombraTexto;
        window.document.getElementById("msg").style.textShadow = sombraTexto;
        window.document.querySelector("footer").style.textShadow = sombraTexto;

        //CORES
        document.querySelector("header h1").style.color = "#E1EAF5";
        document.getElementById("msg").style.color = "#D5E1F0";
        document.querySelector("footer").style.color = "#C5D5E9";

        //TITULO
        document.querySelector("header h1").innerHTML = "BOA NOITE"
    }
}