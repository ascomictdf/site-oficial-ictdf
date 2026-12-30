// ============================================================
//  DADOS EDITÁVEIS DO SITE
//  Altere aqui e rode:  node src/build.mjs
// ============================================================

// Identificação exigida pela publicidade médica (CFM 2.336/2023).
// Enquanto estiver vazio, o rodapé mostra um aviso de "a preencher".
export const identificacao = {
  diretorTecnico: '',   // ex.: 'Dr(a). Nome Sobrenome'
  crm: '',              // ex.: 'CRM-DF 00000'
  rqe: '',              // ex.: 'RQE 0000'
  registroHospital: '', // inscrição do ICTDF no CRM-DF
};

export const contato = {
  whats: '556191678053', whatsTxt: '(61) 9167-8053',
  tel: '6134511000', telTxt: '(61) 3451-1000',
  treinamentos: 'centrodetreinamentos@ictdf.org.br',
};

// Turmas: preencha para que as datas apareçam nas páginas de venda.
// { data: '13 e 14 de março de 2027', link: 'https://www.e-inscricao.com/ictdf/...' , vagas: '' }
export const cursos = {
  acls: { preco: '1.600', turmas: [] },
  bls: { preco: '500', turmas: [] },
};

// Médicos só exibem a especialidade quando CRM e RQE estiverem preenchidos.
export const instrutores = [
  { nome: 'Adegil Henrique Miguel de Melo Silva', prof: 'Médico', esp: 'Cardiologista', crm: '', rqe: '' },
  { nome: 'Carlos Alvaro Correa Araujo', prof: 'Médico', esp: 'Cardiologista', crm: '', rqe: '' },
  { nome: 'Higor Alencar dos Santos', prof: 'Enfermeiro' },
  { nome: 'Kelly Christina Machado Vieira', prof: 'Enfermeira' },
  { nome: 'Leonardo Kenzo Takashima de Almeida', prof: 'Médico', esp: 'Cardiologista', crm: '', rqe: '' },
  { nome: 'Valdevino Valentim de Sousa', prof: 'Enfermeiro' },
];

export const convenios = ['Assefaz', 'BACEN', 'Casembrapa', 'CASSI', 'CLDF Saúde', 'E-Vida', 'FASCAL', 'GEAP Saúde', 'HFA', 'INAS', 'Justiça Federal', 'Life Empresarial', 'MedSênior', 'NotreDame Intermédica', 'PF Saúde', 'Plan-Assiste', 'Quallity Pró Saúde', 'Saúde BRB', 'Saúde Caixa', 'SiS', 'STF Med', 'STJ', 'TRE-DF', 'TRT 10ª Região', 'UNAFISCO Saúde', 'Unimed', 'Vivacom'];

const p = (id) => `https://ictdf.synergyecosys.io/?p=${id}`;
export const noticias = [
  { t: 'ICTDF chega a 1.000 transplantes de fígado realizados no Distrito Federal', d: '22 out 2026', c: 'Transplantes', i: 'equipe-mil-2', u: p(1821) },
  { t: 'I Simpósio Multidisciplinar reúne profissionais e acadêmicos em três dias de imersão', d: '1 out 2026', c: 'Ensino', i: 'participantes', u: p(1702) },
  { t: 'ICTDF conclui etapa do projeto PROADI-SUS para aprimoramento do transplante hepático', d: '29 out 2026', c: 'Institucional', i: 'n1847', u: p(1847) },
  { t: 'Confraternização de 2026 homenageia os colaboradores do ICTDF', d: '22 dez 2026', c: 'Institucional', i: 'n1980', u: p(1980) },
  { t: 'ICTDF participa do lançamento de livro sobre os mais de 60 anos do Hospital de Base', d: '11 dez 2026', c: 'Institucional', i: 'n1970', u: p(1970) },
  { t: 'Ação educativa orienta equipes sobre o uso consciente do enxoval hospitalar', d: '23 nov 2026', c: 'Institucional', i: 'n1948', u: p(1948) },
  { t: 'Especialistas do ICTDF participam do V Congresso Centro/Sul de Infectologia', d: '17 nov 2026', c: 'Ciência', i: 'n1935', u: p(1935) },
  { t: 'Cirurgião André Watanabe recebe título de Cidadão Benemérito de Brasília', d: '4 nov 2026', c: 'Institucional', i: 'n1875', u: p(1875) },
  { t: '11º Celebrando a Vida marca os 19 anos do Programa de Transplantes', d: '5 out 2026', c: 'Transplantes', i: 'n1772', u: p(1772) },
];

export const exames = [
  ['Angiotomografia das artérias coronárias', 'Tomografia para avaliar as artérias coronárias, usada no diagnóstico de doenças cardíacas.', ['Jejum de 4 horas.', 'Trazer exames relacionados.']],
  ['Coleta de exames laboratoriais', '', ['Jejum mínimo de 8 horas e máximo de 12 horas para adultos e crianças acima de 5 anos.', 'Para crianças até 5 anos, o jejum deve ser de 1 a 3 horas.', 'Evitar bebidas alcoólicas, fumo e exercícios físicos 3 dias antes da coleta.', 'Caso tenha coleta de PSA, não fazer exercícios pesados por no mínimo 48 horas.', 'Para coleta de urina, colher a primeira urina da manhã ou após retenção de 2 a 4 horas.', 'Para urina 24h, desprezar a primeira urina da manhã e coletar toda micção até completar 24h, mantendo refrigerado.', 'Para exames de fezes, coletar pequena quantidade em frasco fornecido pelo laboratório.', 'Imunossupressores devem ser coletados até 30 minutos antes de tomar a medicação.', 'Durante o jejum, pode beber água e não suspender medicamentos sem autorização médica.', 'Trazer pedido médico e chegar no horário agendado.']],
  ['Eletrocardiograma', 'Avalia o ritmo cardíaco e a frequência dos batimentos por minuto.', ['Não é necessário preparo específico. Consulte seu médico em caso de dúvidas.']],
  ['Ecocardiograma de estresse físico', 'Avalia o coração sob esforço, com ultrassom antes e após exercícios.', ['Não vir em jejum, mas realizar refeição leve até 2 horas antes.', 'O exame será realizado em maca com bicicleta ergométrica acoplada.', 'Usar roupas leves (ginástica) e tênis ou sapato fechado obrigatório.', 'Homens: depilar o tórax na véspera.', 'Mulheres: usar top de ginástica ou sutiã confortável.', 'Suspender medicações apenas com orientação médica.', 'Não aplicar hidratante no corpo.', 'Não fumar 1 hora antes do exame.', 'Apresentar-se 1 hora antes na Recepção Central do ICTDF com documentos e pedido médico.']],
  ['Ecodoppler colorido transesofágico', 'Ultrassom para avaliar as estruturas cardíacas internas.', ['Estar em jejum de pelo menos 6 horas.', 'Trazer exames anteriores relacionados.']],
  ['Ecodoppler colorido de artérias carótidas', 'Avaliação das artérias carótidas usando ultrassom com Doppler.', ['Não necessita de jejum.', 'Informar ao médico qualquer histórico de alergias a contrastes.']],
  ['Ecodoppler colorido de artérias vertebrais', 'Avalia as artérias vertebrais da região cervical e do cérebro.', ['Não é necessário jejum.', 'Levar todos os exames anteriores relacionados.']],
  ['Ecocardiograma com Doppler colorido', 'Avalia as condições do coração e verifica o fluxo sanguíneo.', ['Não necessita de jejum.', 'Evitar refeições pesadas nas horas antes do exame.']],
  ['Ecocardiograma de stress com dobutamina ou dipiridamol', 'Verifica a resposta do coração ao estresse induzido por medicamentos.', ['Estar em jejum de 6 horas.', 'Trazer exames anteriores e medicações em uso.']],
  ['Ecodoppler colorido fetal', 'Avalia o fluxo sanguíneo no feto para verificar a saúde do bebê e da placenta.', ['Não é necessário jejum.', 'Levar ultrassonografias anteriores se houver.']],
  ['Holter 24h', 'Monitorização contínua da atividade elétrica do coração por 24 horas.', ['Tomar banho antes do exame e higienizar o tórax com bucha e sabonete.', 'Homens: depilar o tórax na véspera.', 'Mulheres: usar sutiã durante o exame.', 'Usar roupas que facilitem a instalação do aparelho.', 'Apresentar prescrição médica com medicações em uso.', 'Suspender medicamentos apenas sob orientação médica.', 'Não tomar banho completo durante a monitorização.']],
  ['MAPA: monitorização ambulatorial da pressão arterial', 'Monitora a pressão arterial ao longo de 24 horas.', ['Tomar banho antes do exame, pois não será permitido durante a monitorização.', 'Utilizar roupas de fácil acesso.', 'Apresentar prescrição médica com medicações em uso.', 'Suspender medicamentos apenas sob orientação médica.']],
  ['Ressonância magnética geral', 'Exame de imagem com campo magnético e ondas de rádio.', ['Estar em jejum de pelo menos 4 horas.', 'Evitar o uso de objetos metálicos no corpo durante o exame.']],
  ['Ressonância magnética cardiológica', 'Ressonância específica para avaliar o coração.', ['Estar em jejum de 4 horas.', 'Evitar o uso de objetos metálicos no corpo durante o exame.']],
  ['Ressonância magnética com sedação', 'Realizada com sedação para garantir imobilidade.', ['Estar em jejum de 6 horas.', 'Trazer exames anteriores e medicações em uso.', 'Acompanhamento é necessário.']],
  ['Teste ergométrico computadorizado', 'Avalia a função cardiorrespiratória e a presença de isquemia cardíaca.', ['Vestir roupas leves e calçados adequados para atividades físicas.', 'Não realizar o exame em jejum; consumir refeição leve até 2 horas antes.', 'Homens: depilar o tórax na véspera.', 'Mulheres: utilizar top de ginástica ou sutiã confortável.', 'Suspender medicações apenas sob orientação médica.', 'Não utilizar hidratantes corporais.', 'Evitar fumar pelo menos 1 hora antes.', 'Ter boa noite de sono na véspera.', 'Pacientes com marcapasso ou CDI: apresentar carteirinha do dispositivo.', 'Levar prescrição médica com medicações em uso.']],
  ['Tilt-teste (teste de inclinação)', 'Avalia variação da pressão arterial e da frequência cardíaca diante de mudanças posturais.', ['Comparecer em jejum de 6 horas para sólidos e 4 horas para líquidos, acompanhado.', 'Dormir bem na noite anterior.', 'Evitar bebidas alcoólicas no dia anterior.', 'Utilizar roupas de fácil remoção (preferência por camisas com botões).', 'Não dirigir após o exame.']],
  ['Teste de caminhada', 'Avalia a capacidade funcional e o desempenho cardiorrespiratório.', ['Não é necessário preparo específico. Consulte seu médico em caso de dúvidas.']],
  ['Tomografia computadorizada', 'Exame de imagem realizado por meio de raios X.', ['Manter jejum mínimo de 4 horas.', 'Caso seja necessária sedação, seguir orientações médicas quanto ao jejum.', 'Chegar com pelo menos 1 hora de antecedência.', 'Ingerir bastante líquido após o exame, salvo contraindicações.', 'Suspender medicamentos à base de metformina 24h antes e retomar 48h após.', 'Trazer exames relacionados ao quadro clínico.']],
  ['Tomografia computadorizada sem contraste', 'Exame de imagem com raios X para avaliar diversas condições clínicas.', ['Manter jejum mínimo de 4 horas.', 'Trazer exames relacionados.']],
  ['Tomografia computadorizada com anestesia', 'Para pacientes que necessitam de sedação.', ['Jejum de 6 horas.', 'Acompanhamento é necessário.']],
  ['Tomografia computadorizada com contraste', 'Exame com contraste para observar detalhes de órgãos e vasos.', ['Manter jejum mínimo de 4 horas.', 'Trazer exames anteriores.']],
];

const D = 'https://ictdf.org.br/docs/';
export const picv = [
  ['2023', [['Edital PICV 2023', D + 'pesquisa/Edital-PICV-2023.pdf'], ['Alteração de carga horária', D + 'pesquisa/Alteracao-Carga-Horaria-PICV-2023.pdf'], ['Anexo I: plano de trabalho', D + 'pesquisa/Anexo-I-Plano-de-Trabalho-2023.docx'], ['Anexo II: relatório parcial', D + 'pesquisa/Anexo-II-Relatorio-Parcial-2023.docx'], ['Anexo III: relatório final', D + 'pesquisa/Anexo-III-Relatorio-Final-2023.docx'], ['Anexo IV: atividades realizadas', D + 'pesquisa/Anexo-IV-Relatorio-Atividades-2023.docx'], ['Anexo V: relatório parcial (CEP)', D + 'pesquisa/Anexo-V-Relatorio-Parcial-CEP-2023.docx']]],
  ['2022', [['Edital PICV 2022', D + 'pesquisa/Edital-PICV-2022.pdf'], ['Resultado e entrega de documentos', D + 'pesquisa/Resultado-Orientacoes-Entrega-Documentos-2022.pdf'], ['Anexo I: relatório parcial', D + 'pesquisa/Anexo-I-Relatorio-Parcial-2022.docx'], ['Anexo II: relatório final', D + 'pesquisa/Anexo-II-Relatorio-Final-2022.docx'], ['Anexo III: relatório de trabalho', D + 'pesquisa/Anexo-III-Relatorio-Trabalho-2022.docx'], ['Anexo IV: atividades realizadas', D + 'pesquisa/Anexo-IV-Relatorio-Atividades-2022.docx'], ['Anexo V: relatório parcial (CEP)', D + 'pesquisa/Anexo-V-Relatorio-Parcial-CEP-2022.docx']]],
  ['2021', [['Edital PICV 01/2021', D + 'pesquisa/Edital-PICV-2021.pdf'], ['Página de inscrições de 2021', 'http://www.e-inscricao.com/icdf/picv2021'], ['Resultado oficial', D + 'pesquisa/Resultado-Oficial-2021.pdf'], ['Assinatura do termo de compromisso', D + 'pesquisa/Assinatura-Termo-Compromisso-PIC-2021.pdf'], ['Retificação 01: resultado final', D + 'pesquisa/Retificacao-01-Resultado-Final-2021.pdf']]],
];
export const docs = D;

export const programas = [
  ['Anestesia para Cardiopatias Congênitas', '1 ano', 1, 'Cumpridos 03 anos em PRM de Anestesiologia credenciado pela CNRM/MEC ou título de Especialista em Anestesiologia pela Sociedade Brasileira de Anestesiologia (SBA).'],
  ['Anestesiologia para Cirurgia Cardiovascular e Transplantes', '1 ano', 1, 'Cumpridos 03 anos em PRM de Anestesiologia credenciado pela CNRM/MEC ou título de Especialista em Anestesiologia pela Sociedade Brasileira de Anestesiologia (SBA).'],
  ['Arritmologia Clínica', '1 ano', 1, 'Cumpridos 02 anos de Complementação Médica na área de Cardiologia ou título de especialista em Cardiologia.'],
  ['Cardiointensivismo', '1 ano', 2, 'Cumpridos 03 anos em PRM de Medicina Intensiva ou 02 anos em PRM de Cardiologia credenciado pela CNRM/MEC ou Especialização pela Associação de Medicina Intensiva Brasileira e/ou Sociedade Brasileira de Cardiologia.'],
  ['Cirurgia em Transplante Hepático', '1 ano', 1, 'Cumpridos 02 anos em PRM de Cirurgia Geral credenciado pela CNRM/MEC ou título de Especialista emitido pelo Colégio Brasileiro de Cirurgiões (CBC/AMB).'],
  ['Ecocardiografia Adulto', '2 anos', 2, 'Cumpridos 02 anos em PRM de Cardiologia credenciado pela CNRM/MEC ou título de Especialista pela Sociedade Brasileira de Cardiologia.'],
  ['Ecocardiografia Pediátrica', '2 anos', 2, 'Cumpridos 02 anos em PRM de Cardiologia Pediátrica credenciados pela CNRM/MEC; Complementação Médica em Cardiologia Pediátrica; Título de especialista em Cardiologia Pediátrica reconhecido pela AMB.'],
  ['Hemodinâmica e Cardiologia Intervencionista', '2 anos', 1, 'Cumpridos 02 anos em PRM de Cardiologia credenciado pela CNRM/MEC.'],
  ['Hepatologia em Transplante', '1 ano', 1, 'Cumpridos 02 anos em PRM de Gastroenterologia ou Hepatologia credenciado pela CNRM/MEC ou título de especialista pela Federação Brasileira de Gastroenterologia (FBG/AMB) e/ou Sociedade Brasileira de Hepatologia (SBH).'],
  ['Nefrologia: Transplante Renal', '1 ano', 2, 'Cumpridos 02 anos em PRM de Nefrologia credenciado pela CNRM/MEC ou Complementação Médica em Nefrologia.'],
];
