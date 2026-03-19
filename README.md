# Rick and Morty Universe — React Router приложение

Интерактивное веб-приложение по вселенной Рика и Морти, демонстрирующее продвинутые возможности React Router v6.

## 📖 О проекте

Приложение позволяет исследовать вселенную Рика и Морти по трём категориям: персонажи, локации и эпизоды. Проект создан для демонстрации работы с React Router (навигация, loaders, вложенные маршруты, индикация загрузки).

## 🚀 Установка и запуск

```bash
# Клонировать репозиторий
git clone https://github.com/ваш-юзернейм/rick-and-morty-router.git

# Перейти в папку проекта
cd rick-and-morty-router

# Установить зависимости
npm install

# Запустить проект (Vite)
npm run dev
```

## 🧩 Используемые технологии

- **React** — библиотека для построения интерфейсов
- **React Router v6** — навигация и маршрутизация
- **Vite** — сборка и dev-сервер

## 📁 Структура проекта

```
Task_01/
├── public/                      # Статические файлы
├── src/
│   ├── api/                      # API запросы
│   ├── data/                      # Локальные JSON-данные
│   │   ├── characters.json
│   │   ├── episode.json
│   │   └── location.json
│   ├── pages/                     # Компоненты страниц
│   │   ├── Heroes.jsx
│   │   ├── HeroPage.jsx
│   │   ├── HeroLoader.js
│   │   ├── Locations.jsx
│   │   ├── LocationPage.jsx
│   │   ├── LocationLoader.js
│   │   ├── Episodes.jsx
│   │   ├── EpisodePage.jsx
│   │   ├── EpisodeLoader.js
│   │   ├── Home.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx                     # Главный компонент с навигацией
│   ├── router.jsx                   # Конфигурация маршрутов
│   ├── main.jsx                      # Точка входа
│   └── index.css                      # Глобальные стили
├── index.html
├── vite.config.js
└── README.md
```

## 🧭 Навигация и роутинг

### Основные маршруты

| Маршрут          | Компонент      | Описание                   |
| ---------------- | -------------- | -------------------------- |
| `/`              | `Home`         | Главная страница           |
| `/heroes`        | `Heroes`       | Список персонажей          |
| `/heroes/:id`    | `HeroPage`     | Детальная страница героя   |
| `/locations`     | `Locations`    | Список локаций             |
| `/locations/:id` | `LocationPage` | Детальная страница локации |
| `/episodes`      | `Episodes`     | Список эпизодов            |
| `/episodes/:id`  | `EpisodePage`  | Детальная страница эпизода |
| `*`              | `NotFound`     | Страница 404               |

## ⚙️ Особенности реализации

### 1. Кастомный `ExtendedLink`

Обёртка над `NavLink`, которая подсвечивает активные ссылки красным цветом:

```jsx
const ExtendedLink = ({ to, children }) => (
	<NavLink
		style={({ isActive }) => (isActive ? { color: "red" } : {})}
		to={to}
	>
		{children}
	</NavLink>
);
```

### 2. Индикатор загрузки при смене разделов

Приложение показывает глобальный спиннер только при переключении между разделами (heroes → locations → episodes), но не внутри одного раздела (например, при переходе к конкретному герою).

```jsx
const isChangingSection = () => {
	if (navigation.state !== "loading" || !navigation.location) return false;

	const currentPath = location.pathname;
	const nextPath = navigation.location.pathname;

	const currentRoot = "/" + currentPath.split("/")[1];
	const nextRoot = "/" + nextPath.split("/")[1];

	return currentRoot !== nextRoot;
};
```

### 3. Loaders для данных

Каждая страница использует собственный loader для предзагрузки данных перед рендером:

- `HeroesLoader.js`
- `HeroLoader.js`
- `LocationsLoader.js`
- `LocationLoader.js`
- `EpisodesLoader.js`
- `EpisodeLoader.js`

Пример использования в роутере:

```jsx
{
  path: "heroes",
  element: <Heroes />,
  loader: heroesLoader,
}
```

### 4. Вложенные маршруты

Детальные страницы вложены в родительские маршруты, что позволяет сохранять общую структуру навигации.

## 🎯 Демонстрируемые концепции React Router

✅ **`NavLink`** — для навигации с активным состоянием
✅ **`Outlet`** — для рендера вложенных маршрутов
✅ **`useNavigation`** — для отслеживания состояния загрузки
✅ **`useLocation`** — для получения текущего пути
✅ **`loader`** — для предзагрузки данных
✅ **Вложенные маршруты** — для группировки страниц
✅ **Обработка 404** — маршрут для несуществующих страниц

## 💡 Примеры использования

### Навигация по разделам

```jsx
<ul>
	<li>
		<ExtendedLink to="/">Главная</ExtendedLink>
	</li>
	<li>
		<ExtendedLink to="heroes">Герои</ExtendedLink>
	</li>
	<li>
		<ExtendedLink to="locations">Локации</ExtendedLink>
	</li>
	<li>
		<ExtendedLink to="episodes">Эпизоды</ExtendedLink>
	</li>
</ul>
```

### Конфигурация маршрутов (`router.jsx`)

```jsx
import { createBrowserRouter } from "react-router";
import App from "./App";
import {
	Home,
	Heroes,
	HeroPage,
	Locations,
	LocationPage,
	Episodes,
	EpisodePage,
	NotFound,
} from "./pages";
import { heroesLoader, heroLoader } from "./pages";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		children: [
			{ index: true, element: <Home /> },
			{
				path: "heroes",
				element: <Heroes />,
				loader: heroesLoader,
				children: [
					{ path: ":id", element: <HeroPage />, loader: heroLoader },
				],
			},
			// аналогично для locations и episodes
			{ path: "*", element: <NotFound /> },
		],
	},
]);
```

## 📝 Важно

Для корректной работы `useNavigation` и `loader` требуется **React Router v6.4+**. Убедитесь, что в `package.json` указана подходящая версия:

```json
{
	"dependencies": {
		"react-router": "^6.20.0",
		"react-router-dom": "^6.20.0"
	}
}
```

## 📄 Лицензия

MIT License

Copyright (c) 2024 mexanoid11@mail.ru

Данная лицензия разрешает лицам, получившим копию данного программного обеспечения и сопутствующей документации (в дальнейшем именуемыми «Программное Обеспечение»), безвозмездно использовать Программное Обеспечение без ограничений, включая неограниченное право на использование, копирование, изменение, слияние, публикацию, распространение, сублицензирование и/или продажу копий Программного Обеспечения, а также лицам, которым предоставляется данное Программное Обеспечение, при соблюдении следующих условий:

Указанное выше уведомление об авторском праве и данные условия должны быть включены во все копии или значимые части данного Программного Обеспечения.

ДАННОЕ ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ ПРЕДОСТАВЛЯЕТСЯ «КАК ЕСТЬ», БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ, ЯВНО ВЫРАЖЕННЫХ ИЛИ ПОДРАЗУМЕВАЕМЫХ, ВКЛЮЧАЯ ГАРАНТИИ ТОВАРНОЙ ПРИГОДНОСТИ, СООТВЕТСТВИЯ ПО ЕГО КОНКРЕТНОМУ НАЗНАЧЕНИЮ И ОТСУТСТВИЯ НАРУШЕНИЙ, НО НЕ ОГРАНИЧИВАЯСЬ ИМИ. НИ В КАКОМ СЛУЧАЕ АВТОРЫ ИЛИ ПРАВООБЛАДАТЕЛИ НЕ НЕСУТ ОТВЕТСТВЕННОСТИ ПО КАКИМ-ЛИБО ИСКАМ, ЗА УЩЕРБ ИЛИ ПО ИНЫМ ТРЕБОВАНИЯМ, В ТОМ ЧИСЛЕ, ПРИ ДЕЙСТВИИ КОНТРАКТА, ДЕЛИКТЕ ИЛИ ИНОЙ СИТУАЦИИ, ВОЗНИКШИМ ИЗ-ЗА ИСПОЛЬЗОВАНИЯ ПРОГРАММНОГО ОБЕСПЕЧЕНИЯ ИЛИ ИНЫХ ДЕЙСТВИЙ С ПРОГРАММНЫМ ОБЕСПЕЧЕНИЕМ.
