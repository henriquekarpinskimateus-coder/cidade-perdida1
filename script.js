// ====================== NAVEGAÇÃO ENTRE TELAS ======================
const screens = document.querySelectorAll('.screen');
const nextBtns = document.querySelectorAll('.next-btn');
let current = 0;

function showScreen(index){
    screens.forEach(screen => screen.classList.remove('active'));
    screens[index].classList.add('active');
}

function fadeOut(element, callback){
    element.style.opacity = 1;
    let op = 1;
    const timer = setInterval(()=>{
        op -= 0.05;
        if(op <= 0){
            clearInterval(timer);
            element.style.display='none';
            if(callback) callback();
        }
        element.style.opacity = op;
    },20);
}

function fadeIn(element){
    element.style.display='flex';
    let op = 0;
    element.style.opacity = 0;
    const timer = setInterval(()=>{
        op += 0.05;
        if(op >= 1){
            clearInterval(timer);
            element.style.opacity = 1;
        }
        element.style.opacity = op;
    },20);
}

nextBtns.forEach(btn => {
    btn.addEventListener('click', ()=>{
        if(current < screens.length-1){
            fadeOut(screens[current], ()=>{
                current++;
                fadeIn(screens[current]);
            });
        }
    });
});

showScreen(current);

// ====================== SIMULADOR ======================
const areaInput = document.getElementById('area');
const cultivoInput = document.getElementById('cultivo');
const tecnicaInput = document.getElementById('tecnica');
const calcularBtn = document.getElementById('calcular');
const resArvores = document.getElementById('resArvores');
const resAgua = document.getElementById('resAgua');
const resEnergia = document.getElementById('resEnergia');
const resultadosDiv = document.querySelector('.results');

calcularBtn.addEventListener('click', ()=>{
    const area = parseFloat(areaInput.value);
    if(isNaN(area) || area <= 0){
        alert('Informe uma área válida!');
        return;
    }

    let fator = 1;
    switch(tecnicaInput.value){
        case 'irrigacao': fator=1.2; break;
        case 'fertilizante': fator=1.5; break;
        case 'rotacao': fator=1.8; break;
    }

    resArvores.textContent = Math.floor(area * fator * 5);
    resAgua.textContent = Math.floor(area * fator * 500);
    resEnergia.textContent = Math.floor(area * fator * 50);

    resultadosDiv.style.display = 'block';
    drawChart(area, fator);
});

// ====================== GRÁFICO ======================
const canvas = document.getElementById('grafico');
const ctx = canvas.getContext('2d');

function drawChart(area,fator){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const labels = ['Árvores','Água (L)','Energia (kWh)'];
    const values = [area*fator*5, area*fator*500, area*fator*50];
    const barWidth = 100;
    const gap = 50;
    const max = Math.max(...values);

    values.forEach((v,i)=>{
        const barHeight = (v/max)*(canvas.height-50);
        ctx.fillStyle='#4CAF50';
        ctx.fillRect(gap+i*(barWidth+gap), canvas.height-barHeight-30, barWidth, barHeight);
        ctx.fillStyle='#333';
        ctx.font='16px Arial';
        ctx.fillText(labels[i], gap+i*(barWidth+gap)+10, canvas.height-10);
        ctx.fillText(Math.floor(v), gap+i*(barWidth+gap)+10, canvas.height-barHeight-40);
    });
}

// ====================== FORMULÁRIO ======================
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const nome = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const msg = form.querySelector('textarea').value.trim();
    if(nome && email && msg){
        formMessage.style.display='block';
        form.reset();
        setTimeout(()=>{formMessage.style.display='none';},3000);
    } else {
        alert('Preencha todos os campos!');
    }
});

// ====================== TOGGLE TEMA ======================
const toggleBtn = document.getElementById('toggleTheme');
toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if(currentTheme === 'dark'){
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
});

// ====================== CARDS DINÂMICOS ======================
const dicas = [
    {img: "img/irrrigaçao.jpeg", titulo: "Irrigação eficiente", texto: "Use sensores de umidade para economizar água e aumentar a produtividade."},
    {img: "img/fertilizantes.jpeg", titulo: "Fertilizantes naturais", texto: "Prefira adubos orgânicos que preservam o solo e reduzem poluição."},
    {img: "img/cultura.jpeg", titulo: "Rotação de culturas", texto: "Alternar culturas mantém o solo saudável e reduz pragas."},
    {img: "img/solo.jpeg", titulo: "Preservação do solo", texto: "Evite desmatamento e erosão mantendo áreas verdes."},
    {img: "img/energiu.jpeg", titulo: "Energia limpa", texto: "Use energia solar ou eólica na produção agrícola."},
    {img: "img/biodiversidadse.jpeg", titulo: "Biodiversidade", texto: "Plante diferentes espécies para um ecossistema mais saudável."}
];

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function renderCards() {
    const container = document.getElementById('cardsContainer');
    container.innerHTML = '';
    const cardsShuffled = shuffle(dicas);
    cardsShuffled.forEach(dica => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
        <div class="card-inner">
            <div class="card-front">
                <img src="${dica.img}" alt="${dica.titulo}">
                <h3>${dica.titulo}</h3>
            </div>
            <div class="card-back">
                ${dica.texto}
            </div>
        </div>`;
        container.appendChild(card);
    });
}

renderCards();