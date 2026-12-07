# 地质地貌学 · 题库练习

《地质地貌学》复习题库在线练习，**选择题 300 道 + 判断题 208 道，共 508 题**。纯静态页面，零依赖、零构建，可直接部署到 GitHub Pages。

![界面预览](docs/preview.png)

## 功能

| 功能 | 说明 |
| --- | --- |
| 每次随机抽题 | 每次开始都重新打乱顺序；可设置每次抽 10 / 20 / 30 / 50 题或全部（默认随机 20 题） |
| 按题型练习 | 「选择题」「判断题」分开练，或「全部混合」 |
| 即时判分 | 点选即判，显示正确答案 |
| 成绩页 | 得分、正确率、用时、全对/错误/未答统计、逐题回顾 |
| 错题重做 | 一键只练本次做错的题 |
| 本地记录 | 历史最佳成绩存于 localStorage |
| 键盘操作 | 桌面端 A–D 选项、←/→ 切题、Enter 确认或下一题 |

## 题库构成

| 题型 | 题量 | 每题分值 |
| --- | --- | --- |
| 单项选择题 | 300 | 1 分 |
| 判断题 | 208 | 1 分 |
| **合计** | **508** | 满分 508 |

## 本地运行

- 直接双击 `index.html`；
- 或 `python -m http.server 8000` 后访问 `http://localhost:8000`。

## 部署到 GitHub Pages

1. 新建仓库 → 上传本项目全部文件（含 `.github/`）；
2. **Settings → Pages → Source** 选 **GitHub Actions**；
3. 等 Actions 变绿，访问 `https://<用户名>.github.io/<仓库名>/`。

> 也可用 **Deploy from a branch**（main / root），此时请删除 `.github/workflows/pages.yml`。

## 目录结构

```
.
├── index.html                三个视图（首页 / 答题 / 结果）
├── assets/
│   ├── style.css             样式
│   ├── questions.js          题库（508 题）
│   ├── quiz-core.js          组卷、判分、统计
│   └── app.js                交互与渲染
├── test/core.test.js         逻辑测试
├── 答案速查表.md              全部答案速查
└── .github/workflows/pages.yml
```

## 修改题库

`assets/questions.js` 中每条数据：

```js
{
  id: "s001",
  src: "sel",               // sel = 选择题，jud = 判断题
  grp: "第一部分 选择题",
  type: "single",           // single | judge
  stem: "题干……",
  options: ["A 选项", "B 选项", "C 选项", "D 选项"],
  answer: [0],              // 正确选项下标；判断题 0=正确 1=错误
  analysis: "解析……"
}
```

## 测试

```bash
node test/core.test.js
```

## 说明

- 原题库 docx **不含答案**，本项目的答案是按《地质学基础》《地貌学》通用教材逐题推导整理的；如与任课教师讲授不一致，以课堂和教材为准，欢迎自行在 `questions.js` 中修改。
- 题目版权归原编写者所有，本项目仅用于学习交流。

## License

[MIT](LICENSE)
