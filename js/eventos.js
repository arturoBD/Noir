document.addEventListener("DOMContentLoaded", function () {
    fetch("./inicioSesion/eventos/api_eventos.php")
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById("containerEventos");

            if (data.error) {
                container.innerHTML = `<p>Error: ${data.error}</p>`;
                return;
            }

            container.innerHTML = data.map(evento => `
                <div class="evento-card swiper-slide">
                    <div class="evento-img-container">
                        ${evento.foto ? `<img src="${evento.foto}" alt="Imagen del evento" class="evento-img">` : ''}
                    </div>
                    
                    <div class="contText">
                    <div class="tituEent"><h2>${evento.tituloEvent}</h2></div>
                      <p class="txtevento">${evento.textoEvento}</p>
                    ${evento.linkEvento ? `<button class="Btngeneral" onclick="window.open('${evento.linkEvento}', '_blank')" style="cursor: pointer; color: white; text-decoration: underline;">Más info...</button>` : ''}

                    </div>
                  
                </div>

            `).join('');

            // Inicializar Swiper después de cargar los eventos
            const swiper = new Swiper(".mySwiper", {
                direction: "horizontal", // o "vertical" si quieres deslizar hacia arriba/abajo
                slidesPerView: 1,
                grid: {
                    rows: 1,
                },
                spaceBetween: 30,
                loop: true,
               
                navigation: {
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev",
                },

            });
        })
        .catch(error => console.error("Error al cargar eventos:", error));
});




