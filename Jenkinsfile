pipeline {
    agent any

    environment {
        REGISTRY = 'docker.io'
        IMAGE_NAME = 'your-id/marry-go-round-api'
        APP_DIR = './backend'
        DEPLOY_HOST = 'your.deploy.host'
        DEPLOY_USER = 'ubuntu'
        DEPLOY_DIR = '/opt/marry-go-round'
        SSH_CREDENTIALS_ID = 'deploy-ssh-key'
        DOCKER_CREDENTIALS_ID = 'dockerhub-creds'
    }

    stages {
        stage('Server Check') {
            steps {
                sh 'docker --version'
                sh 'java -version'
                sh 'java -version 2>&1 | grep "17"'
                echo '배포 노드 도구 버전 확인 완료'
            }
        }

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Set Image Tag') {
            steps {
                script {
                    env.GIT_SHA = sh(script: 'git rev-parse --short HEAD', returnStdout: true).trim()
                    env.FULL_IMAGE = "${REGISTRY}/${IMAGE_NAME}:${GIT_SHA}"
                }
                echo "IMAGE=${FULL_IMAGE}"
            }
        }

        stage('Build Spring Image') {
            steps {
                sh "docker build -t ${FULL_IMAGE} ${APP_DIR}"
            }
        }

        stage('Push Image') {
            steps {
                withCredentials([usernamePassword(credentialsId: "${DOCKER_CREDENTIALS_ID}", usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
                    sh 'echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin'
                    sh "docker push ${FULL_IMAGE}"
                    sh 'docker logout'
                }
            }
        }

        stage('Deploy Compose') {
            steps {
                sshagent(credentials: ["${SSH_CREDENTIALS_ID}"]) {
                    sh """
                    ssh -o StrictHostKeyChecking=no ${DEPLOY_USER}@${DEPLOY_HOST} '
                      cd ${DEPLOY_DIR} &&
                      sed -i "s|^SPRING_IMAGE=.*|SPRING_IMAGE=${FULL_IMAGE}|" .env &&
                      docker compose --env-file .env pull &&
                      docker compose --env-file .env up -d
                    '
                    """
                }
            }
        }

        stage('Health Check') {
            steps {
                sh """
                ssh -o StrictHostKeyChecking=no ${DEPLOY_USER}@${DEPLOY_HOST} '
                  curl -fsS http://localhost/actuator/health
                '
                """
            }
        }
    }

    post {
        success {
            echo "배포 성공: ${FULL_IMAGE}"
        }
        failure {
            echo '배포 실패: Jenkins 로그를 확인해주세요'
        }
    }
}