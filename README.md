# 自适应智慧大屏案例

## 项目介绍

该项目是一个自适应智慧大屏的案例。主要使用 vw/vh 方案解决大屏适配问题，避免 scale 方案导致的一系列问题：

1. 根据 ui 稿等比缩放，当大屏跟 ui 稿的比例不一样时，会出现周边留白情况；
2. 当缩放比例过大时候，字体会有一点点模糊；
3. 当缩放比例过大时候，事件热区会偏移。

## 项目亮点

1. 使用 Sass 统一封装 vw/vh 宽高、字体、间距大小转换函数
2. 按需导入 ECharts 各模块包
3. 依赖预构建
4. 打包优化，手动拆包

## 项目启动

```sh
pnpm install
```

### 开发环境启动

```sh
pnpm dev
```

### 生产环境打包

```sh
pnpm build
```

### 执行单元测试 [Vitest](https://vitest.dev/)

```sh
pnpm test:unit
```

### 执行端到端测试 [Playwright](https://playwright.dev)

```sh
# Install browsers for the first run
npx playwright install

# When testing on CI, must build the project first
pnpm build

# Runs the end-to-end tests
pnpm test:e2e
# Runs the tests only on Chromium
pnpm test:e2e --project=chromium
# Runs the tests of a specific file
pnpm test:e2e tests/example.spec.ts
# Runs the tests in debug mode
pnpm test:e2e --debug
```

### 执行代码检查 [ESLint](https://eslint.org/)

```sh
pnpm lint
```
