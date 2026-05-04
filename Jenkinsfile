pipeline {
    agent any
    stages {
        stage('Server Check') {
            steps {
                sh 'docker --version'
                sh 'java -version'
                echo '서버 인프라 버전 체크.'
            }
        }
    }
}