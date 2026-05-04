pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out from GitLab...'
            }
        }
        stage('Build') {
            steps {
                sh 'chmod +x ./gradlew'
                sh './gradlew clean build -x test' // 테스트 제외하고 빌드
            }
        }
    }
}