// =========================
// LOGIN
// =========================

const USER = "professor";
const PASS = "1234";

// =========================
// ELEMENTOS
// =========================

const loginArea =
document.getElementById("loginArea");

const sistema =
document.getElementById("sistema");

const lista =
document.getElementById("lista");

const listaOc =
document.getElementById("listaOc");

const chartCanvas =
document.getElementById("chart");

// =========================
// DADOS
// =========================

let alunos = [];

let ocorrencias = [];

// =========================
// LOGIN
// =========================

function entrar(){

    const usuario = document.getElementById("user").value;

    const senha = document.getElementById("pass").value;

    /* LOGIN CORRETO */

    if(usuario === "professor" && senha === "1234"){

        document.getElementById("loginArea").style.display = "none";

        document.getElementById("sistema").classList.remove("hidden");

    }

    /* USUÁRIO NÃO ENCONTRADO */

    else{

        abrirErro();

    }

}

    // LOGIN
    if(
        usuario === USER &&
        senha === PASS
    ){

        // ESCONDE LOGIN
        loginArea.classList.add("hidden");

        // MOSTRA SISTEMA
        sistema.classList.remove("hidden");

        // ANIMAÇÃO
        sistema.style.animation =
        "fade 0.8s ease";

        // ATUALIZA DADOS
        atualizarAlunos();

        atualizarGrafico();

        atualizarOc();

    }else{

        alert("Usuário ou senha inválidos!");

    }


// =========================
// SAIR
// =========================

function sair(){

    sistema.classList.add("hidden");

    loginArea.classList.remove("hidden");

}

// =========================
// CRIAR CONTA
// =========================

function abrirCadastro(){

    const novoUsuario =
    prompt("Digite o novo usuário:");

    if(!novoUsuario) return;

    const novaSenha =
    prompt("Digite a senha:");

    if(!novaSenha) return;

    alert(
        `Conta criada com sucesso!\n\nUsuário: ${novoUsuario}`
    );

}

// =========================
// ADICIONAR ALUNO
// =========================

function addAluno(){

    const nome =
    document
    .getElementById("nome")
    .value
    .trim();

    const nota =
    Number(
        document
        .getElementById("nota")
        .value
    );

    // VALIDAÇÃO
    if(!nome || isNaN(nota)){

        alert("Preencha corretamente!");

        return;
    }

    if(nota < 0 || nota > 10){

        alert("A nota deve ser entre 0 e 10!");

        return;
    }

    // SALVA
    alunos.push({

        nome,
        nota

    });

    // ATUALIZA
    atualizarAlunos();

    atualizarGrafico();

    // LIMPA
    document.getElementById("nome").value = "";

    document.getElementById("nota").value = "";

}

// =========================
// LISTAR ALUNOS
// =========================

function atualizarAlunos(){

    lista.innerHTML = "";

    // SEM ALUNOS
    if(alunos.length === 0){

        lista.innerHTML = `

        <div class="item">

            Nenhum aluno cadastrado.

        </div>

        `;

        return;
    }

    // LOOP
    alunos.forEach((aluno,index)=>{

        const status =
        aluno.nota >= 6
        ? "aprovado"
        : "reprovado";

        lista.innerHTML += `

        <div class="item">

            <strong>

                👨‍🎓 ${aluno.nome}

            </strong>

            <br><br>

            📘 Nota:
            ${aluno.nota}

            <br><br>

            <span class="${status}">

                ${
                    status === "aprovado"
                    ? "✔ Aprovado"
                    : "✖ Reprovado"
                }

            </span>

            <br><br>

            <button onclick="removerAluno(${index})">

                🗑 Remover

            </button>

        </div>

        `;

    });

}

// =========================
// REMOVER ALUNO
// =========================

function removerAluno(index){

    alunos.splice(index,1);

    atualizarAlunos();

    atualizarGrafico();

}

// =========================
// GRÁFICO
// =========================

let chart;

function atualizarGrafico(){

    const nomes =
    alunos.map(a=>a.nome);

    const notas =
    alunos.map(a=>a.nota);

    // REMOVE ANTIGO
    if(chart){

        chart.destroy();

    }

    // NOVO
    chart = new Chart(chartCanvas,{

        type:"bar",

        data:{

            labels:nomes,

            datasets:[{

                label:"Notas dos Alunos",

                data:notas,

                borderWidth:2,

                borderRadius:10,

                backgroundColor:[

                    "#38bdf8",
                    "#2563eb",
                    "#22c55e",
                    "#f59e0b",
                    "#ef4444",
                    "#8b5cf6",
                    "#06b6d4"

                ]

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    labels:{

                        color:"white"

                    }

                }

            },

            scales:{

                y:{

                    beginAtZero:true,

                    max:10,

                    ticks:{

                        color:"white"

                    },

                    grid:{

                        color:"rgba(255,255,255,0.1)"

                    }

                },

                x:{

                    ticks:{

                        color:"white"

                    },

                    grid:{

                        color:"rgba(255,255,255,0.1)"

                    }

                }

            }

        }

    });

}

// =========================
// ADICIONAR OCORRÊNCIA
// =========================

function addOc(){

    const aluno =
    document
    .getElementById("alunoOc")
    .value
    .trim();

    const texto =
    document
    .getElementById("textoOc")
    .value
    .trim();

    // VALIDAÇÃO
    if(!aluno || !texto){

        alert("Preencha todos os campos!");

        return;
    }

    // SALVA
    ocorrencias.push({

        aluno,
        texto,

        data:
        new Date()
        .toLocaleDateString("pt-BR")

    });

    // ATUALIZA
    atualizarOc();

    // LIMPA
    document.getElementById("alunoOc").value = "";

    document.getElementById("textoOc").value = "";

}

// =========================
// LISTAR OCORRÊNCIAS
// =========================

function atualizarOc(){

    listaOc.innerHTML = "";

    // SEM OCORRÊNCIAS
    if(ocorrencias.length === 0){

        listaOc.innerHTML = `

        <div class="item">

            Nenhuma ocorrência registrada.

        </div>

        `;

        return;
    }

    // LOOP
    ocorrencias.forEach((o,index)=>{

        listaOc.innerHTML += `

        <div class="item">

            <strong>

                ⚠️ ${o.aluno}

            </strong>

            <br><br>

            📝 ${o.texto}

            <br><br>

            📅 ${o.data}

            <br><br>

            <button onclick="removerOc(${index})">

                🗑 Remover

            </button>

        </div>

        `;

    });

}

// =========================
// REMOVER OCORRÊNCIA
// =========================

function removerOc(index){

    ocorrencias.splice(index,1);

    atualizarOc();

}

// =========================
// ENTER LOGIN
// =========================

document.addEventListener("keypress",function(e){

    if(e.key === "Enter"){

        entrar();

    }

});

// =========================
// INICIALIZAÇÃO
// =========================

window.onload = ()=>{

    document.body.style.opacity = "1";

};
function abrirErro(){

    document
        .getElementById("erroLogin")
        .classList.remove("hidden");

}

function fecharErro(){

    document
        .getElementById("erroLogin")
        .classList.add("hidden");

}