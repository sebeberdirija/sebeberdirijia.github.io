const usuarios = [];
const form = document.getElementById('preenchimento');
const container = document.getElementById('cardsContainer');
const inputs = form.querySelectorAll('input');
const btn = document.getElementById('registro');


function exibirCards() {
    container.innerHTML = '';
    usuarios.forEach((usuario, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style = `
      border: none;
      padding: 15px;
      margin: 10px;
      border-radius: 8px;
      background-color: #f0f0f0;
    `;
        card.innerHTML = `
      <strong>Usuário #${index + 1}</strong><br>
      Nome: ${usuario.nome} ${usuario.sobrenome}<br>
      Usuário: ${usuario.nomeuser}<br>
      Email: ${usuario.email}
    `;
        container.appendChild(card);
    });
}

function validarCampos() {
    let preenchidos = true;

    inputs.forEach(input => {
        if (input.type !== 'checkbox' && input.value.trim() === '') {
            preenchidos = false;
        }
    });

    return preenchidos;
}




form.addEventListener('submit', function (event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const sobrenome = document.getElementById('sobrenome').value;
    const nomeuser = document.getElementById('nomeuser').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const confirmacao = document.getElementById('confirmação').value;
    const termos = document.getElementById('termos').checked;

    

    if (!validarCampos()) {
        Swal.fire({
            title: 'Por favor, preencha todos os campos antes de continuar.',
            icon: 'warning',
            confirmButtonColor: '#3a3a8a',
            customClass: {
                popup: 'alerta-campos-incompletos',
            }
        });
        return;
    }

    if (!termos) {
        Swal.fire({
            title: 'Você precisa aceitar os termos!',
            icon: 'warning',
            confirmButtonColor: '#3a3a8a',
            customClass: {
                popup: 'alerta-campos-incompletos',
            }
        });
        return;
    }

    if (senha !== confirmacao) {
        Swal.fire('As senhas não coincidem!');
        return;
    }

    const novoUsuario = {
        nome: nome,
        sobrenome: sobrenome,
        nomeuser: nomeuser,
        email: email
    };

    usuarios.push(novoUsuario);
    exibirCards();
    form.reset();





});




