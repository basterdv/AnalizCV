```
/resume-analyzer
├── /backend
│   ├── /app
│   │   ├── /api              # Маршруты (Endpoints)
│   │   │   └── v1
│   │   │       └── analyze.py
│   │   ├── /core             # Конфиг, логгер, настройки Pydantic
│   │   │   └── config.py
│   │   ├── /dependencies     # DI (Dependency Injection) контейнеры
│   │   │   └── llm.py
│   │   ├── /models           # Pydantic схемы (DTO)
│   │   │   └── analysis.py
│   │   ├── /services         # Бизнес-логика (SOLID в действии)
│   │   │   ├── base.py       # Абстрактные классы (Interfaces)
│   │   │   ├── llm_service.py
│   │   │   └── parser_service.py
│   │   └── main.py           # Точка входа FastAPI
│   ├── requirements.txt
│   └── .env
├── /frontend
│   ├── /src
│   │   ├── /api              # HttpClient и методы запросов
│   │   ├── /components       # UI-компоненты (Atomic Design)
│   │   ├── /hooks            # Кастомные хуки
│   │   ├── /types            # TS интерфейсы
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── docker-compose.yml
```