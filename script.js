// ======= Funções utilitárias =======

// Formata um valor numérico como saldo em real brasileiro.
function formatar_saldo(saldo) {
    return saldo.toLocaleString('pt-BR', {minimumFractionDigits: 2});
}


// ======= Funções de exibição de telas =======

// Esconde todas as telas de operação e deixa apenas a tela principal do caixa eletrônico.
function exibirCaixaEletronico() {
    document.getElementById('deposito-container').style.display = 'none';
    document.getElementById('saque-container').style.display = 'none';
    document.getElementById('historico-container').style.display = 'none';
}

// Mostra a tela de depósito e oculta as demais seções.
function exibirDeposito() {
    exibirCaixaEletronico();
    document.getElementById('deposito-container').style.display = 'block';
}

// Mostra a tela de saque e oculta as demais seções.
function exibirSaque() {
    exibirCaixaEletronico();
    document.getElementById('saque-container').style.display = 'block';
}

// Mostra a tela de histórico de transações e oculta as demais seções.
function exibirHistorico() {
    exibirCaixaEletronico();
    document.getElementById('historico-container').style.display = 'block';

    let usuario = document.getElementById('usuario').value;
    let dado_usuario = JSON.parse(localStorage.getItem(usuario));

    let historicoString = '';

    dado_usuario.historico.forEach(function (transacao) {
        historicoString += transacao.tipo + ': R$ ' + formatar_saldo(transacao.valor) + '\n';
    });

    document.getElementById('historico-text').value = historicoString;
}


// ======= Funções de transação =======

// Realiza depósito na conta do usuário e atualiza o saldo e o histórico.
function depositar() {
    let usuario = document.getElementById('usuario').value;
    let dado_usuario = JSON.parse(localStorage.getItem(usuario));
    let valor = parseFloat(document.getElementById('valor-deposito').value);

    if (valor > 0 && !isNaN(valor)) {
        dado_usuario.saldo += valor;
        dado_usuario.historico.push({ tipo: 'Depósito', valor: valor });
        localStorage.setItem(usuario, JSON.stringify(dado_usuario));
        document.getElementById('saldo').innerText = formatar_saldo(dado_usuario.saldo);
        document.getElementById('valor-deposito').value = null;
        alert('Valor depositado com sucesso!');
        exibirCaixaEletronico();
    } else {
        alert('Digite um valor válido!');
    }
}

// Realiza saque da conta do usuário, valida saldo e atualiza o histórico.
function sacar() {
    let usuario = document.getElementById('usuario').value;
    let dado_usuario = JSON.parse(localStorage.getItem(usuario));
    let valor = parseFloat(document.getElementById('valor-saque').value);

    if (valor > 0 && !isNaN(valor)) {
        if (valor <= dado_usuario.saldo) {
            dado_usuario.saldo -= valor;
            dado_usuario.historico.push({ tipo: 'Saque', valor: valor });
            localStorage.setItem(usuario, JSON.stringify(dado_usuario));
            document.getElementById('saldo').innerText = formatar_saldo(dado_usuario.saldo);
            document.getElementById('valor-saque').value = null;
            alert('Valor sacado com sucesso!');
            exibirCaixaEletronico();
        } else {
            alert('Saldo insuficiente!');
        }
    } else {
        alert('Digite um valor válido!');
    }
}


// ======= Funções de autenticação =======

// Registra um novo usuário no localStorage com senha, conta, saldo e histórico.
function registrar() {
    let usuario = document.getElementById('usuario').value;
    let senha = document.getElementById('senha').value;

    if (usuario && senha) {
        alert('Usuário cadastrado com sucesso!');
        localStorage.setItem(
            usuario,
            JSON.stringify({
                senha: senha,
                conta: Math.floor(Math.random() * 100000),
                saldo: 0,
                historico: []
            })
        );
    } else {
        alert('Preencha todos os campos!');
    }
}

// Faz login do usuário, valida as credenciais e exibe a tela do caixa eletrônico.
function login() {
    let usuario = document.getElementById('usuario').value;
    let senha = document.getElementById('senha').value;
    let dado_usuario = JSON.parse(localStorage.getItem(usuario));

    if (usuario && senha) {
        if (dado_usuario && senha === dado_usuario.senha) {
            alert(`Bem vindo (a), ${usuario}`);
            document.getElementById('login-container').style.display = 'none';
            document.getElementById('atm-container').style.display = 'block';
            document.getElementById('nome-usuario').innerText = usuario;
            document.getElementById('conta').innerText = dado_usuario.conta;
            document.getElementById('saldo').innerText = formatar_saldo(dado_usuario.saldo);
        } else {
            alert('Usuário ou senha incorretos');
        }
    } else {
        alert('Preencha todos os campos!');
    }
}

// Desloga o usuário e retorna para a tela de login.
function logout() {
    document.getElementById('login-container').style.display = 'block';
    document.getElementById('atm-container').style.display = 'none';
    document.getElementById('usuario').value = null;
    document.getElementById('senha').value = null;
}

