// Sample data - converted from the original TypeScript data
const exemploData = [
    { id: 1, grupo: 'Grupo 1', colaborador: 'Ana Silva', otimizacao: 100, tempo: 5, distorcoes: 50, desempenho: 100, participacao: 100, participacaoDescricao: 'Certificação AWS', proficiencia: 100 },
    { id: 2, grupo: 'Grupo 1', colaborador: 'Bruno Costa', otimizacao: 50, tempo: 3, distorcoes: 100, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 0 },
    { id: 3, grupo: 'Grupo 1', colaborador: 'Carla Dias', otimizacao: 100, tempo: 8, distorcoes: 0, desempenho: 100, participacao: 100, participacaoDescricao: 'Projeto Interno X', proficiencia: 100 },
    { id: 4, grupo: 'Grupo 1', colaborador: 'Daniel Souza', otimizacao: 100, tempo: 10, distorcoes: 50, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 50 },
    { id: 5, grupo: 'Grupo 2', colaborador: 'Eduarda Lima', otimizacao: 0, tempo: 2, distorcoes: 100, desempenho: 100, participacao: 100, participacaoDescricao: 'Curso de Liderança', proficiencia: 100 },
    { id: 6, grupo: 'Grupo 2', colaborador: 'Felipe Alves', otimizacao: 50, tempo: 6, distorcoes: 50, desempenho: 100, participacao: 100, participacaoDescricao: 'Certificação PMP', proficiencia: 50 },
    { id: 7, grupo: 'Grupo 2', colaborador: 'Gabriela Melo', otimizacao: 100, tempo: 4, distorcoes: 100, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 0 },
    { id: 8, grupo: 'Grupo 2', colaborador: 'Heitor Santos', otimizacao: 0, tempo: 7, distorcoes: 0, desempenho: 100, participacao: 100, participacaoDescricao: 'Projeto Y', proficiencia: 100 },
    { id: 9, grupo: 'Grupo 3', colaborador: 'Isabela Rocha', otimizacao: 50, tempo: 9, distorcoes: 100, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 50 },
    { id: 10, grupo: 'Grupo 3', colaborador: 'João Mendes', otimizacao: 100, tempo: 12, distorcoes: 50, desempenho: 100, participacao: 100, participacaoDescricao: 'Curso de Gestão Ágil', proficiencia: 100 },
    { id: 11, grupo: 'Grupo 3', colaborador: 'Laura Ferreira', otimizacao: 50, tempo: 5, distorcoes: 100, desempenho: 0, participacao: 0, participacaoDescricao: '', proficiencia: 0 },
    { id: 12, grupo: 'Grupo 3', colaborador: 'Marcos Pinto', otimizacao: 100, tempo: 3, distorcoes: 0, desempenho: 100, participacao: 100, participacaoDescricao: 'Certificação ITIL', proficiencia: 100 },
    { id: 13, grupo: 'Grupo 4', colaborador: 'Natália Cunha', otimizacao: 0, tempo: 11, distorcoes: 100, desempenho: 100, participacao: 100, participacaoDescricao: 'Projeto Z', proficiencia: 50 },
    { id: 14, grupo: 'Grupo 4', colaborador: 'Otávio Castro', otimizacao: 100, tempo: 1, distorcoes: 0, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 100 },
    { id: 15, grupo: 'Grupo 4', colaborador: 'Patrícia Gomes', otimizacao: 50, tempo: 6, distorcoes: 100, desempenho: 100, participacao: 100, participacaoDescricao: 'Certificação Scrum', proficiencia: 0 },
    { id: 16, grupo: 'Grupo 4', colaborador: 'Rafael Barbosa', otimizacao: 100, tempo: 8, distorcoes: 50, desempenho: 0, participacao: 0, participacaoDescricao: '', proficiencia: 50 },
    { id: 17, grupo: 'Grupo 5', colaborador: 'Sofia Ribeiro', otimizacao: 100, tempo: 4, distorcoes: 0, desempenho: 100, participacao: 100, participacaoDescricao: 'Curso de Oratória', proficiencia: 100 },
    { id: 18, grupo: 'Grupo 5', colaborador: 'Thiago Nogueira', otimizacao: 50, tempo: 9, distorcoes: 50, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 0 },
    { id: 19, grupo: 'Grupo 5', colaborador: 'Valentina Faria', otimizacao: 0, tempo: 2, distorcoes: 100, desempenho: 100, participacao: 100, participacaoDescricao: 'Projeto W', proficiencia: 100 },
    { id: 20, grupo: 'Grupo 5', colaborador: 'William Azevedo', otimizacao: 100, tempo: 7, distorcoes: 0, desempenho: 100, participacao: 0, participacaoDescricao: '', proficiencia: 50 }
];

// Criteria information for the info popup
const criterios = [
    {
        title: "Otimização",
        weight: "25%",
        desc: "A pontuação visa priorizar os colaboradores que estão no ciclo ideal para concessão de nível. A nota é atribuída com base no tempo desde a última concessão de nível, seguindo uma pontuação decrescente: máxima para 12 meses, média para 6 meses e nula para recém-contemplados."
    },
    {
        title: "Distorções entre pares",
        weight: "30%",
        desc: "Este critério busca corrigir desequilíbrios salariais e promover a equidade. A nota é calculada com base na defasagem salarial do colaborador em comparação com seus pares — profissionais da mesma área e com até três anos de diferença no tempo de casa. Quanto maior a defasagem identificada, maior a pontuação."
    },
    {
        title: "Desempenho técnico e comportamental",
        weight: "20%",
        desc: "O desempenho é avaliado pelo GDR, sendo necessário atingir no mínimo 75% para ser elegível. As notas dos supervisores são normalizadas para garantir que o primeiro colocado de cada grupo tenha a mesma pontuação."
    },
    {
        title: "Participação em capacitações/projetos",
        weight: "15%",
        desc: "Incentiva o desenvolvimento contínuo através da participação em cursos, certificações ou projetos estratégicos. A critério do gerente, e com base em justificativas práticas, o colaborador pode receber a totalidade dos pontos ou não, dependendo do valor agregado por suas iniciativas."
    },
    {
        title: "Proficiência e Autonomia",
        weight: "10%",
        desc: "Avalia se o colaborador opera e atua com proficiência e autonomia em todas as suas áreas de responsabilidade, demonstrando domínio técnico e independência."
    }
];

// Global state
let colaboradores = [...exemploData];
let limiteOrcamentario = 10;
let currentEditingId = null;
let isEditMode = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initTabs();
    initBudgetLimit();
    initParticipationToggle();
    updateRankingTable();
});

// Tab functionality
function initTabs() {
    const tabTriggers = document.querySelectorAll('.tab-trigger');
    const tabContents = document.querySelectorAll('.tab-content');

    tabTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all triggers and contents
            tabTriggers.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked trigger and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Initialize budget limit input
function initBudgetLimit() {
    const limiteInput = document.getElementById('limite');
    limiteInput.addEventListener('change', function() {
        limiteOrcamentario = parseInt(this.value) || 1;
        updateRankingTable();
    });
}

// Initialize participation description toggle
function initParticipationToggle() {
    const participacaoRadios = document.querySelectorAll('input[name="participacao"]');
    const descricaoGroup = document.getElementById('participacao-descricao-group');

    participacaoRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === '100') {
                descricaoGroup.style.display = 'block';
            } else {
                descricaoGroup.style.display = 'none';
                document.getElementById('participacaoDescricao').value = '';
            }
        });
    });
}

// Calculate ranking based on weighted scores
function calcularRanking(dados, limite) {
    if (!dados || dados.length === 0) {
        return [];
    }

    const dadosComNotasCalculadas = dados.map(item => {
        const notaPonderada = 
            item.otimizacao * 0.25 +
            item.distorcoes * 0.30 +
            item.desempenho * 0.20 +
            item.participacao * 0.15 +
            item.proficiencia * 0.10;
        
        return { 
            ...item, 
            notaPonderada: parseFloat(notaPonderada.toFixed(1)) 
        };
    });

    return dadosComNotasCalculadas
        .sort((a, b) => {
            if (b.notaPonderada !== a.notaPonderada) {
                return b.notaPonderada - a.notaPonderada;
            }
            return b.tempo - a.tempo; // Tempo de casa como desempate
        })
        .map((item, index) => ({
            ...item,
            ranking: index + 1,
            contemplado: index < limite,
        }));
}

// Update the ranking table
function updateRankingTable() {
    const rankingData = calcularRanking(colaboradores, limiteOrcamentario);
    const tbody = document.getElementById('ranking-body');
    
    tbody.innerHTML = '';

    rankingData.forEach(item => {
        const row = document.createElement('tr');
        row.className = item.contemplado ? 'row-contemplado' : 'row-nao-contemplado';
        
        row.innerHTML = `
            <td class="font-bold">#${item.ranking}</td>
            <td>${item.grupo}</td>
            <td>
                <button class="btn-link" onclick="openEditForm(${item.id})">${item.colaborador}</button>
            </td>
            <td>${item.participacaoDescricao}</td>
            <td class="font-bold">${item.notaPonderada}</td>
            <td>${item.tempo}</td>
            <td>
                ${item.contemplado 
                    ? '<span class="badge badge-success">Contemplado</span>'
                    : '<span class="badge badge-destructive">Não Contemplado</span>'
                }
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

// Open add form modal
function openAddForm() {
    isEditMode = false;
    currentEditingId = null;
    document.getElementById('modal-title').textContent = 'Incluir Novo Colaborador';
    clearForm();
    document.getElementById('colaborador-modal').classList.add('active');
}

// Open edit form modal
function openEditForm(colaboradorId) {
    const colaborador = colaboradores.find(c => c.id === colaboradorId);
    if (!colaborador) return;

    isEditMode = true;
    currentEditingId = colaboradorId;
    document.getElementById('modal-title').textContent = 'Editar Colaborador';
    
    // Fill form with existing data
    document.getElementById('grupo').value = colaborador.grupo;
    document.getElementById('colaborador').value = colaborador.colaborador;
    document.getElementById('tempo').value = colaborador.tempo;
    
    // Set radio buttons
    document.querySelector(`input[name="otimizacao"][value="${colaborador.otimizacao}"]`).checked = true;
    document.querySelector(`input[name="distorcoes"][value="${colaborador.distorcoes}"]`).checked = true;
    document.querySelector(`input[name="desempenho"][value="${colaborador.desempenho}"]`).checked = true;
    document.querySelector(`input[name="participacao"][value="${colaborador.participacao}"]`).checked = true;
    document.querySelector(`input[name="proficiencia"][value="${colaborador.proficiencia}"]`).checked = true;
    
    // Handle participation description
    if (colaborador.participacao === 100) {
        document.getElementById('participacao-descricao-group').style.display = 'block';
        document.getElementById('participacaoDescricao').value = colaborador.participacaoDescricao;
    } else {
        document.getElementById('participacao-descricao-group').style.display = 'none';
    }
    
    document.getElementById('colaborador-modal').classList.add('active');
}

// Clear form data
function clearForm() {
    document.getElementById('colaborador-form').reset();
    document.getElementById('participacao-descricao-group').style.display = 'none';
}

// Close modal
function closeModal() {
    document.getElementById('colaborador-modal').classList.remove('active');
    clearForm();
}

// Save colaborador (add or edit)
function saveColaborador() {
    const form = document.getElementById('colaborador-form');
    
    // Validate required fields
    const grupo = document.getElementById('grupo').value;
    const colaborador = document.getElementById('colaborador').value;
    const tempo = parseInt(document.getElementById('tempo').value);
    
    if (!grupo || !colaborador || isNaN(tempo)) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }

    // Get radio button values
    const otimizacao = parseInt(document.querySelector('input[name="otimizacao"]:checked')?.value || 0);
    const distorcoes = parseInt(document.querySelector('input[name="distorcoes"]:checked')?.value || 0);
    const desempenho = parseInt(document.querySelector('input[name="desempenho"]:checked')?.value || 0);
    const participacao = parseInt(document.querySelector('input[name="participacao"]:checked')?.value || 0);
    const proficiencia = parseInt(document.querySelector('input[name="proficiencia"]:checked')?.value || 0);
    
    const participacaoDescricao = participacao === 100 ? document.getElementById('participacaoDescricao').value : '';

    if (isEditMode) {
        // Update existing colaborador
        const index = colaboradores.findIndex(c => c.id === currentEditingId);
        if (index !== -1) {
            colaboradores[index] = {
                ...colaboradores[index],
                grupo,
                colaborador,
                tempo,
                otimizacao,
                distorcoes,
                desempenho,
                participacao,
                participacaoDescricao,
                proficiencia
            };
        }
    } else {
        // Add new colaborador
        const newId = Math.max(...colaboradores.map(c => c.id)) + 1;
        colaboradores.push({
            id: newId,
            grupo,
            colaborador,
            tempo,
            otimizacao,
            distorcoes,
            desempenho,
            participacao,
            participacaoDescricao,
            proficiencia
        });
    }

    updateRankingTable();
    closeModal();
}

// Show clear confirmation dialog
function showClearDialog() {
    document.getElementById('clear-modal').classList.add('active');
}

// Close clear confirmation dialog
function closeClearDialog() {
    document.getElementById('clear-modal').classList.remove('active');
}

// Clear all data
function clearAllData() {
    colaboradores = [];
    updateRankingTable();
    closeClearDialog();
}

// Show criteria information
function showCriteriaInfo(criterioIndex) {
    const criterio = criterios[criterioIndex];
    document.getElementById('criteria-title').textContent = `${criterio.title} (${criterio.weight})`;
    document.getElementById('criteria-content').innerHTML = `<p>${criterio.desc}</p>`;
    document.getElementById('criteria-modal').classList.add('active');
}

// Close criteria modal
function closeCriteriaModal() {
    document.getElementById('criteria-modal').classList.remove('active');
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.classList.remove('active');
        }
    });
});

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const activeModal = document.querySelector('.modal.active');
        if (activeModal) {
            activeModal.classList.remove('active');
            if (activeModal.id === 'colaborador-modal') {
                clearForm();
            }
        }
    }
});