document.addEventListener('DOMContentLoaded', function () {
    const formInicio = document.getElementById('inicio-form');

    if (formInicio) {
        formInicio.addEventListener('submit', function (event) {
            event.preventDefault();

            const nome = document.getElementById('nome-completo')?.value.trim() || '';
            const dataTeste = document.getElementById('data-teste')?.value || '';

            try {
                localStorage.setItem('quizNomeUsuario', nome);
                localStorage.setItem('quizDataTeste', dataTeste);
            } catch (e) {
                console.error('Erro ao salvar dados iniciais:', e);
            }

            window.location.href = 'conhecimentos.html';
        });
    }
});