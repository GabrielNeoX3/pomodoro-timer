# Timer de Foco — Pomodoro

Timer Pomodoro em HTML, CSS e JavaScript puro, sem bibliotecas.

## O que faz

- Conta 25 minutos de foco, 5 de pausa curta ou 15 de pausa longa
- Botão de iniciar/pausar e de zerar
- Avisa com um bipe quando o ciclo termina
- Conta quantos ciclos foram concluídos no dia e salva no localStorage
- Tema claro e escuro, com a escolha salva no localStorage
- Mostra o tempo restante no título da aba do navegador

## Como rodar

Abra o arquivo `index.html` no navegador. Não precisa instalar nada.

## Estrutura

| Arquivo | Papel |
|---|---|
| `index.html` | estrutura da página |
| `style.css` | variáveis de tema e layout |
| `script.js` | lógica do cronômetro, tema e persistência |

## Feito

- [x] salvar o total de ciclos no localStorage (reinicia a contagem a cada dia)
- [x] modo escuro/claro com alternância e preferência salva

## O que quero melhorar

- [ ] atalho de teclado para iniciar e pausar
- [ ] notificação do navegador quando o ciclo termina
- [ ] acessibilidade: aria-live no relógio e foco visível nos botões
