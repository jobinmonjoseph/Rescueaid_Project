RescueAid – Human and Animal Rescue Management System
About the Project
RescueAid is a web-based rescue management application designed to connect people who report emergencies involving homeless, missing, injured, or abandoned individuals and animals with volunteers and administrators.

The platform provides a structured reporting and management system that helps administrators review rescue requests, assign volunteers, and monitor rescue activities until completion.
Technologies Used
Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router
Backend
- Python
- Django
- Django REST Framework
Database
- MySQL
Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman
Main Features
1. User Authentication
- User registration and login.
- Token-based authentication.
- Password recovery through email.
- User profile management.
2. Human Rescue Reporting
- Submit human rescue reports.
- Upload supporting images.
- Provide descriptions and location details.
- Track report status.
3. Animal Rescue Reporting
- Submit animal rescue reports.
- Select animal categories.
- Upload supporting images.
- Provide rescue location and descriptions.
4. Volunteer Management
- Volunteer registration.
- Administrator approval of volunteers.
- Assignment of rescue reports.
- Volunteer dashboard.
- Update rescue progress.
5. Admin Management
- View pending rescue reports.
- Assign approved volunteers.
- Review and reject pending reports.
- Approve volunteers.
- Monitor rescue activities.
6. Rescue Status Tracking
The rescue workflow follows these stages:
- PENDING
- ASSIGNED
- UNDER_REVIEW
- IN_PROGRESS
- RESOLVED
Administrators can reject pending reports.
Project Structure
Rescueaid/
│
├── accounts/
├── project/
├── rescue_reports/
├── volunteers/
├── rescueaid/
│
├── rescueaid-frontend/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── pages/
│       ├── App.jsx
│       └── main.jsx
│
├── manage.py
├── requirements.txt
├── README.md
└── .gitignore
Installation and Setup
1. Clone the Repository
git clone YOUR_GITHUB_REPOSITORY_URL
2. Navigate to the Backend Directory
cd rescueaid
3. Create a Virtual Environment
python -m venv env
Activate it on Windows:
env\Scripts\activate
4. Install Python Dependencies
pip install -r requirements.txt
5. Configure Environment Variables
Create a .env file in the same directory as manage.py.

Configure the required values:
SECRET_KEY=your_django_secret_key
DEBUG=True

DB_NAME=your_database_name
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=3306

EMAIL_HOST_USER=your_email
EMAIL_HOST_PASSWORD=your_gmail_app_password
Use your actual Django settings variable names if they differ.

Never upload your .env file or expose credentials on GitHub.
6. Run Database Migrations
python manage.py migrate
7. Start the Django Backend
python manage.py runserver
The backend will run at:

http://127.0.0.1:8000/
Frontend Setup
Open another terminal.

Navigate to the frontend directory:
cd rescueaid-frontend
Install frontend dependencies:
npm install
Start the React development server:
npm run dev
The frontend will run at:

http://localhost:5173/
Future Enhancements
- AI-based rescue report prioritization.
- Automatic image classification.
- Advanced geolocation and map integration.
- Real-time notifications.
- Rescue activity analytics.
Project Objective
The primary objective of RescueAid is to provide a centralized platform for reporting and managing human and animal rescue requests, improving coordination between the public, volunteers, and administrators.
License
This project was developed for educational and academic purposes.

Step 3: Push both files to GitHub
After creating the files, run:
git add requirements.txt README.md
git commit -m "Add project requirements and documentation"
git push origin main