# Página "Em Breve" - Imigrante Viaja

## Descrição

Página de "Coming Soon" moderna e responsiva inspirada no design de hotéis paradisíacos, desenvolvida para o projeto Imigrante Viaja.

## Características

- **Design moderno e minimalista** com fundo de montanhas Dolomitas
- **Contador regressivo funcional** com círculos transparentes e bordas verdes (#5aac43)
- **Totalmente responsivo** para desktop, tablet e mobile
- **Animações suaves** e efeitos de hover
- **Ícones de redes sociais** interativos
- **Código limpo e comentado**

## Estrutura do Projeto

```
coming_soon_page/
├── index.html          # Estrutura HTML principal
├── css/
│   └── style.css       # Estilos CSS responsivos
├── js/
│   └── script.js       # JavaScript do contador
├── images/
│   ├── logoOIV1.png    # Logo do Imigrante Viaja
│   └── dolollomitas.jpg # Imagem de fundo (montanhas)
└── README.md           # Esta documentação
```

## Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos modernos com Flexbox e animações
- **JavaScript ES6** - Contador regressivo dinâmico
- **Google Fonts** - Fonte Inter
- **Font Awesome** - Ícones de redes sociais

## Paleta de Cores

- **Verde principal**: #5aac43
- **Branco**: #ffffff
- **Transparências**: rgba() para efeitos de vidro

## Funcionalidades

### Contador Regressivo

- Conta automaticamente para 30 dias a partir da data atual
- Atualização em tempo real a cada segundo
- Animações suaves na mudança de números
- Formatação com zero à esquerda

### Design Responsivo

- **Desktop**: Layout completo com espaçamentos amplos
- **Tablet**: Ajustes de tamanho e espaçamento
- **Mobile**: Layout otimizado para telas pequenas

### Interatividade

- Efeitos de hover nos círculos do contador
- Animações de entrada escalonadas
- Ícones sociais com efeitos de pulso
- Transições suaves em todos os elementos

## Como Usar

1. **Abrir a página**: Simplesmente abra o arquivo `index.html` em qualquer navegador moderno
2. **Personalizar data**: Use o console do navegador para definir nova data:
   ```javascript
   setTargetDate(15); // 15 dias a partir de hoje
   ```
3. **Pausar/Retomar contador**:
   ```javascript
   pauseCountdown(); // Pausa o contador
   resumeCountdown(); // Retoma o contador
   ```

## Personalização

### Alterar Cores

Edite as variáveis CSS no arquivo `style.css`:

```css
/* Alterar cor principal */
border: 3px solid #5aac43; /* Substitua #5aac43 pela cor desejada */
```

### Alterar Imagem de Fundo

Substitua o arquivo `images/dolollomitas.jpg` pela imagem desejada e ajuste no CSS:

```css
background: url("../images/sua_imagem.jpg") center/cover no-repeat fixed;
```

### Alterar Texto

Edite o arquivo `index.html` para personalizar:

- Título principal
- Subtítulo
- Descrição "Coming Soon"
- Links das redes sociais

## Compatibilidade

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Dispositivos móveis (iOS/Android)

## Performance

- Imagens otimizadas
- CSS minificado
- JavaScript eficiente
- Carregamento rápido

## Acessibilidade

- Textos alternativos em imagens
- Contraste adequado
- Navegação por teclado
- Suporte a leitores de tela
- Respeita preferências de movimento reduzido

## Suporte

Para dúvidas ou sugestões sobre este projeto, consulte a documentação ou entre em contato com Suelma Maciel.

---

**Desenvolvido com ❤️ para Imigrante Viaja**
