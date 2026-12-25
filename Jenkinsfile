
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/solankesantosh7219/EMS-Project.git'
            }
        }

        stage('Build Backend') {
            steps {
                dir('backend') {
                    bat 'mvnw.cmd clean package -DskipTests'
                }
            }
        }

        stage('Build Frontend') {
            steps {
                dir('frontend') {
                    bat 'npm install'
                    bat 'npm run build'
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                bat '''
                    set "DOCKER_HOST=npipe:////./pipe/dockerDesktopLinuxEngine"
                    "C:\\Users\\ADMIN\\.docker\\cli-plugins\\docker-compose.exe" -p ems-project build
                '''
            }
        }

        stage('Deploy') {
            steps {
                bat '''
                    set "DOCKER_HOST=npipe:////./pipe/dockerDesktopLinuxEngine"
                    "C:\\Users\\ADMIN\\.docker\\cli-plugins\\docker-compose.exe" -p ems-project up -d
                '''
            }
        }
    }
}
