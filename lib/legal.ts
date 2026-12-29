export type Doc = { slug: string; titulo: string; resumo: string; secoes: [string, string[]][] }
const LTD = 'Laboratório de Transformação Digital da Estácio Florianópolis (LTD)'
export const LEGAL: Doc[] = [
  { slug: 'privacidade', titulo: 'Privacidade', resumo: 'O site não pede cadastro. Só o chat recebe o que você escrever nele.', secoes: [
    ['Quem responde', [`O site é mantido pelo ${LTD}. Dúvidas sobre privacidade podem ser enviadas pelo formulário em ltdestacio.com.br/contato.`]],
    ['O que não fazemos', ['Não há cadastro, formulário, anúncio nem programa que siga você em outros sites.', 'As respostas do teste ficam na tela e somem quando você sai.']],
    ['O que existe', ['A hospedagem registra dados técnicos de cada acesso, como endereço IP, horário, página e tipo de navegador. Servem para manter o site no ar e barrar abuso, com base no legítimo interesse (Lei 13.709/2018, art. 7º, IX).', 'O tamanho da letra que você escolhe fica guardado só no seu aparelho.', 'A leitura em voz alta usa o recurso do seu próprio navegador. Em alguns aparelhos a voz é gerada pela empresa que fez o navegador, que recebe o texto da página, e não dados seus.']],
    ['Chat', ['Conversa do chat: o que você escrever, os arquivos que mandar e o e-mail, se você deixar. Serve para responder e retomar o assunto, e fica no servidor de atendimento do responsável (Chatwoot, na Contabo). Não mande senha nem documento.', 'Nunca escreva senha, código recebido por mensagem ou número do cartão. A equipe não pede isso.']],
    ['Fotos da equipe', ['A página Sobre mostra nome e foto de quem fez o projeto. Quem aparece nela pode pedir a retirada a qualquer momento.']],
  ] },
  { slug: 'termos', titulo: 'Termos de uso', resumo: 'O uso é livre e gratuito. As regras são poucas.', secoes: [
    ['Uso', ['Você pode ler, imprimir, compartilhar e usar em aula ou em reunião de bairro. Pedimos que cite o endereço do site.', 'Não use os textos nem as telas de exemplo para enganar alguém.']],
    ['Limites', ['O conteúdo é educativo. Não substitui o banco, a polícia, um advogado nem a Defensoria Pública.', 'Leis, prazos e telefones mudam. A data da última revisão está no rodapé.']],
    ['Links', ['Os links levam a páginas de governo e de imprensa, que têm regras próprias.']],
  ] },
  { slug: 'cookies', titulo: 'Cookies', resumo: 'Este site não usa cookies.', secoes: [
    ['O que fica no aparelho', ['Só uma anotação chamada "letra", com o número 1, 2 ou 3, criada quando você muda o tamanho da letra. Ela não sai do seu aparelho.', 'Chat: se você mandar mensagem, o navegador guarda o código da conversa, para você continuar de onde parou. Sem mensagem, nada é guardado pelo chat.']],
    ['Como apagar', ['Limpe os dados de navegação do site nas configurações do navegador. A letra volta ao tamanho normal.']],
  ] },
  { slug: 'direitos-do-titular', titulo: 'Seus direitos (LGPD)', resumo: 'O que a Lei Geral de Proteção de Dados garante a você.', secoes: [
    ['O que você pode pedir', ['Saber se existe algum dado seu, ver, corrigir ou pedir a exclusão (Lei 13.709/2018, art. 18).']],
    ['Como pedir', ['Use o formulário em ltdestacio.com.br/contato e escreva "LGPD" no começo da mensagem. Podemos pedir uma confirmação de que é você.', 'Se não ficar satisfeito, procure a Autoridade Nacional de Proteção de Dados em gov.br/anpd.']],
  ] },
  { slug: 'seguranca', titulo: 'Segurança', resumo: 'Como o site é protegido e como avisar de uma falha.', secoes: [
    ['O que foi feito', ['Todo acesso usa conexão cifrada (HTTPS). O site é de leitura e não tem banco de dados.', 'O navegador recebe ordem de não carregar programa de outros endereços e de não abrir o site dentro de outra página.']],
    ['Confira o endereço', ['O endereço certo termina em ltdestacio.com.br. Este site nunca pede senha, documento nem pagamento.']],
    ['Achou uma falha', ['Escreva pelo formulário do LTD antes de publicar, para dar tempo de corrigir.']],
  ] },
  { slug: 'acessibilidade', titulo: 'Acessibilidade', resumo: 'O que ajuda a ler e o que ainda pode falhar.', secoes: [
    ['O que há', ['Três tamanhos de letra, leitura em voz alta, navegação só pelo teclado e contraste forte entre texto e fundo.', 'Quem pediu ao aparelho para reduzir movimentos não vê as animações.']],
    ['O que pode falhar', ['A leitura em voz alta depende de o aparelho ter uma voz em português.', 'O site não tem tradução em Libras. O serviço gratuito VLibras, do governo federal, pode ser instalado no aparelho.']],
  ] },
  { slug: 'fontes', titulo: 'Fontes e revisão', resumo: 'De onde vêm os prazos, as penas e os telefones.', secoes: [
    ['Leis', ['Código Penal, artigos 171 e 171-A; Leis 15.397 e 15.327, de 2026; Estatuto da Pessoa Idosa (Lei 10.741, de 2003). Textos lidos no site do Planalto.']],
    ['Serviços', ['INSS, Banco Central, Ministério da Justiça e Ministério dos Direitos Humanos, nas páginas do gov.br. Regra do Pix conforme a Agência Brasil, setembro de 2026.']],
    ['Prevenção', ['Cartilha de prevenção a golpes da Polícia Civil de Santa Catarina, 2024. O texto deste site é próprio.']],
    ['Números', ['Tentativas de golpe contra pessoas de 60 anos ou mais: Fundação Seade, estado de São Paulo. O dado vale para São Paulo, não para o país inteiro.']],
    ['Revisão', ['Conteúdo conferido em 27 de dezembro de 2026.']],
  ] },
  { slug: 'direitos-autorais', titulo: 'Direitos autorais', resumo: 'O que é nosso e o que pode ser usado.', secoes: [
    ['Textos e desenhos', ['Foram feitos para este projeto. O uso educativo é livre, com a citação do endereço.']],
    ['Marcas', ['Nomes de bancos, aplicativos e órgãos públicos pertencem aos donos. Aparecem só para explicar, sem ligação com eles.']],
    ['Fontes de letra', ['Montserrat e Figtree, com licença SIL Open Font.']],
  ] },
  { slug: 'sla', titulo: 'Disponibilidade', resumo: 'O que esperar do funcionamento do site.', secoes: [
    ['Compromisso', ['É um projeto de extensão, sem garantia contratual de funcionamento. O endereço é vigiado e quedas são corrigidas assim que possível.']],
    ['Se estiver fora do ar', ['Não espere o site voltar para pedir ajuda. Polícia 190, INSS 135, Disque 100 e o telefone atrás do seu cartão. O cartaz impresso funciona sem internet.']],
  ] },
]
