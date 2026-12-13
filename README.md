# 回声 · WeChat Recap

双击 index.html，用现代浏览器离线生成微信群聊和个人回顾。无需安装依赖。首页使用虚构数据。

1. 从 [WeFlow](https://github.com/hicccc77/WeFlow) 等工具导出有权分析的单个会话，选择 ChatLab JSON。请勿上传原始记录到 GitHub。
2. 点击「导入微信记录」，按北京时间筛选日期和成员。勾选本机显示可查看昵称和文本热词。
3. 「保存匿名报告」生成独立 HTML，只包含当前视图的统计、日期和成员代号。日期和发言量仍可能让熟人辨认成员，分享前请检查。需要 PDF 时打开匿名报告并打印为 PDF。

## 数据约定

支持 UTF-8 的 messages 数组对象、裸数组或每行一个消息对象的 JSONL。例如

```json
{"members":[{"platformId":"a","accountName":"小舟"}],"messages":[{"sender":"a","timestamp":1735689600,"type":0,"content":"一起出发"}]}
```

timestamp 使用 Unix 秒或毫秒。按 platformMessageId 去重，忽略 SYSTEM 和缺少发送者或有效时间的记录。活跃天数只计有消息的日期。热词按浏览器中文分词统计至少两个 UTF-16 单元的词，仅统计类型 0 或未填类型。文件整体读入内存，大文件建议按月分批。关闭页面即可结束会话。

## 开发

Node 22 下运行 node test.cjs。测试使用合成数据。灵感来自 [GroupRecap](https://github.com/ZiHuixi/GroupRecap)，按 [ChatLab](https://github.com/chatlab-dev/chatlab) 数据约定独立实现。只读导出文件，不连接微信客户端，不解析加密数据库。
