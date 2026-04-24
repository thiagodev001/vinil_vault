let todosOsDiscos = [];

async function carregar() {
    const res = await fetch('discos.json');
    todosOsDiscos = await res.json();
    exibir(todosOsDiscos);
}

function exibir(itens) {
    const catalogo = document.getElementById('catalogo');
    catalogo.innerHTML = itens.map(d => `
        <article class="card">
            <div class="img-box">
                <img src="./img/${d.foto_frente}" class="foto-frente" loading="lazy" alt="Capa">
                <img src="./img/${d.foto_verso}" class="foto-verso" loading="lazy" alt="Verso">
            </div>
            <div class="info">
                <h3>${d.artista}</h3>
                <p>${d.album} (${d.ano})</p>
                <p>Estado: ${d.estado}</p>
                <span class="preco">R$ ${d.preco}</span>
                <a href="https://wa.me/5554996932345?text=Olá! Vi o disco ${d.album} no site e tenho interesse." class="btn-whats">
                    TENHO INTERESSE
                </a>
            </div>
        </article>
    `).join('');
}

function filtrar() {
    const busca = document.getElementById('busca').value.toLowerCase();
    const filtrados = todosOsDiscos.filter(d => 
        d.artista.toLowerCase().includes(busca) || 
        d.album.toLowerCase().includes(busca)
    );
    exibir(filtrados);
}

document.getElementById('busca').addEventListener('keyup', filtrar);
carregar();