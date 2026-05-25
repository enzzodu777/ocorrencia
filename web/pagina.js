/* =========================
   DARK MODE
========================= */

const darkBtn = document.getElementById("darkModeToggle");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        darkBtn.innerHTML = `
        
            <i class="fa-solid fa-sun"></i>
        
        `;

    }

    else{

        darkBtn.innerHTML = `
        
            <i class="fa-solid fa-moon"></i>
        
        `;

    }

});

/* =========================
   MENU ATIVO
========================= */

const links = document.querySelectorAll(".menu a");

links.forEach(link => {

    link.addEventListener("click", () => {

        links.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});

/* =========================
   GRÁFICO BARRAS
========================= */

new Chart(document.getElementById("barChart"),{

    type:"bar",

    data:{

        labels:[
            "9º Ano",
            "8º Ano",
            "7º Ano",
            "6º Ano"
        ],

        datasets:[{

            label:"Média Geral",

            data:[8.4,7.9,8.7,9.1],

            borderRadius:10

        }]

    },

    options:{

        responsive:true,

        plugins:{

            legend:{
                display:false
            }

        },

        scales:{

            y:{

                beginAtZero:true,

                max:10

            }

        }

    }

});

/* =========================
   GRÁFICO LINHA
========================= */

new Chart(document.getElementById("lineChart"),{

    type:"line",

    data:{

        labels:[
            "14/05",
            "15/05",
            "16/05",
            "17/05",
            "18/05",
            "19/05",
            "20/05"
        ],

        datasets:[

            {

                label:"9º Ano A",

                data:[95,87,93,92,96,89,97],

                tension:0.4

            },

            {

                label:"8º Ano B",

                data:[88,79,90,87,75,82,76],

                tension:0.4

            },

            {

                label:"7º Ano A",

                data:[78,74,81,84,87,83,79],

                tension:0.4

            },

            {

                label:"6º Ano C",

                data:[86,77,71,76,72,77,65],

                tension:0.4

            }

        ]

    },

    options:{

        responsive:true

    }

});

/* =========================
   MENSAGEM
========================= */

window.onload = () => {

    console.log("Painel carregado com sucesso!");

};