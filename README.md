# ¿Quién Soy? Biblia

Juego bíblico bilingüe de adivinanzas construido con Expo SDK 56, React Native y Expo Router.

## Funciones

- Juego en español e inglés.
- Banco de 80 personajes del Antiguo y Nuevo Testamento.
- Filtros por dificultad y colección bíblica.
- Filtros por categoría: mujeres, profetas, discípulos, reyes y líderes.
- Modo sin tiempo y modo contrarreloj.
- Partidas configurables de 3, 5, 10, 15, 20, 25 o 30 rondas según contenido disponible.
- Pistas progresivas con puntaje dinámico.
- Retroalimentación inmediata por respuesta.
- Resumen final con puntaje, máximo posible, aciertos, precisión y repaso por ronda.
- Animaciones de entrada en inicio, progreso, pistas, opciones y retroalimentación.
- Racha de aciertos consecutivos con puntos extra.
- Logros desbloqueables con explicación de cómo conseguirlos.
- Récords locales por categoría, además del récord general.
- Compartir resultado (puntaje y precisión) con otras apps.
- Modo "pasar y jugar" para 2 personas, cada una con personajes distintos en su turno.
- Progreso local con récord, mejor precisión y partidas jugadas.
- Anuncio de video recompensado opcional (Google AdMob) para revelar una pista extra sin perder puntos.
- Sonidos cortos y vibración ligera al responder, con opción de silencio.
- Icono y splash personalizados para el juego.
- Diseño responsive para móvil y web.

## Comandos

Instalar dependencias:

```bash
npm install
```

Validar TypeScript:

```bash
npx tsc --noEmit
```

Validar lint:

```bash
npm run lint
```

Iniciar en web:

```bash
npm run web
```

Iniciar con Expo:

```bash
npm start
```

Build preview Android con EAS:

```bash
npm run build:preview:android
```

Build producción Android con EAS:

```bash
npm run build:production:android
```

Build preview iOS con EAS:

```bash
npm run build:preview:ios
```

Build producción iOS con EAS:

```bash
npm run build:production:ios
```

Antes del primer build remoto, inicia sesión y vincula el proyecto con EAS:

```bash
npx eas login
npx eas build:configure
```

## Estructura principal

- `src/app/index.tsx`: pantalla principal del juego.
- `src/components/game`: componentes de partida, configuración, pistas, opciones y resultados.
- `src/data/characters.ts`: banco de personajes y pistas bilingües.
- `src/lib/game-engine.ts`: reglas de partida, puntuación, filtros y flujo.
- `src/lib/progress-storage.ts`: guardado local de récords y progreso.
- `src/hooks/use-game.ts`: estado y acciones del juego.
- `src/types/game.ts`: tipos compartidos.
- `src/lib/achievements.ts`: definición de logros y condiciones de desbloqueo.
- `src/constants/portraits.ts`: mapa de retratos por personaje.
- `plugins/withPinnedGradleVersion.js`: config plugin que fija la versión de Gradle en cada `expo prebuild` (evita un bug de compatibilidad con la versión que trae React Native por defecto).
- `eas.json`: perfiles de build para development, preview, preview simulator y production.

## Validación realizada

- `npx tsc --noEmit`
- `npm run lint`

## Publicación

- `PRIVACY_POLICY.md`: texto base para publicar la politica de privacidad.
- `STORE_LISTING.md`: textos sugeridos para la ficha de Google Play.
- El build oficial de Android debe generarse con `npm run build:production:android`; EAS produce un `.aab` para subir a Google Play.
