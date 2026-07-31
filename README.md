#  Sorteador de Amigo Secreto

Uma aplicação web interativa desenvolvida em **JavaScript Vanilla** para gerenciar e realizar o sorteio de Amigo Secreto de forma rápida e justa.

O projeto permite cadastrar participantes, valida nomes duplicados ou vazios, embaralha a lista aleatoriamente e garante que cada pessoa tire alguém diferente (sem que ninguém tire a si mesmo).

---

##  Tecnologias Utilizadas

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## Funcionalidades

- **Validação de Entradas:** Impede a inclusão de nomes vazios ou repetidos na lista.
- **Formatação de Exibição:** Atualiza dinamicamente a lista visual de participantes separados por vírgula no DOM.
- **Algoritmo de Embaralhamento (Fisher-Yates):** Reordena o array de participantes de forma verdadeiramente aleatória usando atribuição por *Destructuring*.
- **Lógica Circular de Sorteio:** Garante um ciclo fechado de presentes (onde o último da lista sorteia o primeiro), evitando que alguém tire a si mesmo.
- **Reinício de Estado:** Limpa a lista de participantes, os resultados do sorteio e o array interno em memória.

---

##  Estrutura de Arquivos

```text
├── assets/
│   └── imagem-presente.png  # Imagens e recursos visuais do projeto
├── js/
│   └── app.js               # Lógica do sorteio, embaralhamento e manipulação do DOM
├── index.html               # Estrutura visual da aplicação e inputs
└── style.css                # Estilização e layout do sorteador
