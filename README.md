# Finance Tracker

A Django-based personal and commercial finance tracker for managing budgets, transactions, categories, financial goals, and admin analytics.

## Features
- User registration, OTP/email verification, and authentication
- Income/expense transaction tracking with receipt uploads and recurring entries
- Budget management and category breakdown
- Financial goal tracking with progress indicators
- Admin dashboard, reports, and transaction analysis
- Light/dark theme toggle and multi-currency settings (default INR ₹)
- Multi-device local network launcher scripts

## Project Structure

```text
.
├── manage.py                       # Django CLI entry point
├── requirements.txt                # Python dependencies
├── README.md
├── LICENSE
├── .gitignore
├── finance_tracker/                # Django project configuration
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── core/                           # Main Django application
│   ├── models.py
│   ├── views.py
│   ├── views_class_based.py
│   ├── urls.py
│   ├── urls_class_based.py
│   ├── forms.py
│   ├── admin.py
│   ├── auth_backends.py
│   ├── context_processors.py
│   ├── email_utils.py
│   ├── middleware.py
│   ├── routers.py
│   ├── utils.py
│   ├── management/
│   ├── migrations/
│   ├── templatetags/
│   └── templates/
│       ├── core/
│       └── registration/
├── static/                         # Active static assets
│   ├── css/
│   │   ├── style.css
│   │   ├── theme.css
│   │   ├── admin.css
│   │   └── admin-theme.css
│   ├── js/
│   │   ├── main.js
│   │   ├── plexus.js
│   │   └── api_client.js
│   └── images/
│       └── favicon.ico
├── scripts/                        # Server launcher scripts
│   ├── run_server.ps1
│   ├── run_server.bat
│   ├── keep_server_running.bat
│   └── run_server.sh
├── docs/                           # Additional documentation & schema notes
│   ├── explanation.md
│   ├── req_start.md
│   └── db_models.txt
└── legacy/                         # Archived unused prototype files
    ├── settings.py
    ├── templates/
    └── static/
```

## Getting Started

### Prerequisites
- Python 3.10+
- pip
- Virtual environment (recommended)

### Installation
1. Clone the repository:
   ```sh
   git clone https://github.com/himanshuprakash-cyber/Finance-Tracker.git
   cd Finance-Tracker
   ```
2. Create and activate a virtual environment:
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```
3. Install dependencies:
   ```sh
   pip install -r requirements.txt
   ```
4. Apply migrations:
   ```sh
   python manage.py migrate
   ```
5. Create a superuser (optional admin account):
   ```sh
   python manage.py createsuperuser
   ```
6. Run the development server:
   ```sh
   python manage.py runserver
   ```
   Or launch for local network / mobile testing using:
   ```powershell
   .\scripts\run_server.ps1
   ```

## Usage
- Access the app at `http://127.0.0.1:8000/`
- Log in or register a new account
- Use the dashboard to manage transactions, budgets, and goals

## License
This project is licensed under the MIT License. See [LICENSE](LICENSE).
