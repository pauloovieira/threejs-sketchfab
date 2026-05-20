# Cena 3D Interativa — Three.js + Sketchfab

Projeto desenvolvido como atividade prática, utilizando Three.js para renderizar um modelo 3D obtido do Sketchfab diretamente no navegador.

## Modelo utilizado

- **Nome:** Wolf – Realistic Animated 3D Model
- **Autor:** CoreMesh 3D
- **Origem:** https://sketchfab.com/3d-models/wolf-realistic-animated-3d-model-38324e0d3e1c4303aa34941959fee12b
- **Licença:** CC Attribution

## Tecnologias

- [Three.js](https://threejs.org/) 
- GLTFLoader — carregamento do modelo 3D
- OrbitControls — controle de câmera interativo

## Como executar

1. Clone o repositório
2. Abra a pasta no VS Code
3. Inicie com a extensão **Live Server** (botão "Go Live")
4. Acesse `http://localhost:5500` no navegador

## Estrutura do projeto

\`\`\`
threejs/
├── index.html
├── main.js
├── README.md
└── models/
    └── nome-do-modelo.glb
\`\`\`

## ✅ Funcionalidades implementadas

- Modelo GLB carregado via GLTFLoader
- OrbitControls com rotação, zoom e pan
- Luz ambiente + luz direcional com sombra
- Loop de animação com requestAnimationFrame
- Resize handler para adaptação ao tamanho da janela