const cpfInput = document.getElementById('cpf');
cpfInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/(\Step 1: d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    e.target.value = value;
});

const telInput = document.getElementById('telefone');
telInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
    value = value.replace(/(\d{5})(\d)/, '$1-$2');
    e.target.value = value;
});

const toggleBtn = document.getElementById('toggleMore');
const extraInfo = document.getElementById('extraInfo');

toggleBtn.addEventListener('click', () => {
    extraInfo.classList.toggle('hidden');
    toggleBtn.textContent = extraInfo.classList.contains('hidden') 
        ? "+ Adicionar Condições Médicas Prévias" 
        : "- Ocultar Campos Adicionais";
});

document.getElementById('admissionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Admissão enviada com sucesso! Todos os critérios de IHC foram aplicados.");
});