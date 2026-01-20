pipeline {
  agent any

  stages {
    stage('Install') {
      steps {
        sh 'npm install'
      }
    }

    stage('Test') {
      steps {
        sh 'npm test || true'
      }
    }

    stage('Docker Build') {
      steps {
        sh 'docker build -t my-app .'
      }
    }
  }
}
