# CI/CD基础配置

## 一、基础结构

```sh
# .gitlab-ci.yml 基础结构
stages:          # 定义流水线阶段
  - build
  - test
  - deploy

variables:       # 全局变量定义
  VARIABLE_NAME: "value"

cache:          # 缓存配置
  paths:
    - node_modules/

default:        # 默认配置
  image: node:14
  tags:
    - docker
    
```



## 二、Job配置

```sh
job_name:       # 作业名称
  stage: build  # 所属阶段
  image: node:14
  script:
    - npm install
    - npm run build
  only:         # 触发条件
    - master
  when: on_success
  artifacts:    # 构建产物
    paths:
      - dist/
    expire_in: 1 week
```



## 三、变量使用

```sh
variables:
  # 全局变量
  GLOBAL_VAR: "value"

job_name:
  variables:
    # 作业级变量
    JOB_VAR: "value"
  script:
    - echo $GLOBAL_VAR
    - echo $JOB_VAR
    - echo $CI_COMMIT_SHA  # 预定义变量
```

## 四、条件语法

```sh
job:
  script:
    - |
      if [ "$CI_COMMIT_BRANCH" == "master" ]; then
        echo "在主分支上"
      else
        echo "在其他分支上"
      fi
  rules:
    - if: $CI_COMMIT_BRANCH == "master"
      when: always
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
      when: never
```



## 五、环境配置

```sh
deploy_staging:
  stage: deploy
  environment:
    name: staging
    url: https://staging.example.com
  script:
    - echo "部署到测试环境"

deploy_production:
  stage: deploy
  environment:
    name: production
    url: https://example.com
  when: manual
  only:
    - master
```



## 六、依赖和触发

```sh
job1:
  stage: build
  script:
    - echo "构建任务"
  artifacts:
    paths:
      - build/

job2:
  stage: test
  dependencies:
    - job1
  script:
    - echo "测试任务"
    - test -f build/file.txt

trigger_job:
  trigger:
    project: group/project
    branch: master
```

## 七、模板继承

```sh
# 基础模板 .base-job.yml
.base-job:
  image: node:14
  before_script:
    - npm install
  cache:
    paths:
      - node_modules/

# 主配置文件
include:
  - local: '.base-job.yml'

build:
  extends: .base-job
  script:
    - npm run build
```

## 八、并行作业

```sh
test:
  parallel: 3
  script:
    - npm test
```

## 九、服务容器

```sh
test:
  services:
    - mysql:5.7
    - redis:latest
  variables:
    MYSQL_DATABASE: test_db
    MYSQL_ROOT_PASSWORD: secret
```

## 十、高级功能

```sh
# 矩阵测试
test:
  parallel:
    matrix:
      - NODE_VERSION: [12, 14, 16]
        DATABASE: [mysql, postgres]
  script:
    - npm test

# 需要手动触发的作业
manual_job:
  when: manual
  script:
    - echo "手动触发的作业"

# 定时任务
scheduled_job:
  only:
    - schedules
  script:
    - echo "定时任务"
```

## 十一、错误处理

```sh
# 矩阵测试
test:
  parallel:
    matrix:
      - NODE_VERSION: [12, 14, 16]
        DATABASE: [mysql, postgres]
  script:
    - npm test

# 需要手动触发的作业
manual_job:
  when: manual
  script:
    - echo "手动触发的作业"

# 定时任务
scheduled_job:
  only:
    - schedules
  script:
    - echo "定时任务"
```

## 十二、完整应用示例

```sh
# 完整的前端项目 CI/CD 配置
stages:
  - install
  - test
  - build
  - deploy

variables:
  NODE_ENV: production

cache:
  paths:
    - node_modules/
    - .npm/

install_dependencies:
  stage: install
  script:
    - npm ci
  artifacts:
    paths:
      - node_modules/

run_tests:
  stage: test
  script:
    - npm run test
  coverage: '/Coverage.*?(\d+(?:\.\d+)?)%/'

build_production:
  stage: build
  script:
    - npm run build
  artifacts:
    paths:
      - dist/

deploy_staging:
  stage: deploy
  environment:
    name: staging
  script:
    - echo "部署到测试环境"
  only:
    - develop

deploy_production:
  stage: deploy
  environment:
    name: production
  script:
    - echo "部署到生产环境"
  when: manual
  only:
    - master
```

