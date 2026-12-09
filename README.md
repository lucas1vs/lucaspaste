# Portfólio, Lucas Domingos

Site pessoal estático (HTML, CSS e JavaScript puros, sem framework nem build).

## Estrutura

```
portfolio/
├── index.html              Estrutura das seções: Início, Sobre, Tecnologias, Projetos, Minha abordagem e Contato
├── assets/
│   ├── css/styles.css      Estilos, cores (variáveis no topo) e responsividade
│   ├── js/main.js          Conteúdo editável (CONFIG, ARCH_MAPS, TECH_GROUPS, PROJECTS) e interações
│   └── img/                Capturas de tela dos projetos (crie a pasta quando precisar)
```

## Como executar

Dê dois cliques no `index.html`: ele abre no navegador e funciona sem instalar nada.

Opcional, para testar como em produção com um servidor local (usando o .NET que você já tem):

```bash
dotnet tool install --global dotnet-serve   # só na primeira vez
dotnet serve -o                             # dentro da pasta do portfólio
```

No VS Code, a extensão Live Server faz o mesmo com um clique em "Go Live".

## Como editar o conteúdo

Tudo que muda com frequência fica no topo de `assets/js/main.js`:

- **E-mail:** preencha `CONFIG.email` e o card aparece sozinho na seção de contato.
- **Capturas de tela:** salve a imagem em `assets/img/` (ex.: `assets/img/clinicagent.png`) e preencha `image: 'assets/img/clinicagent.png'` no projeto.
- **Painel do topo:** o mapa de arquitetura de cada projeto (camadas, blocos e o que está implementado ou planejado) fica em `ARCH_MAPS`.
- **Projetos:** edite `PROJECTS`. Quando uma etapa ficar pronta, mova o item de `next` para `done`, e atualize `status`.
- **Tecnologias:** edite `TECH_GROUPS`.
- **Cores:** variáveis no topo de `assets/css/styles.css` (`--lime`, `--cyan` etc.).

## Publicação

O site é publicado pelo GitHub Pages a partir da branch `main` (pasta raiz):
https://lucas1vs.github.io/lucaspaste/

Qualquer commit na `main` atualiza o site em 1 a 2 minutos.
