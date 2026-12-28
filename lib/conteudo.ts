export const SITE = { nome: 'Proteja seu Idoso', url: 'https://idoso.ltdestacio.com.br', descricao: 'Guia do Laboratório de Transformação Digital da Estácio Florianópolis para reconhecer golpes, proteger o dinheiro e saber o que fazer depois. Letra grande e linguagem simples.' }

export type Fonte = { t: string; u: string }
export const NUMEROS: { n: string; t: string; d: string; f: Fonte }[] = [
  { n: '82%', t: 'das pessoas com 60 anos ou mais em São Paulo já passaram por tentativa de golpe virtual', d: 'Fundação Seade, 2025', f: { t: 'Ver a notícia', u: 'https://tiinside.com.br/12/03/2026/em-sao-paulo-82-dos-idosos-sofreram-tentativas-de-golpes-virtuais/' } },
  { n: '80 dias', t: 'é o prazo para pedir a devolução de um Pix feito em golpe. No primeiro dia a chance é maior', d: 'Regra do Banco Central', f: { t: 'Ver a notícia', u: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-09/nova-regra-do-pix-amplia-prazo-para-contestar-golpe' } },
  { n: '4 a 8 anos', t: 'de prisão para quem engana pela internet ou pelo telefone. Contra idoso, a pena aumenta', d: 'Código Penal, art. 171', f: { t: 'Ler a lei', u: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' } },
]

export const HABITOS: { i: string; t: string; d: string }[] = [
  { i: 'pausa', t: 'Pare e respire', d: 'Pressa é o sinal mais comum de golpe. Nada sério se perde por esperar meia hora.' },
  { i: 'fone', t: 'Desligue e ligue de volta', d: 'Use o número do cartão, do contrato ou da agenda. Nunca o número que a pessoa passou.' },
  { i: 'palavra', t: 'Palavra da família', d: 'Combinem uma palavra que só vocês saibam. Quem pedir dinheiro precisa dizer.' },
  { i: 'cadeado', t: 'Senha é só sua', d: 'Banco, INSS e polícia não pedem senha nem código por telefone ou mensagem.' },
  { i: 'olho', t: 'Leia quem recebe', d: 'Antes de confirmar Pix ou boleto, leia em voz alta o nome que aparece na tela.' },
  { i: 'limite', t: 'Limite baixo no Pix', d: 'Peça ao banco um limite pequeno para o dia e menor ainda para a noite.' },
  { i: 'duas', t: 'Duas chaves na porta', d: 'Ligue a confirmação em duas etapas no WhatsApp, no e-mail e no gov.br.' },
  { i: 'nuvem', t: 'Celular atualizado', d: 'Aceite as atualizações do próprio aparelho. Elas fecham portas por onde entram ladrões.' },
  { i: 'extrato', t: 'Extrato todo mês', d: 'Veja a conta e o benefício. Desconto pequeno que você não conhece também conta.' },
  { i: 'cartao', t: 'Cartão nunca sai da vista', d: 'Passe você mesmo, olhe o valor e confira o nome quando ele voltar.' },
  { i: 'documento', t: 'Documento não é foto', d: 'Não mande foto do RG nem do rosto por mensagem. Isso abre conta no seu nome.' },
  { i: 'conversa', t: 'Conte para alguém', d: 'O golpista pede segredo porque uma segunda pessoa costuma perceber.' },
]

/** As frases são exemplos escritos para este site. */
export const FRASES: [string, string][][] = [
  [['Não desligue, senhora', 'Falsa central'], ['Mãe, troquei de número', 'Filho com número novo'], ['É só me passar o código que chegou', 'WhatsApp roubado'], ['Seu benefício será suspenso hoje', 'Falso INSS'], ['O motoboy já está a caminho', 'Cartão recolhido']],
  [['Não conte para ninguém ainda', 'Prêmio falso'], ['Transfira para a conta segura', 'Falsa central'], ['Baixe este aplicativo para eu ajudar', 'Mão fantasma'], ['Rende 5% ao dia, garantido', 'Investimento'], ['Mandei um Pix errado', 'Pix por engano']],
  [['Só falta a taxa da alfândega', 'Namoro falso'], ['O visor quebrou, pode digitar', 'Maquininha'], ['Desconto se pagar agora', 'Boleto trocado'], ['Seu processo foi ganho', 'Falso advogado'], ['Últimas unidades, só no Pix', 'Loja falsa']],
]

export const EMERGENCIA: { t: string; d: string; l?: Fonte }[] = [
  { t: 'Pare de falar com o golpista', d: 'Desligue ou feche a conversa. Não apague nada e não avise que descobriu.' },
  { t: 'Ligue para o banco', d: 'Use o número atrás do cartão. Diga: "Caí em um golpe, quero bloquear senha, cartão e aplicativo". Peça o protocolo.' },
  { t: 'Conteste o Pix no aplicativo', d: 'Abra a transferência no extrato e procure a opção de contestar. O pedido abre o Mecanismo Especial de Devolução, o MED. O banco tem até 7 dias para analisar. O dinheiro volta se ainda houver saldo nas contas por onde passou.' },
  { t: 'Proteja o celular', d: 'Se instalou algum programa, coloque o aparelho no modo avião e desligue. Troque as senhas em outro aparelho, começando pelo e-mail.' },
  { t: 'Registre o boletim de ocorrência', d: 'Em Santa Catarina dá para fazer pela internet. Leve o número que ligou, os prints, os links e os comprovantes.', l: { t: 'Delegacia Virtual de SC', u: 'https://delegaciavirtual.sc.gov.br/' } },
  { t: 'Feche a porta para novas contas', d: 'O BC Protege+ é gratuito e avisa os bancos de que você não quer contas novas no seu CPF. Precisa de conta gov.br prata ou ouro com verificação em duas etapas.', l: { t: 'Abrir o BC Protege+', u: 'https://www.gov.br/pt-br/servicos/proteger-se-com-o-bc-protege' } },
  { t: 'Se o banco não resolver', d: 'Reclame em consumidor.gov.br e no Procon da sua cidade. A Defensoria Pública atende de graça quem não pode pagar advogado.', l: { t: 'consumidor.gov.br', u: 'https://www.consumidor.gov.br/' } },
]

export const TELEFONES: { n: string; tel?: string; t: string; d: string; h: string; g: 'Perigo agora' | 'Denúncia e apoio' | 'Dinheiro e benefício'; u?: string }[] = [
  { n: '190', tel: '190', t: 'Polícia Militar', d: 'O golpista está na porta, na rua ou ameaçando alguém.', h: '24 horas', g: 'Perigo agora' },
  { n: '192', tel: '192', t: 'SAMU', d: 'Alguém passou mal com o susto.', h: '24 horas', g: 'Perigo agora' },
  { n: '188', tel: '188', t: 'CVV', d: 'Para conversar quando a tristeza ou a vergonha apertar. Ligação gratuita e sigilosa.', h: '24 horas', g: 'Perigo agora' },
  { n: '100', tel: '100', t: 'Disque 100', d: 'Violência, abandono ou abuso financeiro contra pessoa idosa. Dá para denunciar sem dizer o nome. Também atende no WhatsApp (61) 99611-0100.', h: '24 horas', g: 'Denúncia e apoio', u: 'https://www.gov.br/pt-br/servicos/denunciar-violacao-de-direitos-humanos' },
  { n: '181', tel: '181', t: 'Disque Denúncia', d: 'Conte o que sabe sobre um golpista, sem se identificar.', h: 'Conforme o estado', g: 'Denúncia e apoio' },
  { n: 'Internet', t: 'Delegacia Virtual de SC', d: 'Boletim de ocorrência sem sair de casa. Em outro estado, procure "delegacia virtual" no site da Polícia Civil.', h: '24 horas', g: 'Denúncia e apoio', u: 'https://delegaciavirtual.sc.gov.br/' },
  { n: '135', tel: '135', t: 'INSS', d: 'Benefício, desconto estranho e bloqueio para empréstimo.', h: 'Segunda a sábado, das 7h às 22h', g: 'Dinheiro e benefício', u: 'https://www.gov.br/pt-br/servicos/bloquear-ou-desbloquear-beneficio-para-emprestimo' },
  { n: '151', tel: '151', t: 'Procon', d: 'Compra que não chegou, cobrança indevida e banco que não responde. Nem toda cidade usa este número.', h: 'Horário comercial', g: 'Dinheiro e benefício' },
  { n: 'Internet', t: 'Celular Seguro', d: 'Bloqueia aparelho, linha e aplicativos de banco depois de um roubo. Cadastre antes de precisar.', h: '24 horas', g: 'Dinheiro e benefício', u: 'https://celularseguro.mj.gov.br/' },
  { n: 'Internet', t: 'Registrato', d: 'Mostra as contas e os empréstimos que existem no seu CPF. Fica no Meu BC, do Banco Central.', h: '24 horas', g: 'Dinheiro e benefício', u: 'https://www.bcb.gov.br/meubc' },
  { n: 'Internet', t: 'Não Me Perturbe', d: 'Bloqueia ligações de telemarketing de operadoras e de bancos que oferecem consignado.', h: '24 horas', g: 'Dinheiro e benefício', u: 'https://www.naomeperturbe.com.br/' },
]

export const GUIAS: { id: string; t: string; d: string; passos: string[]; u?: Fonte }[] = [
  { id: 'whatsapp', t: 'WhatsApp com duas chaves', d: 'Leva três minutos e evita o roubo da conta.', passos: ['Abra o WhatsApp e toque em Configurações.', 'Toque em Conta e depois em Confirmação em duas etapas.', 'Escolha seis números. Não use data de nascimento.', 'Coloque um e-mail, para recuperar se esquecer.', 'Volte em Privacidade e deixe a foto só para os seus contatos.'] },
  { id: 'inss', t: 'Benefício bloqueado para empréstimo', d: 'Sem o seu desbloqueio, ninguém faz consignado no seu nome.', passos: ['Entre no aplicativo Meu INSS com a conta gov.br.', 'Na busca, escreva "bloquear empréstimo".', 'Escolha Bloquear Benefício para Empréstimo e confirme.', 'Se preferir, ligue 135 e peça ajuda para bloquear.', 'Uma vez por mês, abra o Extrato de Pagamento e procure descontos.'], u: { t: 'Página do serviço no gov.br', u: 'https://www.gov.br/pt-br/servicos/bloquear-ou-desbloquear-beneficio-para-emprestimo' } },
  { id: 'pix', t: 'Pix com limite', d: 'Se alguém entrar na sua conta, perde menos.', passos: ['No aplicativo do banco, abra a área Pix.', 'Procure Meus limites.', 'Diminua o valor do dia. Escolha um valor menor para a noite.', 'Cadastre como contato só quem você paga sempre.', 'Se tiver dificuldade, peça na agência.'] },
  { id: 'cpf', t: 'CPF fechado para contas novas', d: 'O BC Protege+ avisa os bancos de que você não quer conta nova.', passos: ['Você precisa de conta gov.br prata ou ouro, com verificação em duas etapas.', 'Entre no Meu BC, no site do Banco Central.', 'Toque em BC Protege+ e ative.', 'Quando quiser abrir uma conta, desative por um tempo.', 'Aproveite e veja no Registrato o que já existe no seu nome.'], u: { t: 'Página do serviço no gov.br', u: 'https://www.gov.br/pt-br/servicos/proteger-se-com-o-bc-protege' } },
  { id: 'celular', t: 'Celular preparado para roubo', d: 'Faça antes. Depois do roubo é mais difícil.', passos: ['Use senha ou digital para abrir o aparelho.', 'Entre em celularseguro.mj.gov.br com a conta gov.br e cadastre o seu número.', 'Indique uma pessoa de confiança.', 'Anote num papel o IMEI do aparelho: digite *#06# para ver.', 'Tire a prévia das mensagens da tela bloqueada.'], u: { t: 'Celular Seguro', u: 'https://celularseguro.mj.gov.br/' } },
  { id: 'senhas', t: 'Senhas num caderno, sem culpa', d: 'Um caderno guardado em casa é melhor que a mesma senha em tudo.', passos: ['Use uma frase: três palavras que não combinam e um número.', 'O e-mail e o banco precisam de senhas diferentes de todas as outras.', 'Guarde o caderno longe do cartão e da carteira.', 'Não escreva a senha do cartão. Essa fica na memória.', 'Conte a uma pessoa de confiança onde o caderno está.'] },
]

export const FAMILIA = {
  sinais: ['Passou a esconder o celular ou a falar baixo ao telefone.', 'Fala de um amigo novo que ninguém conhece.', 'Faltou dinheiro para uma conta que sempre foi paga.', 'Recebe muitas ligações e fica nervoso com elas.', 'Fez empréstimo e não sabe explicar para quê.', 'Um parente ou cuidador passou a responder por ele em tudo.'],
  jeito: [
    ['Comece por você', 'Conte uma vez em que você quase caiu. Isso tira a vergonha da mesa.'],
    ['Pergunte antes de ensinar', '"Você já recebeu uma ligação dessas?" funciona melhor do que uma lista de proibições.'],
    ['Não tome o celular', 'O aparelho é a ligação com os amigos. Tirar isola, e gente isolada cai mais.'],
    ['Combine uma pessoa', 'Escolham quem ele pode chamar a qualquer hora, sem ouvir bronca.'],
  ] as [string, string][],
  financeiro: ['Usar o cartão ou a senha do idoso sem ele querer.', 'Ficar com o benefício e não prestar contas.', 'Forçar empréstimo, venda de casa ou procuração.', 'Guardar o cartão do idoso para garantir uma dívida.'],
}

export const DIREITOS: { lei: string; t: string; d: string; f: string }[] = [
  { lei: 'Código Penal, art. 171, § 2º-A', t: 'Golpe por telefone ou internet dá de 4 a 8 anos de prisão', d: 'Vale para fraude por rede social, ligação, e-mail falso e aparelho clonado.', f: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' },
  { lei: 'Código Penal, art. 171, § 4º', t: 'Contra idoso a pena aumenta', d: 'O aumento vai de um terço ao dobro, conforme a gravidade do resultado.', f: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' },
  { lei: 'Lei 15.397, de 2026', t: 'Emprestar a conta para golpista virou crime', d: 'Quem cede a conta bancária para passar dinheiro de crime responde nas penas do estelionato, de 1 a 5 anos. Não empreste a sua, nem para um conhecido.', f: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' },
  { lei: 'Lei 15.327, de 2026', t: 'Desconto de associação no benefício é proibido', d: 'A entidade ou o banco que descontar sem direito deve devolver o valor inteiro, atualizado, em até 30 dias contados da notificação ou da decisão que reconhecer o erro.', f: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15327.htm' },
  { lei: 'Estatuto da Pessoa Idosa, art. 102', t: 'Ficar com a aposentadoria do idoso é crime', d: 'Desviar bens, pensão ou qualquer renda da pessoa idosa dá prisão, mesmo quando quem faz é da família.', f: 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741.htm' },
  { lei: 'Estatuto da Pessoa Idosa, art. 104', t: 'Ninguém pode segurar o seu cartão', d: 'Guardar o cartão do benefício ou um documento para garantir uma dívida é crime.', f: 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741.htm' },
  { lei: 'Estatuto da Pessoa Idosa, arts. 106 e 107', t: 'Procuração e doação só com a sua vontade', d: 'É crime levar a pessoa idosa sem discernimento a assinar procuração e também obrigar alguém a doar, contratar ou fazer testamento.', f: 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741.htm' },
  { lei: 'Estatuto da Pessoa Idosa, art. 6º', t: 'Quem vê deve avisar', d: 'Todo cidadão tem o dever de comunicar violação dos direitos da pessoa idosa. O Disque 100 recebe.', f: 'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741.htm' },
]

export const PERGUNTAS: [string, string][] = [
  ['O banco pode me ligar?', 'Pode, para avisar de algo. O que ele não faz é pedir senha, código, transferência ou o seu cartão de volta. Se pedir, desligue e ligue para o número atrás do cartão.'],
  ['Como sei se um site é do governo?', 'Olhe o fim do endereço, antes da primeira barra. Serviço do governo federal termina em gov.br. "gov.br.com" ou "inss-gov.top" não são.'],
  ['Toquei em um link. E agora?', 'Se não digitou nada e não instalou nada, feche a página e siga a vida. Se digitou senha ou dados do cartão, avise o banco e troque a senha hoje.'],
  ['Tenho vergonha de contar. Preciso mesmo?', 'Precisa, e logo. Esses criminosos fazem isso o dia inteiro e enganam médico, juiz e professor. Contar cedo aumenta a chance de recuperar o dinheiro.'],
  ['O dinheiro do Pix volta?', 'Às vezes. Depende de ainda haver saldo nas contas por onde ele passou. Por isso contestar no primeiro dia faz diferença. O prazo final é de 80 dias.'],
  ['Perdi meus documentos. O que faço?', 'Registre a ocorrência, ative o BC Protege+ e olhe o Registrato por alguns meses. Se levaram o celular junto, use também o Celular Seguro.'],
]

/** Conselhos e nomes vieram do site original do projeto. */
export const EQUIPE: { n: string; p: string; f: string; c?: string }[] = [
  { n: 'Vagner Cordeiro', p: 'Professor', f: 'vagner.jpg', c: 'Não compartilhe informações pessoais ou financeiras com estranhos na internet. A sua segurança vem primeiro.' },
  { n: 'Gustavo Rafael', p: 'Aluno', f: 'gustavo.jpg', c: 'Mantenha o celular e o antivírus atualizados. A atualização é a sua defesa digital.' },
  { n: 'Nathália', p: 'Aluna', f: 'nathalia.jpg', c: 'Desconfie de mensagem estranha. Se algo parece suspeito, apague.' },
  { n: 'Estevam Souza', p: 'Aluno', f: 'estevam.jpg', c: 'Crie uma senha forte e diferente para cada conta.' },
  { n: 'Lorenzo', p: 'Aluno', f: 'lorenzo.jpg', c: 'Não dê informações por telefone a quem ligou sem você pedir.' },
  { n: 'Vinícius Andrade', p: 'Aluno', f: 'vinicius.jpg' },
  { n: 'Leonardo', p: 'Aluno', f: 'leonardo.jpg' },
]

export const TESTE: { q: string; de: string; golpe: boolean; por: string; s?: string }[] = [
  { de: 'Mensagem de texto', q: '"Compra aprovada de R$ 2.899,00. Se não reconhece, ligue 0800 000 0000."', golpe: true, por: 'O susto faz você ligar para o número que o golpista escolheu. O certo é abrir o aplicativo ou ligar para o número do cartão.', s: 'falsa-central-do-banco' },
  { de: 'Aplicativo do banco', q: 'Você abre o aplicativo que já usa e aparece o aviso: "Confira o nome de quem vai receber antes de confirmar o Pix".', golpe: false, por: 'O aviso está dentro do aplicativo que você mesmo abriu e só pede atenção. Não pede senha nem código.' },
  { de: 'WhatsApp', q: '"Vó, sou eu. Esse é meu número novo. Consegue me ajudar com um Pix hoje?"', golpe: true, por: 'Número novo, pressa e dinheiro na mesma conversa. Ligue para o número antigo.', s: 'falso-parente' },
  { de: 'Ligação', q: 'Você ligou para o 135 e a atendente perguntou o seu nome e o seu CPF para achar o cadastro.', golpe: false, por: 'Foi você quem ligou para o número oficial. O INSS precisa do CPF para achar o benefício. Senha ele não pede.' },
  { de: 'WhatsApp', q: '"Mandei R$ 300 por engano. Pode devolver nesta outra chave?"', golpe: true, por: 'Se o dinheiro entrou, devolva pelo botão do próprio Pix, que volta para a conta de origem. Outra chave é armadilha.', s: 'pix-errado' },
  { de: 'Na sua porta', q: 'Um rapaz de crachá diz que veio do banco buscar o cartão clonado, já cortado ao meio.', golpe: true, por: 'O chip inteiro ainda funciona. Banco não busca cartão em casa.', s: 'falso-motoboy' },
  { de: 'Site', q: 'O endereço que você digitou é meu.inss.gov.br e pede a sua conta gov.br.', golpe: false, por: 'O endereço termina em gov.br e foi você quem digitou. É o Meu INSS.' },
  { de: 'Ligação', q: '"Para cancelar a fraude, instale este aplicativo e me diga os números que aparecem."', golpe: true, por: 'Esses números deixam a pessoa controlar o seu celular de longe.', s: 'acesso-remoto' },
]

export const GLOSSARIO: [string, string][] = [
  ['Autenticação em duas etapas', 'Uma segunda prova de que é você, além da senha. Como ter duas fechaduras.'], ['Boletim de ocorrência', 'O registro do crime na polícia. O banco costuma pedir uma cópia.'], ['Chave Pix', 'Um apelido da sua conta: CPF, telefone, e-mail ou um código.'], ['Código de verificação', 'Números que chegam por mensagem para provar que o celular é seu. Nunca leia para outra pessoa.'], ['Consignado', 'Empréstimo que sai direto do benefício, antes de o dinheiro chegar a você.'], ['Conta laranja', 'Conta emprestada para esconder dinheiro de crime. Emprestar também é crime.'], ['DDA', 'Serviço do banco que mostra os boletos verdadeiros emitidos no seu CPF.'], ['Golpista', 'Quem mente para ficar com o que é dos outros. Costuma ser educado.'], ['IMEI', 'O número de identidade do celular. Digite *#06# para ver.'], ['Link', 'Palavra ou botão que leva a outra página.'], ['MED', 'Mecanismo Especial de Devolução: o caminho oficial para pedir de volta um Pix feito em golpe.'], ['Modo avião', 'Corta todas as conexões do celular. Útil quando alguém está mexendo nele de longe.'], ['Print', 'Fotografia da tela. Serve de prova.'], ['Protocolo', 'O número do seu atendimento. Anote sempre, com a data.'], ['QR Code', 'Quadradinho de pontos que o celular lê. Pode levar a um pagamento, então confira o nome antes.'], ['Spoofing', 'Truque que mostra na sua tela um número falso, igual ao do banco.'], ['Vazamento', 'Quando dados de um cadastro caem nas mãos de criminosos.'],
]
